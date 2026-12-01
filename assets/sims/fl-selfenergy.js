// Fermi-liquid self-energy explorer (Sec. 4.2.2 of the notes).
// Port of coding_examples/fl_selfenergy_explorer/fl_selfenergy_explorer.html.
// Square lattice eps_k = 2t(cos kx + cos ky) + 4t' cos kx cos ky - mu with a local, causal model
// self-energy: either a pure Fermi liquid or a Fermi liquid plus Hubbard side bands.
// Panels: A(k, omega) along Gamma-X-M-Gamma with A_loc(omega), constant-energy map,
// Sigma on the real axis, Sigma on the Matsubara axis.
window.Sims = window.Sims || {};
window.Sims['fl-selfenergy'] = function (fig, kit) {
  'use strict';
  const root = fig.querySelector('.widget');
  if (!root) return;
  const PI = Math.PI, FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  const SQPI = Math.sqrt(PI), KB = 8.617333262e-5;

  /* ---------------- small DOM and colour helpers ---------------- */
  function el(tag, cls, parent, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    if (parent) parent.append(e);
    return e;
  }
  function rgb(c) {
    c = c.trim();
    if (c[0] === '#') {
      if (c.length === 4) c = '#' + c[1] + c[1] + c[2] + c[2] + c[3] + c[3];
      return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    }
    const m = c.match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : [128, 128, 128];
  }
  const rgba = (c, a) => { const v = rgb(c); return `rgba(${v[0]},${v[1]},${v[2]},${a})`; };
  let COL = {};
  function colours() {
    const v = n => kit.cssVar(n);
    COL = { panel: v('--panel'), ink: v('--ink'), body: v('--body'), muted: v('--muted'), rule: v('--rule'),
            c1: v('--spin'), c2: v('--charge'), c3: v('--ink'), acc: v('--accent') };
  }

  /* ---------------- canvas plotting ---------------- */
  // Text with _x, _{..}, ^x, ^{..} sub- and superscripts.
  function rich(ctx, s, x, y, align, size) {
    const segs = [], re = /([_^])(\{[^}]*\}|.)/g;
    let last = 0, m;
    while ((m = re.exec(s))) {
      if (m.index > last) segs.push([s.slice(last, m.index), 0]);
      segs.push([m[2][0] === '{' ? m[2].slice(1, -1) : m[2], m[1] === '_' ? 1 : -1]);
      last = re.lastIndex;
    }
    if (last < s.length) segs.push([s.slice(last), 0]);
    const small = Math.round(size * 0.74), fnt = k => `${k ? small : size}px ${FONT}`;
    let w = 0;
    for (const [t, k] of segs) { ctx.font = fnt(k); w += ctx.measureText(t).width; }
    let X = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    const base = ctx.textBaseline;
    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    const Y = base === 'top' ? y + 0.8 * size : base === 'middle' ? y + 0.35 * size : base === 'bottom' ? y - 0.25 * size : y;
    for (const [t, k] of segs) {
      ctx.font = fnt(k);
      ctx.fillText(t, X, Y + (k === 1 ? 0.3 * size : k === -1 ? -0.4 * size : 0));
      X += ctx.measureText(t).width;
    }
    ctx.textBaseline = base;
  }
  function niceTicks(lo, hi, n) {
    const span = hi - lo; if (!(span > 0)) return [lo];
    const s0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(s0))), r = s0 / mag;
    const st = (r < 1.5 ? 1 : r < 3 ? 2 : r < 7 ? 5 : 10) * mag, out = [];
    for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9 * st; v += st) out.push(Math.abs(v) < st * 1e-9 ? 0 : v);
    return out;
  }
  function tickLabel(v) {
    if (v === 0) return '0';
    const a = +v.toFixed(6);
    return Number.isInteger(a) || Math.abs(v) >= 100 ? String(a) : String(+v.toPrecision(3));
  }
  // Resize the canvas backing store to its CSS size times devicePixelRatio, clear it.
  function prep(cv) {
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    const w = Math.round(W * dpr), h = Math.round(H * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = COL.panel; ctx.fillRect(0, 0, W, H);
    return { ctx, W, H };
  }
  function axes(S, xr, yr, m = {}) {
    const M = { l: m.l ?? 48, r: m.r ?? 10, t: m.t ?? 10, b: m.b ?? 36 };
    const px = M.l, py = M.t, pw = S.W - M.l - M.r, ph = S.H - M.t - M.b, ctx = S.ctx;
    const A = { ctx, W: S.W, H: S.H, px, py, pw, ph, xr, yr,
      X: x => px + (x - xr[0]) / (xr[1] - xr[0]) * pw, Y: y => py + (1 - (y - yr[0]) / (yr[1] - yr[0])) * ph,
      Xi: X => xr[0] + (X - px) / pw * (xr[1] - xr[0]) };
    A.clip = () => { ctx.save(); ctx.beginPath(); ctx.rect(px, py, pw, ph); ctx.clip(); };
    return A;
  }
  function frame(A, o) {
    const { ctx, px, py, pw, ph } = A;
    ctx.lineWidth = 1;
    const xt = o.xticks || niceTicks(A.xr[0], A.xr[1], o.nx || 5).map(v => [v, tickLabel(v)]);
    const yt = o.yticks || niceTicks(A.yr[0], A.yr[1], o.ny || 5).map(v => [v, tickLabel(v)]);
    if (o.grid) {
      ctx.strokeStyle = COL.rule; ctx.beginPath();
      for (const [v] of xt) { const X = Math.round(A.X(v)) + .5; ctx.moveTo(X, py); ctx.lineTo(X, py + ph); }
      for (const [v] of yt) { const Y = Math.round(A.Y(v)) + .5; ctx.moveTo(px, Y); ctx.lineTo(px + pw, Y); }
      ctx.stroke();
    }
    ctx.strokeStyle = COL.muted; ctx.fillStyle = COL.body;
    ctx.strokeRect(Math.round(px) + .5, Math.round(py) + .5, Math.round(pw), Math.round(ph));
    ctx.textBaseline = 'top';
    for (const [v, l] of xt) { const X = A.X(v); ctx.beginPath(); ctx.moveTo(X, py + ph); ctx.lineTo(X, py + ph + 4); ctx.stroke(); rich(ctx, l, X, py + ph + 6, 'center', 11); }
    ctx.textBaseline = 'middle';
    for (const [v, l] of yt) { const Y = A.Y(v); ctx.beginPath(); ctx.moveTo(px - 4, Y); ctx.lineTo(px, Y); ctx.stroke(); rich(ctx, l, px - 6, Y, 'right', 11); }
    ctx.fillStyle = COL.ink; ctx.textBaseline = 'bottom';
    if (o.xlabel) rich(ctx, o.xlabel, px + pw / 2, A.H - 1, 'center', 12);
    if (o.ylabel) { ctx.save(); ctx.translate(12, py + ph / 2); ctx.rotate(-PI / 2); ctx.textBaseline = 'middle'; rich(ctx, o.ylabel, 0, 0, 'center', 12); ctx.restore(); }
  }
  function line(A, xs, ys, color, w = 1.6, dash = []) {
    const c = A.ctx; c.strokeStyle = color; c.lineWidth = w; c.setLineDash(dash); c.beginPath();
    let pen = false, pY = 0;
    for (let i = 0; i < xs.length; i++) {
      const y = ys[i]; if (!isFinite(y)) { pen = false; continue; }
      const X = A.X(xs[i]), Y = A.Y(y); if (pen && Math.abs(Y - pY) > 3 * A.ph) pen = false;
      pen ? c.lineTo(X, Y) : c.moveTo(X, Y); pen = true; pY = Y;
    }
    c.stroke(); c.setLineDash([]);
  }
  function vline(A, x, color, dash) {
    const c = A.ctx, X = A.X(x); c.strokeStyle = color; c.lineWidth = 1; c.setLineDash(dash);
    c.beginPath(); c.moveTo(X, A.py); c.lineTo(X, A.py + A.ph); c.stroke(); c.setLineDash([]);
  }
  function supTen(k) { return '10^{' + String(k).replace('-', '−') + '}'; }
  function logTicks(lo, hi) { const t = []; for (let k = Math.ceil(lo - 1e-9); k <= hi + 1e-9; k++) t.push([k, supTen(k)]); return t; }
  // Horizontal drags (mouse, pen, touch with touch-action: pan-y) report the x position in CSS px.
  function dragX(cv, cb) {
    let on = false;
    const pos = e => cb(e.clientX - cv.getBoundingClientRect().left);
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      on = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} pos(e);
    });
    cv.addEventListener('pointermove', e => { if (on) pos(e); });
    const stop = () => { on = false; };
    cv.addEventListener('pointerup', stop); cv.addEventListener('pointercancel', stop);
  }

  /* ---------------- controls ---------------- */
  function slider(box, c) {
    const wrap = el('label', 'flw-ctl', box);
    const head = el('span', 'flw-lab', wrap);
    el('span', '', head, c.label);
    const out = el('output', '', head);
    const inp = el('input', '', wrap);
    Object.assign(inp, { type: 'range', min: c.log ? 0 : c.min, max: c.log ? 1000 : c.max, step: c.log ? 1 : c.step });
    c.el = inp; c.out = out;
    c.set = v => { c.val = v; inp.value = c.log ? Math.round(1000 * Math.log(Math.max(c.min, Math.min(c.max, v)) / c.min) / Math.log(c.max / c.min)) : v; c.show(); };
    c.show = () => { out.innerHTML = c.fmt(c.val); };
    inp.addEventListener('input', () => { const p = +inp.value; c.val = c.log ? c.min * Math.pow(c.max / c.min, p / 1000) : p; c.show(); c.onInput(); });
    c.set(c.val);
    return c;
  }

  /* ---------------- special functions ---------------- */
  const DAW_C = [0, 1, 2, 3, 4, 5].map(i => Math.exp(-Math.pow((2 * i + 1) * 0.4, 2)));
  function dawson(x) {                     // Rybicki's method (Numerical Recipes), rel. error ~2e-7
    const ax = Math.abs(x);
    if (ax < 0.2) { const x2 = x * x; return x * (1 - 2 / 3 * x2 * (1 - 0.4 * x2 * (1 - 2 / 7 * x2))); }
    const H = 0.4, n0 = 2 * Math.round(0.5 * ax / H), xp = ax - n0 * H;
    let e1 = Math.exp(2 * xp * H); const e2 = e1 * e1; let d1 = n0 + 1, d2 = d1 - 2, sum = 0;
    for (let i = 0; i < 6; i++, d1 += 2, d2 -= 2, e1 *= e2) sum += DAW_C[i] * (e1 / d1 + 1 / (d2 * e1));
    return 0.5641895835 * Math.sign(x) * Math.exp(-xp * xp) * sum;
  }
  function erfcx(y) {                      // exp(y^2) erfc(y), y >= 0
    if (y < 3) {
      let t = y, s = y;
      for (let n = 1; n < 300; n++) { t *= 2 * y * y / (2 * n + 1); s += t; if (t < 1e-17 * s) break; }
      return Math.exp(y * y) - 2 / SQPI * s;
    }
    let f = y; for (let k = 80; k >= 1; k--) f = y + (k / 2) / f;
    return 1 / (SQPI * f);
  }
  function integ(f, a, b, eps) {           // adaptive Simpson
    const rec = (a, b, fa, fm, fb, whole, eps, d) => {
      const m = (a + b) / 2, lm = (a + m) / 2, rm = (m + b) / 2, flm = f(lm), frm = f(rm);
      const L = (m - a) / 6 * (fa + 4 * flm + fm), R = (b - m) / 6 * (fm + 4 * frm + fb), D = L + R - whole;
      return (d <= 0 || Math.abs(D) <= 15 * eps) ? L + R + D / 15 : rec(a, m, fa, flm, fm, L, eps / 2, d - 1) + rec(m, b, fm, frm, fb, R, eps / 2, d - 1);
    };
    const fa = f(a), fb = f(b), fm = f((a + b) / 2); return rec(a, b, fa, fm, fb, (b - a) / 6 * (fa + 4 * fm + fb), eps, 40);
  }

  /* ---------------- state and controls ---------------- */
  let MODE = 'hub', MU = 0;
  const fmtNum = v => { const a = Math.abs(v); return a === 0 ? '0' : a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : a >= 0.01 ? v.toFixed(3) : v.toExponential(1); };
  const unit = u => v => fmtNum(v) + ' ' + u;
  const SL = {
    Z0:   { label: 'Z<sub>0</sub> (weight at T = 0)', min: 0, max: 1, val: 0.33, step: 0.001, fmt: v => v.toFixed(3), box: 'model' },
    U:    { label: 'U', min: 0.2, max: 6, val: 2.5, step: 0.01, fmt: v => v.toFixed(2) + ' eV' + (isMott() ? ' (U/U<sub>c</sub> = ' + (v / (12 * Math.abs(SL.t.val))).toFixed(2) + ')' : ''), box: 'model' },
    a:    { label: 'a (curvature of Im Σ)', min: 0.01, max: 30, val: 1, log: true, fmt: unit('eV<sup>−1</sup>'), box: 'model' },
    r:    { label: 'w/Ω (width of the Σ peaks)', min: 0.15, max: 1.5, val: 0.8, step: 0.01, fmt: v => v.toFixed(2), box: 'model' },
    T:    { label: 'T', min: 5, max: 3000, val: 100, log: true, fmt: v => (v < 100 ? v.toFixed(1) : v.toFixed(0)) + ' K (' + (1e3 * KB * v).toFixed(v < 120 ? 2 : 1) + ' meV)', box: 'model' },
    t:    { label: 't (nearest neighbour)', min: -0.5, max: -0.05, val: -0.25, step: 0.005, fmt: unit('eV'), box: 'band' },
    tp:   { label: 't′ (next-nearest neighbour)', min: -0.15, max: 0.15, val: 0, step: 0.005, fmt: unit('eV'), box: 'band' },
    n:    { label: 'filling n', min: 0.05, max: 1.95, val: 1, step: 0.01, fmt: v => v.toFixed(2) + ' (μ = ' + MU.toFixed(3) + ' eV)', box: 'band' },
    wmax: { label: 'ω window ±', min: 0.2, max: 5, val: 1.5, step: 0.05, fmt: unit('eV'), box: 'disp' },
    wcut: { label: 'ω<sub>cut</sub> (constant-energy map)', min: -2, max: 2, val: 0, step: 0.005, fmt: unit('eV'), box: 'disp' },
    vmax: { label: 'colour scale maximum', min: 0.3, max: 60, val: 3, log: true, fmt: unit('eV<sup>−1</sup>'), box: 'disp' },
    delta:{ label: 'δ (plot broadening)', min: 0.001, max: 0.1, val: 0.01, log: true, fmt: unit('eV'), box: 'disp' },
  };
  const top = el('div', 'flw-top', root);
  const seg = el('div', 'flw-seg', top);
  const modeBtns = [['fl', 'Fermi liquid'], ['hub', 'Fermi liquid + Hubbard bands']].map(([v, t]) => {
    const b = el('button', 'pill', seg, t); b.type = 'button'; b.dataset.v = v;
    b.addEventListener('click', () => { MODE = v; applyPreset('default'); });
    return b;
  });
  function check(parent, html, on) {
    const l = el('label', 'flw-check', parent), i = el('input', '', l); i.type = 'checkbox'; i.checked = on;
    l.append(' '); el('span', '', l, html); i.addEventListener('change', schedule); return i;
  }
  const coupleZ = check(top, 'Z<sub>0</sub> from U (Brinkman-Rice, U<sub>c</sub> = 12|t|)', false);
  const boxes = { model: el('div', 'flw-controls', root) };
  function section(name) {
    const d = el('details', 'flw-sec', root); el('summary', '', d, name);
    return el('div', 'flw-controls', d);
  }
  boxes.band = section('Band');
  boxes.disp = section('Display');
  for (const c of Object.values(SL)) { c.onInput = schedule; slider(boxes[c.box], c); c.wrap = c.el.parentNode; }
  const chk = el('div', 'flw-checks', boxes.disp);
  const fermiChk = check(chk, '× Fermi function n<sub>F</sub>(ω) (photoemission view)', false);
  const overlayChk = check(chk, 'overlays (bare band, Zε<sub>k</sub>)', true);
  const presetBox = el('div', 'flw-btns', root);
  const presetBtns = [['default', 'Reset', null], ['strong', 'Near the Mott transition, Z = 0.08', 'hub'], ['flstrong', 'Strongly correlated, Z = 0.2', 'fl']].map(([k, t, m]) => {
    const b = el('button', 'pill', presetBox, t); b.type = 'button'; b.dataset.mode = m || '';
    b.addEventListener('click', () => applyPreset(k)); return b;
  });

  const grid = el('div', 'flw-grid', root);
  function panel(cls, title, canvasCls, legend) {
    const p = el('section', 'flw-panel ' + cls, grid);
    el('h4', '', p, title);
    const cv = el('canvas', canvasCls, p);
    const rd = el('p', 'flw-read', p);
    el('p', 'flw-legend', p, legend);
    return [cv, rd];
  }
  const [cvBand, rdBand] = panel('flw-wide', 'A(k, ω) along Γ–X–M–Γ and local spectral function A<sub>loc</sub>(ω)', 'flw-band',
    '<span><i class="sw-line sw-dash sw-c2"></i>bare ε<sub>k</sub>, bare density of states</span><span><i class="sw-line sw-dot sw-acc"></i>Zε<sub>k</sub></span>' +
    '<span><i class="sw-line sw-c1"></i>A<sub>loc</sub>(ω) = (1/N) Σ<sub>k</sub> A(k, ω)</span><span><i class="sw-fill sw-c1"></i>A<sub>loc</sub>(ω) n<sub>F</sub>(ω)</span><span><i class="sw-line sw-mut"></i>ω<sub>cut</sub></span>');
  const [cvFS, rdFS] = panel('flw-big', 'Constant-energy map A(k, ω<sub>cut</sub>)', 'flw-square',
    '<span><i class="sw-line sw-dash sw-c2"></i>bare contour ε<sub>k</sub> = ω<sub>cut</sub></span><span><i class="sw-line sw-dot sw-acc"></i>ε<sub>k</sub> = ω<sub>cut</sub> − Re Σ(ω<sub>cut</sub>)</span>');
  const [cvSig, rdSig] = panel('', 'Σ<sup>R</sup>(ω) on the real axis', 'flw-plot',
    '<span><i class="sw-line sw-c3"></i>Re Σ</span><span><i class="sw-line sw-c1"></i>Im Σ</span><span><i class="sw-line sw-dot sw-c3"></i>slope ∂<sub>ω</sub>Re Σ(0) ω</span><span><i class="sw-fill sw-c2"></i>ω − ε<sub>k</sub> for all k (bandwidth)</span>');
  const [cvMats, rdMats] = panel('', 'Σ(iω<sub>n</sub>) on the Matsubara axis', 'flw-plot',
    '<span><i class="sw-line sw-c1"></i>Im Σ(iω), continuous ω</span><span><i class="sw-line sw-dot sw-c3"></i>(1 − 1/Z) ω</span><span><i class="sw-pt sw-c1"></i>ω<sub>n</sub> = (2n + 1)πk<sub>B</sub>T</span>');

  function isMott() { return MODE === 'hub' && coupleZ.checked; }

  /* ---------------- model ---------------- */
  function params() {
    const p = {}; for (const [id, c] of Object.entries(SL)) p[id] = c.val;
    p.kT = KB * p.T; MU = muFromFilling(p.t, p.tp, p.n); p.mu = MU;
    p.fermi = fermiChk.checked; p.overlay = overlayChk.checked;
    return p;
  }
  // Fermi liquid: -Im Sigma = a (w^2 + pi^2 T^2) exp(-w^2/Lambda^2), Lambda such that Z(T = 0) = Z0.
  function makeModelFL(p) {
    const Z0 = Math.max(p.Z0, 0.01);       // Z0 = 0 would give Lambda = infinity and NaN (bug in the original)
    const al = 1 / Z0 - 1, T2 = p.kT * p.kT, a = p.a, L = Math.max(SQPI * al / a, 1e-9), b = PI ** 2 * a, noSig = al < 1e-6;
    const sigR = w => { if (noSig) return [0, 0]; const x = w / L, P = a * w * w + b * T2; return [(2 * SQPI * P * dawson(x) - a * SQPI * L * w) / PI, -P * Math.exp(-x * x)]; };
    const sigM = nu => noSig ? 0 : -(b * T2 - a * nu * nu) * erfcx(nu / L) - a * nu * L / SQPI;
    const slope = noSig ? 0 : (2 * b * T2 / L - a * L) / SQPI;
    return { sigR, sigM, slope, a, L, fl: true };
  }
  // Fermi liquid + Hubbard bands: rho_Sigma = alpha/2 (e^2 + pi^2 T^2) [two Gaussians at +-Omega, width w],
  // second moment U^2/4, Z(T = 0) = 1/(1 + alpha) = Z0.
  function makeModel(p) {
    if (MODE === 'fl') return makeModelFL(p);
    if (isMott()) { const Uc = 12 * Math.abs(p.t); p.Z0 = Math.max(0, 1 - (p.U / Uc) ** 2); }
    if (p.Z0 < 1e-6) {                     // atomic limit: Sigma = U^2/(4 omega), Mott insulator
      const W2 = p.U * p.U / 4;
      return { sigR: x => [W2 / x, 0], sigM: nu => -W2 / nu, slope: -Infinity, a: Infinity, Om: 0, w: 0, L: 1, atomic: true };
    }
    const al = 1 / p.Z0 - 1, c = PI ** 2 * p.kT * p.kT, noSig = al < 1e-6;
    const Om = p.U / (2 * Math.sqrt(Math.max(al, 1e-9) * (1 + p.r * p.r / 2))), w = p.r * Om, x0 = Om / w;
    const g = e => { const u = (e - Om) / w, v = (e + Om) / w; return (Math.exp(-u * u) + Math.exp(-v * v)) / (SQPI * w); };
    const rho = e => al / 2 * (e * e + c) * g(e);
    const sigR = x => noSig ? [0, 0] : [al * ((x * x + c) * (dawson((x - Om) / w) + dawson((x + Om) / w)) / w - x), -PI * rho(x)];
    const E = Om + 8 * w;
    const sigM = nu => {
      if (noSig) return 0;
      const f = e => rho(e) / (nu * nu + e * e), bp = [0, nu, 4 * nu, Om - 4 * w, Om - w, Om, Om + w, Om + 4 * w, E].filter(v => v >= 0 && v <= E).sort((u, v) => u - v);
      let s = 0; for (let i = 0; i + 1 < bp.length; i++) if (bp[i + 1] > bp[i]) s += integ(f, bp[i], bp[i + 1], 1e-9);
      return -2 * nu * s;
    };
    const slope = noSig ? 0 : al * (2 * c * (1 - 2 * x0 * dawson(x0)) / (w * w) - 1);
    const a = noSig ? 0 : al * SQPI * Math.exp(-x0 * x0) / w;
    return { sigR, sigM, slope, a, Om, w, L: E };
  }
  // Z(T) = 1/(1 - dRe Sigma/domega at 0). At high T the slope can turn positive and exceed 1 (the
  // finite Im Sigma(0) spoils the Kramers-Kronig bound), then Z is not a quasi-particle weight.
  const Zof = M => { const Z = 1 / (1 - M.slope); return M.slope < 1 && Z <= 1.0001 ? Z : NaN; };
  function epsk(p, kx, ky) { const cx = Math.cos(kx), cy = Math.cos(ky); return 2 * p.t * (cx + cy) + 4 * p.tp * cx * cy - p.mu; }
  // mu from the filling (Luttinger: same Fermi volume as the non-interacting band, T = 0)
  let MU_KEY = '', MU_SORT = null;
  function muFromFilling(t, tp, n) {
    const key = t + ',' + tp;
    if (key !== MU_KEY) {
      const N = 256, e = new Float64Array(N * N);
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const cx = Math.cos(-PI + 2 * PI * (i + .5) / N), cy = Math.cos(-PI + 2 * PI * (j + .5) / N);
        e[i * N + j] = 2 * t * (cx + cy) + 4 * tp * cx * cy;
      }
      MU_SORT = e.sort(); MU_KEY = key;
    }
    const x = n / 2 * (MU_SORT.length - 1), i = Math.floor(x), f = x - i;
    return MU_SORT[i] + f * (MU_SORT[Math.min(i + 1, MU_SORT.length - 1)] - MU_SORT[i]);
  }
  function spec(w, e, s, d) { const X = w - e - s[0], Y = d - s[1]; return Y / (PI * (X * X + Y * Y)); }
  function fermi(w, kT) { const x = w / kT; return x > 40 ? 0 : x < -40 ? 1 : 1 / (1 + Math.exp(x)); }

  /* ---------------- heat maps ---------------- */
  let LUT = null;
  function makeLUT() {                     // panel -> spin -> ink, used with a square-root norm
    const st = [rgb(COL.panel), rgb(COL.c1), rgb(COL.ink)], out = new Uint8Array(256 * 3);
    for (let i = 0; i < 256; i++) {
      const u = i / 255 * 2, k = Math.min(1, Math.floor(u)), f = u - k;
      for (let j = 0; j < 3; j++) out[3 * i + j] = Math.round(st[k][j] + f * (st[k + 1][j] - st[k][j]));
    }
    LUT = out;
  }
  function heat(A, nx, ny, val, vmax) {    // val(i, j), j = 0 is the top row
    const off = document.createElement('canvas'); off.width = nx; off.height = ny;
    const oc = off.getContext('2d'), img = oc.createImageData(nx, ny), d = img.data;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const v = Math.sqrt(Math.min(1, Math.max(0, val(i, j) / vmax))), k = Math.round(v * 255), o = 4 * (j * nx + i);
      d[o] = LUT[3 * k]; d[o + 1] = LUT[3 * k + 1]; d[o + 2] = LUT[3 * k + 2]; d[o + 3] = 255;
    }
    oc.putImageData(img, 0, 0); A.ctx.imageSmoothingEnabled = true; A.ctx.drawImage(off, A.px, A.py, A.pw, A.ph);
  }
  function contour(A, n, xs, ys, f, color, dash) {   // marching squares for f = 0
    const v = new Float64Array(n * n);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) v[j * n + i] = f(xs[i], ys[j]);
    const c = A.ctx; c.strokeStyle = color; c.lineWidth = 1.4; c.setLineDash(dash); c.beginPath();
    for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++) {
      const q = [v[j * n + i], v[j * n + i + 1], v[(j + 1) * n + i + 1], v[(j + 1) * n + i]];
      const P = [[xs[i], ys[j]], [xs[i + 1], ys[j]], [xs[i + 1], ys[j + 1]], [xs[i], ys[j + 1]]], pts = [];
      for (let e = 0; e < 4; e++) {
        const a = q[e], b = q[(e + 1) % 4];
        if ((a < 0) !== (b < 0)) { const t = a / (a - b), p0 = P[e], p1 = P[(e + 1) % 4]; pts.push([p0[0] + t * (p1[0] - p0[0]), p0[1] + t * (p1[1] - p0[1])]); }
      }
      for (let k = 0; k + 1 < pts.length; k += 2) { c.moveTo(A.X(pts[k][0]), A.Y(pts[k][1])); c.lineTo(A.X(pts[k + 1][0]), A.Y(pts[k + 1][1])); }
    }
    c.stroke(); c.setLineDash([]);
  }

  /* ---------------- k path ---------------- */
  const SEG = [[[0, 0], [PI, 0]], [[PI, 0], [PI, PI]], [[PI, PI], [0, 0]]];
  const SLEN = SEG.map(s => Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1])), LTOT = SLEN.reduce((x, y) => x + y);
  function kAt(s) {
    let acc = 0;
    for (let i = 0; i < 3; i++) {
      if (s <= acc + SLEN[i] || i === 2) { const f = Math.min(1, (s - acc) / SLEN[i]), g = SEG[i]; return [g[0][0] + f * (g[1][0] - g[0][0]), g[0][1] + f * (g[1][1] - g[0][1])]; }
      acc += SLEN[i];
    }
  }

  /* ---------------- render ---------------- */
  let pending = false;
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; render(); }); } }
  function render() {
    const p = params(), fl = MODE === 'fl';
    const M = makeModel(p);
    modeBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === MODE)));
    SL.a.wrap.hidden = !fl; SL.U.wrap.hidden = fl; SL.r.wrap.hidden = fl;
    coupleZ.parentNode.hidden = fl;
    SL.Z0.el.min = fl ? 0.01 : 0;
    const mott = isMott(); SL.Z0.el.disabled = mott; SL.Z0.wrap.classList.toggle('flw-off', mott); if (mott) SL.Z0.set(p.Z0);
    presetBtns.forEach(b => { b.hidden = !!b.dataset.mode && b.dataset.mode !== MODE; });
    SL.wcut.el.min = -p.wmax; SL.wcut.el.max = p.wmax;
    if (Math.abs(SL.wcut.val) > p.wmax) SL.wcut.set(Math.sign(SL.wcut.val) * p.wmax);
    p.wcut = SL.wcut.val;
    for (const c of Object.values(SL)) c.show();
    if (!LUT) makeLUT();
    const B = drawBandAndLoc(p, M);
    drawFS(p, M); drawSigma(p, M, B); drawMats(p, M);
  }

  let bandA = null;
  function drawBandAndLoc(p, M) {
    const S = prep(cvBand), dosW = Math.max(80, 0.27 * S.W);
    const A = axes(S, [0, LTOT], [-p.wmax, p.wmax], { r: dosW + 16 }); bandA = A;
    const nk = 300, nw = 280, ws = [], sg = [], ek = [];
    for (let j = 0; j < nw; j++) { const w = p.wmax * (1 - 2 * j / (nw - 1)); ws.push(w); sg.push(M.sigR(w)); }
    for (let i = 0; i < nk; i++) { const k = kAt(LTOT * i / (nk - 1)); ek.push(epsk(p, k[0], k[1])); }
    heat(A, nk, nw, (i, j) => spec(ws[j], ek[i], sg[j], p.delta) * (p.fermi ? fermi(ws[j], p.kT) : 1), p.vmax);
    A.clip();
    const xs = [], eb = [], eq = [], Z = Zof(M);
    for (let i = 0; i <= 400; i++) { const s = LTOT * i / 400, k = kAt(s); xs.push(s); const e = epsk(p, k[0], k[1]); eb.push(e); eq.push(Z * e); }
    if (p.overlay) { line(A, xs, eb, COL.c2, 1.3, [5, 4]); if (isFinite(Z)) line(A, xs, eq, COL.acc, 1.8, [2, 3]); }
    const c = A.ctx; c.strokeStyle = rgba(COL.muted, .6); c.lineWidth = .7;
    for (const s of [SLEN[0], SLEN[0] + SLEN[1]]) { c.beginPath(); c.moveTo(A.X(s), A.py); c.lineTo(A.X(s), A.py + A.ph); c.stroke(); }
    c.strokeStyle = COL.muted; c.lineWidth = 1; c.beginPath(); c.moveTo(A.px, A.Y(p.wcut)); c.lineTo(A.px + A.pw, A.Y(p.wcut)); c.stroke();
    c.restore();
    frame(A, { xticks: [[0, 'Γ'], [SLEN[0], 'X'], [SLEN[0] + SLEN[1], 'M'], [LTOT, 'Γ']], ylabel: 'ω (eV)' });
    rdBand.innerHTML = 'Tap or drag in the band plot to set ω<sub>cut</sub>.';

    // local spectral function next to it, sharing the ω axis
    const D = bareDOS(p), nl = 500, wl = [], Al = [], A0 = [], Af = [];
    for (let i = 0; i < nl; i++) {
      const w = -p.wmax + 2 * p.wmax * i / (nl - 1), s = M.sigR(w); let a = 0, a0 = 0;
      for (let b = 0; b < D.ec.length; b++) { const wb = D.w[b]; if (!wb) continue; a += wb * spec(w, D.ec[b], s, p.delta); a0 += wb * spec(w, D.ec[b], [0, 0], p.delta); }
      wl.push(w); Al.push(a); A0.push(a0); Af.push(a * fermi(w, p.kT));
    }
    const xmax = Math.max(...Al, ...A0) * 1.08 || 1;
    const L = axes(S, [0, xmax], [-p.wmax, p.wmax], { l: S.W - dosW, r: 8 });
    frame(L, { grid: true, xlabel: 'A_{loc} (1/eV)', yticks: niceTicks(-p.wmax, p.wmax, 5).map(v => [v, '']), nx: 2 });
    L.clip(); const lc = L.ctx;
    lc.strokeStyle = COL.muted; lc.lineWidth = .7; lc.beginPath(); lc.moveTo(L.px, L.Y(0)); lc.lineTo(L.px + L.pw, L.Y(0)); lc.stroke();
    if (p.fermi) {
      lc.fillStyle = rgba(COL.c1, .3); lc.beginPath(); lc.moveTo(L.X(0), L.Y(wl[0]));
      for (let i = 0; i < nl; i++) lc.lineTo(L.X(Af[i]), L.Y(wl[i]));
      lc.lineTo(L.X(0), L.Y(wl[nl - 1])); lc.closePath(); lc.fill();
    }
    line(L, A0, wl, COL.c2, 1.3, [5, 4]);
    line(L, Al, wl, COL.c1, 1.8);
    lc.restore();
    return D;
  }

  function drawFS(p, M) {
    const S = prep(cvFS), side = Math.min(S.W - 54, S.H - 44), ml = 44 + Math.max(0, (S.W - 54 - side) / 2);
    const A = axes(S, [-PI, PI], [-PI, PI], { l: ml, r: S.W - ml - side, t: 8, b: S.H - 8 - side });
    const n = 220, ks = Array.from({ length: n }, (_, i) => -PI + 2 * PI * (i + .5) / n), s = M.sigR(p.wcut), ff = p.fermi ? fermi(p.wcut, p.kT) : 1;
    heat(A, n, n, (i, j) => spec(p.wcut, epsk(p, ks[i], ks[n - 1 - j]), s, p.delta) * ff, p.vmax);
    A.clip();
    if (p.overlay) {
      const nc = 161, kc = Array.from({ length: nc }, (_, i) => -PI + 2 * PI * i / (nc - 1));
      contour(A, nc, kc, kc, (x, y) => epsk(p, x, y) - p.wcut, COL.c2, [5, 4]);
      if (isFinite(s[0]) && Math.abs(s[0]) > 1e-6) contour(A, nc, kc, kc, (x, y) => epsk(p, x, y) - (p.wcut - s[0]), COL.acc, [2, 3]);
    }
    A.ctx.restore();
    const pt = [[-PI, '−π'], [-PI / 2, '−π/2'], [0, '0'], [PI / 2, 'π/2'], [PI, 'π']];
    frame(A, { xticks: pt, yticks: pt, xlabel: 'k_x', ylabel: 'k_y' });
    rdFS.innerHTML = 'ω<sub>cut</sub> = ' + p.wcut.toFixed(3) + ' eV';
  }

  // bare density of states as a histogram of eps_k - mu on a fine k grid
  let DOS_KEY = '', DOS = null;
  function bareDOS(p) {
    const key = p.t + ',' + p.tp + ',' + p.mu;
    if (key !== DOS_KEY) {
      const N = 256, nb = 800, lo = -4 * Math.abs(p.t) - 4 * Math.abs(p.tp) - p.mu - 1e-6, hi = 4 * Math.abs(p.t) + 4 * Math.abs(p.tp) - p.mu + 1e-6;
      const h = new Float64Array(nb), de = (hi - lo) / nb; let emin = Infinity, emax = -Infinity;
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const v = epsk(p, -PI + 2 * PI * (i + .5) / N, -PI + 2 * PI * (j + .5) / N);
        emin = Math.min(emin, v); emax = Math.max(emax, v); h[Math.min(nb - 1, Math.floor((v - lo) / de))] += 1 / (N * N);
      }
      DOS = { ec: Array.from({ length: nb }, (_, i) => lo + (i + .5) * de), w: h, emin, emax }; DOS_KEY = key;
    }
    return DOS;
  }

  function drawSigma(p, M, D) {
    const n = 500, ws = [], re = [], im = [];
    for (let i = 0; i < n; i++) { const w = -p.wmax + 2 * p.wmax * i / (n - 1), s = M.sigR(w); ws.push(w); re.push(s[0]); im.push(s[1]); }
    let ym = 0; for (let i = 0; i < n; i++) if (isFinite(re[i])) ym = Math.max(ym, Math.abs(re[i]), Math.abs(im[i]));
    ym = Math.min(Math.max(ym * 1.12, 0.1), 2.5 * p.wmax);
    const A = axes(prep(cvSig), [-p.wmax, p.wmax], [-ym, ym]);
    frame(A, { grid: true, xlabel: 'ω (eV)', ylabel: 'Σ(ω) (eV)' });
    A.clip();
    const c = A.ctx;
    c.strokeStyle = COL.muted; c.lineWidth = .7; c.beginPath(); c.moveTo(A.px, A.Y(0)); c.lineTo(A.px + A.pw, A.Y(0)); c.moveTo(A.X(0), A.py); c.lineTo(A.X(0), A.py + A.ph); c.stroke();
    c.fillStyle = rgba(COL.c2, .2); c.beginPath();
    c.moveTo(A.X(ws[0]), A.Y(ws[0] - D.emax)); c.lineTo(A.X(ws[n - 1]), A.Y(ws[n - 1] - D.emax));
    c.lineTo(A.X(ws[n - 1]), A.Y(ws[n - 1] - D.emin)); c.lineTo(A.X(ws[0]), A.Y(ws[0] - D.emin)); c.closePath(); c.fill();
    line(A, ws, ws.map(w => M.slope * w), COL.c3, 1.2, [2, 3]);
    line(A, ws, im, COL.c1, 2); line(A, ws, re, COL.c3, 2);
    if (M.atomic) {                       // -pi U^2/4 delta(omega)
      const X0 = A.X(0); c.strokeStyle = COL.c1; c.fillStyle = COL.c1; c.lineWidth = 2.5;
      c.beginPath(); c.moveTo(X0, A.Y(0)); c.lineTo(X0, A.py + A.ph - 10); c.stroke();
      c.beginPath(); c.moveTo(X0, A.py + A.ph); c.lineTo(X0 - 5, A.py + A.ph - 12); c.lineTo(X0 + 5, A.py + A.ph - 12); c.closePath(); c.fill();
    }
    c.restore();
    const Z = Zof(M), zs = isFinite(Z) ? 'Z(T) = ' + Z.toFixed(3) : '∂<sub>ω</sub>Re Σ(0) = ' + M.slope.toPrecision(3) + ' &gt; 0: no quasi-particle weight';
    rdSig.innerHTML = M.atomic ? 'Z = 0: atomic limit, Σ = U<sup>2</sup>/4ω' : M.fl
      ? `${zs}, Λ = ${M.L.toFixed(2)} eV, Im Σ(0) = ${M.sigR(0)[1].toExponential(1)} eV`
      : `${zs}, Ω = ${M.Om.toFixed(2)} eV, w = ${M.w.toFixed(2)} eV, a = ${M.a.toPrecision(2)} eV<sup>−1</sup>`;
  }

  function drawMats(p, M) {
    const nuMax = p.wmax, nc = 400, nus = [], ims = [];
    for (let i = 1; i <= nc; i++) { const nu = nuMax * i / nc; nus.push(nu); ims.push(M.sigM(nu)); }
    const pts = []; for (let n = 0; n < 2000; n++) { const nu = (2 * n + 1) * PI * p.kT; if (nu > nuMax) break; pts.push([nu, M.sigM(nu)]); }
    let lo = Math.min(0, ...ims, ...pts.map(q => q[1])), hi = Math.max(0, ...ims, ...pts.map(q => q[1]));
    lo = Math.max(lo, -2.5 * nuMax); const pad = 0.08 * (hi - lo || 1); lo -= pad; hi += pad;
    const A = axes(prep(cvMats), [0, nuMax], [lo, hi]);
    frame(A, { grid: true, xlabel: 'ω_n (eV)', ylabel: 'Im Σ(iω_n) (eV)' });
    A.clip(); const c = A.ctx;
    c.strokeStyle = COL.muted; c.lineWidth = .7; c.beginPath(); c.moveTo(A.px, A.Y(0)); c.lineTo(A.px + A.pw, A.Y(0)); c.stroke();
    line(A, [0, nuMax], [0, M.slope * nuMax], COL.c3, 1.2, [2, 3]);
    line(A, nus, ims, COL.c1, 1.5);
    const rr = pts.length > 150 ? 2 : 3.5;
    c.fillStyle = COL.c1;
    for (const [nu, v] of pts) { c.beginPath(); c.arc(A.X(nu), A.Y(v), rr, 0, 2 * PI); c.fill(); }
    if (pts.length) { c.beginPath(); c.arc(A.X(pts[0][0]), A.Y(pts[0][1]), 6, 0, 2 * PI); c.strokeStyle = COL.acc; c.lineWidth = 1.5; c.stroke(); }
    c.restore();
    rdMats.innerHTML = pts.length + (pts.length === 1 ? ' Matsubara frequency' : ' Matsubara frequencies') + ' with ω<sub>n</sub> &lt; ' + nuMax.toFixed(2) + ' eV (first one circled)';
  }

  /* ---------------- presets ---------------- */
  const PRESETS = {
    default:   { Z0: 0.33, U: 2.5, r: 0.8, T: 100, t: -0.25, tp: 0, n: 1, wmax: 3, wcut: 0, vmax: 1.5, delta: 0.01 },
    strong:    { Z0: 0.08, U: 3, r: 0.8, T: 50, t: -0.25, tp: 0, n: 1, wmax: 3, wcut: 0, vmax: 1, delta: 0.01 },
    fldefault: { Z0: 0.5, a: 1, T: 100, t: -0.25, tp: 0, n: 1, wmax: 1.5, wcut: 0, vmax: 3, delta: 0.01 },
    flstrong:  { Z0: 0.2, a: 2, T: 50, t: -0.25, tp: 0, n: 1, wmax: 4, wcut: 0, vmax: 0.5, delta: 0.01 },
  };
  function applyPreset(name) {
    const P = PRESETS[name === 'default' ? (MODE === 'fl' ? 'fldefault' : 'default') : name];
    if (name === 'strong') coupleZ.checked = false;
    for (const k of Object.keys(SL)) if (P[k] !== undefined) SL[k].set(P[k]);
    SL.wcut.el.min = -P.wmax; SL.wcut.el.max = P.wmax; SL.wcut.set(P.wcut);
    schedule();
  }

  /* ---------------- interaction: tap or drag in the band plot sets omega_cut ---------------- */
  {
    let on = false;
    const setCut = e => {
      if (!bandA) return;
      const Y = e.clientY - cvBand.getBoundingClientRect().top, w = bandA.yr[0] + (1 - (Y - bandA.py) / bandA.ph) * (bandA.yr[1] - bandA.yr[0]);
      const m = SL.wmax.val; SL.wcut.set(Math.max(-m, Math.min(m, Math.round(w * 200) / 200))); schedule();
    };
    cvBand.addEventListener('pointerdown', e => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      on = true;
      if (e.pointerType !== 'touch') { try { cvBand.setPointerCapture(e.pointerId); } catch (_) {} setCut(e); }
    });
    cvBand.addEventListener('pointermove', e => { if (on && e.pointerType !== 'touch') setCut(e); });
    cvBand.addEventListener('pointerup', e => { if (on && e.pointerType === 'touch') setCut(e); on = false; });  // touch: a tap, so scrolling still works
    cvBand.addEventListener('pointercancel', () => { on = false; });
  }

  colours();
  document.addEventListener('themechange', () => { colours(); makeLUT(); render(); });
  let rq = false;
  new ResizeObserver(() => { if (!rq) { rq = true; requestAnimationFrame(() => { rq = false; render(); }); } }).observe(root);
  applyPreset('default');
};
