// Fermi liquid, the quasi-particle in time (Sec. 4.2 of the notes).
// Port of coding_examples/fl_quasiparticle_dynamics/fl_quasiparticle_dynamics.html.
// An electron with bare energy eps_k (mu = 0) is added to a Fermi liquid with a causal model
// self-energy. Shown: A(k, omega), the survival amplitude |i G^R(k, t)| (log and linear) and the
// quality factor |eps~_k| tau_k / hbar of the quasi-particle as a function of |eps_k|.
window.Sims = window.Sims || {};
window.Sims['fl-qp-dynamics'] = function (fig, kit) {
  'use strict';
  const root = fig.querySelector('.widget');
  if (!root) return;
  const PI = Math.PI, FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';
  const SQPI = Math.sqrt(PI), KB = 8.617333262e-5, HBAR_FS = 0.6582119569; // eV/K, eV fs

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
            c1: v('--spin'), c2: v('--charge'), c3: v('--ink') };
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

  /* ---------------- model ---------------- */
  // Causal Fermi-liquid self-energy (same as the self-energy explorer):
  // -Im Sigma(w) = a (w^2 + pi^2 (k_B T)^2) exp(-w^2/Lambda^2), Lambda = sqrt(pi) alpha/a, alpha = 1/Z0 - 1,
  // Re Sigma from Kramers-Kronig (Dawson function). Z(T = 0) = Z0.
  function model(p) {
    const al = 1 / p.Z0 - 1, T2 = (KB * p.T) ** 2, a = p.a, L = Math.max(SQPI * al / a, 1e-9), b = PI * PI * a, no = al < 1e-6;
    const sigR = w => { if (no) return [0, 0]; const x = w / L, P = a * w * w + b * T2; return [(2 * SQPI * P * dawson(x) - a * SQPI * L * w) / PI, -P * Math.exp(-x * x)]; };
    return { sigR, L, Z: no ? 1 : 1 / (1 - (2 * b * T2 / L - a * L) / SQPI) };
  }
  // Quasi-particle solution of omega - eps - Re Sigma(omega) = 0 closest to Z eps. Only roots where
  // omega - eps - Re Sigma crosses zero upwards are peaks of A(k, omega) (Z_k > 0). The original also
  // accepted downward crossings, which are minima of A and gave Z_k < 0 and a negative width.
  function pole(M, e) {
    const W = Math.max(3, 6 * M.L), n = 3000, ref = Math.min(Math.max(M.Z, 0), 1) * e;
    let best = null, w0 = -W, f0 = w0 - e - M.sigR(w0)[0];
    for (let i = 1; i <= n; i++) {
      const w1 = -W + 2 * W * i / n, f1 = w1 - e - M.sigR(w1)[0];
      if (f0 < 0 && f1 >= 0) {
        let lo = w0, hi = w1;
        for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (m - e - M.sigR(m)[0] < 0) lo = m; else hi = m; }
        const r = (lo + hi) / 2; if (best === null || Math.abs(r - ref) < Math.abs(best - ref)) best = r;
      }
      w0 = w1; f0 = f1;
    }
    if (best === null) best = ref;
    const h = 1e-5, d = (M.sigR(best + h)[0] - M.sigR(best - h)[0]) / (2 * h), Zk = 1 / (1 - d);
    return { w: best, Zk, G: Zk * (-M.sigR(best)[1]) };   // G = hbar / tau_k
  }

  /* ---------------- DOM ---------------- */
  const fmtNum = v => { const a = Math.abs(v); return a === 0 ? '0' : a >= 100 ? v.toFixed(0) : a >= 10 ? v.toFixed(1) : a >= 1 ? v.toFixed(2) : a >= 0.01 ? v.toFixed(3) : v.toExponential(1); };
  const SL = {
    eps: { label: 'bare energy ε<sub>k</sub>', min: -0.5, max: 0.5, val: 0.15, step: 0.001, fmt: v => v.toFixed(3) + ' eV' },
    Z0:  { label: 'Z at T = 0', min: 0.05, max: 1, val: 0.5, step: 0.005, fmt: v => v.toFixed(3) },
    a:   { label: 'curvature a', min: 0.01, max: 30, val: 1, log: true, fmt: v => fmtNum(v) + ' eV<sup>−1</sup>' },
    T:   { label: 'T', min: 5, max: 3000, val: 20, log: true, fmt: v => (v < 100 ? v.toFixed(1) : v.toFixed(0)) + ' K (' + (1e3 * KB * v).toFixed(v < 120 ? 2 : 1) + ' meV)' },
  };
  const ctlBox = el('div', 'flw-controls', root);
  for (const c of Object.values(SL)) { c.onInput = schedule; slider(ctlBox, c); }
  el('p', 'flw-hint', root, 'Model: Im Σ(ω) = −a[ω<sup>2</sup> + π<sup>2</sup>(k<sub>B</sub>T)<sup>2</sup>] e<sup>−ω²/Λ²</sup>, Re Σ from the Kramers-Kronig relation, the cutoff Λ fixed by Z = Z<sub>0</sub> at T = 0. Energies are measured from μ = 0. Drag in the first or last panel to move ε<sub>k</sub>.');

  const grid = el('div', 'flw-grid', root);
  function panel(title, legend) {
    const p = el('section', 'flw-panel', grid);
    el('h4', '', p, title);
    const cv = el('canvas', 'flw-plot', p);
    el('p', 'flw-legend', p, legend);
    return cv;
  }
  const cvA = panel('Spectral function A(k, ω)',
    '<span><i class="sw-line sw-c1"></i>A(k, ω)</span><span><i class="sw-line sw-dash sw-c2"></i>quasi-particle Lorentzian, weight Z<sub>k</sub>, half width ħ/τ<sub>k</sub></span><span><i class="sw-line sw-dot sw-c3"></i>bare ε<sub>k</sub></span>');
  const cvLog = panel('Survival amplitude |G(k, t)|',
    '<span><i class="sw-line sw-c1"></i>|iG<sup>R</sup>(k, t)|</span><span><i class="sw-line sw-dash sw-c2"></i>Z<sub>k</sub> e<sup>−t/τ<sub>k</sub></sup></span><span><i class="sw-line sw-dash sw-mut"></i>bare electron</span><span><i class="sw-line sw-dot sw-mut"></i>t = τ<sub>k</sub></span>');
  const cvLin = panel('Re iG<sup>R</sup>(k, t)',
    '<span><i class="sw-line sw-c1"></i>Re iG<sup>R</sup>(k, t)</span><span><i class="sw-line sw-dash sw-c2"></i>±Z<sub>k</sub> e<sup>−t/τ<sub>k</sub></sup></span>');
  const cvQ = panel('Quality factor |ε̃<sub>k</sub>| τ<sub>k</sub>/ħ',
    '<span><i class="sw-line sw-c1"></i>|ε̃<sub>k</sub>| τ<sub>k</sub>/ħ</span><span><i class="sw-line sw-dash sw-c3"></i>∝ 1/|ε<sub>k</sub>|</span><span><i class="sw-line sw-dot sw-mut"></i>current ε<sub>k</sub></span>');
  const readA = el('p', 'flw-read', cvA.parentNode);
  cvA.parentNode.insertBefore(readA, cvA.nextSibling);
  const readLin = el('p', 'flw-read', cvLin.parentNode);
  cvLin.parentNode.insertBefore(readLin, cvLin.nextSibling);

  let pending = false;
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; render(); }); } }

  /* ---------------- render ---------------- */
  let frozenR = null, axA = null, axQ = null;
  function render() {
    const p = {}; for (const [k, c] of Object.entries(SL)) p[k] = c.val;
    const M = model(p), e = p.eps, P = pole(M, e);
    // frequency grid, residual R = A - quasi-particle Lorentzian (the Lorentzian is transformed analytically)
    const Wg = Math.max(3, 5 * M.L + Math.abs(e)), N = 4000, h = 2 * Wg / N, ws = new Float64Array(N), R = new Float64Array(N);
    for (let j = 0; j < N; j++) {
      const w = -Wg + (j + .5) * h, s = M.sigR(w), X = w - e - s[0], Y = -s[1];
      const A = Y > 0 || X !== 0 ? Y / (PI * (X * X + Y * Y)) : 0, L = P.G > 0 ? P.Zk * P.G / (PI * ((w - P.w) ** 2 + P.G * P.G)) : 0;
      ws[j] = w; R[j] = A - L;
    }
    const tInc = Math.min(0.35 * 2 * PI * HBAR_FS / h, 60);   // fs, the incoherent part has died out long before
    const iG = t => {                                          // i G^R(k,t) = int dw A(w) exp(-i w t/hbar), t in fs
      const ph = P.w * t / HBAR_FS, d = Math.exp(-P.G * t / HBAR_FS); let re = P.Zk * d * Math.cos(ph), im = -P.Zk * d * Math.sin(ph);
      if (t < tInc) { for (let j = 0; j < N; j++) { const q = ws[j] * t / HBAR_FS, rh = R[j] * h; re += rh * Math.cos(q); im -= rh * Math.sin(q); } }
      return [re, im];
    };
    drawA(M, P, e);
    drawLog(P, iG);
    drawLin(P, iG);
    drawQ(M, e);
  }

  function drawA(M, P, e) {
    const R = frozenR || Math.min(8, Math.max(1, 2.5 * Math.abs(e) + 0.5, 1.2 * Math.abs(P.w))), xs = [], ys = [], ls = [];
    for (let i = 0; i < 1200; i++) {
      const w = -R + 2 * R * i / 1199, s = M.sigR(w), X = w - e - s[0], Y = -s[1] + 1e-12;
      xs.push(w); ys.push(Y / (PI * (X * X + Y * Y))); ls.push(P.G > 0 ? P.Zk * P.G / (PI * ((w - P.w) ** 2 + P.G * P.G)) : NaN);
    }
    let bg = 0; for (let i = 0; i < xs.length; i++) if (Math.abs(xs[i] - P.w) > 0.1) bg = Math.max(bg, ys[i]);
    const ymax = Math.max(1.5, 4 * bg);
    const A = axes(prep(cvA), [-R, R], [0, ymax]); axA = A;
    frame(A, { grid: true, xlabel: 'ω (eV)', ylabel: 'A(k, ω) (1/eV)' });
    A.clip(); const c = A.ctx;
    vline(A, 0, COL.muted, []);
    vline(A, e, COL.c3, [2, 3]);
    line(A, xs, ls, COL.c2, 1.5, [6, 4]); line(A, xs, ys, COL.c1, 1.8);
    if (P.G === 0) { c.strokeStyle = COL.c2; c.lineWidth = 2.5; c.beginPath(); c.moveTo(A.X(P.w), A.Y(0)); c.lineTo(A.X(P.w), A.py + 8); c.stroke(); }
    c.restore();
    readA.innerHTML = `ε̃<sub>k</sub> = ${P.w.toFixed(4)} eV, Z<sub>k</sub> = ${P.Zk.toFixed(3)}, ħ/τ<sub>k</sub> = ${P.G > 0 ? P.G.toExponential(2) + ' eV' : '0'}`;
  }

  function drawLog(P, iG) {
    const tau = P.G > 0 ? HBAR_FS / P.G : Infinity, t1 = Math.min(1e7, Math.max(200, 10 * tau));
    const l0 = -2, l1 = Math.log10(t1), n = 360, lt = [], yv = [], env = [];
    for (let i = 0; i < n; i++) {
      const l = l0 + (l1 - l0) * i / (n - 1), t = 10 ** l, g = iG(t); lt.push(l); yv.push(Math.log10(Math.max(1e-6, Math.hypot(g[0], g[1]))));
      env.push(Math.log10(Math.max(1e-6, P.Zk * Math.exp(-P.G * t / HBAR_FS))));
    }
    const A = axes(prep(cvLog), [l0, l1], [-2.2, 0.15]);
    frame(A, { grid: true, xticks: logTicks(l0, l1), yticks: [[-2, '0.01'], [-1, '0.1'], [Math.log10(0.3), '0.3'], [0, '1']], xlabel: 't (fs)', ylabel: '|iG^R(k, t)|' });
    A.clip();
    line(A, [l0, l1], [0, 0], COL.muted, 1.3, [6, 4]);
    line(A, lt, env, COL.c2, 1.5, [6, 4]);
    line(A, lt, yv, COL.c1, 2);
    if (isFinite(tau) && Math.log10(tau) < l1) vline(A, Math.log10(tau), COL.muted, [2, 3]);
    A.ctx.restore();
  }

  function drawLin(P, iG) {
    const tau = P.G > 0 ? HBAR_FS / P.G : Infinity, per = Math.abs(P.w) > 1e-9 ? 2 * PI * HBAR_FS / Math.abs(P.w) : Infinity;
    let t1 = Math.min(3 * tau, 40 * per); if (!isFinite(t1)) t1 = 100; t1 = Math.max(t1, 5);
    const n = Math.max(400, Math.min(2000, Math.round(cvLin.clientWidth * 3))), ts = [], re = [], ep = [], em = [];
    for (let i = 0; i < n; i++) { const t = t1 * i / (n - 1), g = iG(t), d = P.Zk * Math.exp(-P.G * t / HBAR_FS); ts.push(t); re.push(g[0]); ep.push(d); em.push(-d); }
    const A = axes(prep(cvLin), [0, t1], [-1.05, 1.05]);
    frame(A, { grid: true, xlabel: 't (fs)', ylabel: 'Re iG^R(k, t)' });
    A.clip(); line(A, ts, ep, COL.c2, 1.4, [6, 4]); line(A, ts, em, COL.c2, 1.4, [6, 4]); line(A, ts, re, COL.c1, 1.3); A.ctx.restore();
    const nosc = P.G > 0 ? Math.abs(P.w) / (2 * PI * P.G) : Infinity;
    readLin.innerHTML = `oscillations within τ<sub>k</sub>: |ε̃<sub>k</sub>| τ<sub>k</sub>/(2πħ) = ${isFinite(nosc) ? (nosc < 100 ? nosc.toFixed(1) : nosc.toExponential(1)) : '∞'}`;
  }

  const ES = Array.from({ length: 50 }, (_, i) => 1e-3 * Math.pow(500, i / 49));
  function drawQ(M, e) {
    const q = ES.map(x => { const P = pole(M, x); return P.G > 0 ? Math.abs(P.w) / P.G : NaN; });
    const lq = q.map(v => v > 0 ? Math.log10(v) : NaN), fin = lq.filter(isFinite);
    const lo = Math.floor(Math.min(...fin, 0)), hi = Math.ceil(Math.max(...fin, 1));
    const lx = ES.map(Math.log10), A = axes(prep(cvQ), [lx[0], lx[lx.length - 1]], [lo, hi]); axQ = A;
    frame(A, { grid: true, xticks: logTicks(lx[0], lx[lx.length - 1]), yticks: logTicks(lo, hi), xlabel: '|ε_k| (eV)', ylabel: '|ε̃_k| τ_k / ħ' });
    A.clip();
    const i0 = 40; if (isFinite(lq[i0])) line(A, lx, lx.map(l => lq[i0] - (l - lx[i0])), COL.c3, 1.2, [5, 4]);
    line(A, lx, lq, COL.c1, 2);
    if (Math.abs(e) >= ES[0]) vline(A, Math.log10(Math.abs(e)), COL.muted, [2, 3]);
    A.ctx.restore();
  }

  /* ---------------- interaction ---------------- */
  function setEps(v) { SL.eps.set(Math.max(SL.eps.min, Math.min(SL.eps.max, Math.round(v * 1000) / 1000))); schedule(); }
  cvA.addEventListener('pointerdown', () => { frozenR = axA ? axA.xr[1] : null; });
  const unfreeze = () => { if (frozenR !== null) { frozenR = null; schedule(); } };
  cvA.addEventListener('pointerup', unfreeze); cvA.addEventListener('pointercancel', unfreeze);
  dragX(cvA, X => { if (axA) setEps(axA.Xi(X)); });
  dragX(cvQ, X => { if (axQ) setEps((SL.eps.val < 0 ? -1 : 1) * Math.pow(10, axQ.Xi(X))); });

  colours();
  document.addEventListener('themechange', () => { colours(); render(); });
  let rq = false;
  new ResizeObserver(() => { if (!rq) { rq = true; requestAnimationFrame(() => { rq = false; render(); }); } }).observe(root);
  render();
};
