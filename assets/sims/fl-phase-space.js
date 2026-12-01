// Fermi liquid, phase-space argument (Sec. 4.1.3 of the notes).
// Port of coding_examples/fl_phase_space/fl_phase_space.html.
// Units: eps_F = 1, p_F = 1, eps = p^2. Left: live Monte Carlo sampling of allowed scattering
// events of particle 1 in a 2D Fermi disc. Right: golden-rule rate with a constant matrix element
// in 2D and 3D, compared with (eps1 - eps_F)^2 + pi^2 (k_B T)^2, Eq. (4.2) with b = pi^2 a.
window.Sims = window.Sims || {};
window.Sims['fl-phase-space'] = function (fig, kit) {
  'use strict';
  const root = fig.querySelector('.widget');
  if (!root) return;
  const PI = Math.PI, FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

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

  /* ---------------- physics ---------------- */
  function mulberry(seed) {
    return () => {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const occ = (e, T) => T <= 0 ? (e < 1 ? 1 : e > 1 ? 0 : 0.5) : 1 / (1 + Math.exp(Math.max(-60, Math.min(60, (e - 1) / T))));

  // Golden-rule rate with constant matrix element,
  // 1/tau ~ int d^d p2 int d^d p3 delta(e1 + e2 - e3 - e4) [f2 (1 - f3)(1 - f4) + (1 - f2) f3 f4],  p4 = p1 + p2 - p3.
  // With p3,4 = P/2 +- q the delta function fixes |q| = |p1 - p2|/2 and leaves the weight |q|^(d-2) dOmega_q.
  function rate(d, x, T, N, K, rnd) {
    const p1 = Math.sqrt(1 + x), elo = Math.max(0, 1 - x - 14 * T), ehi = 1 + 14 * T;
    const rlo = Math.sqrt(elo), rhi = Math.sqrt(ehi);
    const V = d === 2 ? PI * (ehi - elo) : 4 / 3 * PI * (rhi ** 3 - rlo ** 3);
    let s = 0;
    for (let n = 0; n < N; n++) {
      const r = d === 2 ? Math.sqrt(elo + rnd() * (ehi - elo)) : Math.cbrt(rlo ** 3 + rnd() * (rhi ** 3 - rlo ** 3));
      let ax, ay, az = 0;
      if (d === 2) { const ph = 2 * PI * rnd(); ax = Math.cos(ph); ay = Math.sin(ph); }
      else { const z = 2 * rnd() - 1, ph = 2 * PI * rnd(), sr = Math.sqrt(1 - z * z); ax = sr * Math.cos(ph); ay = sr * Math.sin(ph); az = z; }
      const x2 = r * ax, y2 = r * ay, z2 = r * az, f2 = occ(r * r, T);
      const Px = (p1 + x2) / 2, Py = y2 / 2, Pz = z2 / 2, q = 0.5 * Math.hypot(p1 - x2, y2, z2), w = d === 3 ? q : 1;
      for (let k = 0; k < K; k++) {
        let bx, by, bz = 0;
        if (d === 2) { const ph = 2 * PI * rnd(); bx = Math.cos(ph); by = Math.sin(ph); }
        else { const z = 2 * rnd() - 1, ph = 2 * PI * rnd(), sr = Math.sqrt(1 - z * z); bx = sr * Math.cos(ph); by = sr * Math.sin(ph); bz = z; }
        const e3 = (Px + q * bx) ** 2 + (Py + q * by) ** 2 + (Pz + q * bz) ** 2, e4 = (Px - q * bx) ** 2 + (Py - q * by) ** 2 + (Pz - q * bz) ** 2;
        const f3 = occ(e3, T), f4 = occ(e4, T);
        s += (f2 * (1 - f3) * (1 - f4) + (1 - f2) * f3 * f4) * w;   // out- plus in-scattering
      }
    }
    return V * s / (N * K);
  }
  const XMIN = 0.003, XMAX = 0.5;
  const XS = Array.from({ length: 28 }, (_, i) => XMIN * Math.pow(XMAX / XMIN, i / 27));
  let NORM = null, CURVES = null;
  function computeCurves() {
    if (!NORM) NORM = { 2: rate(2, 0.05, 0, 60000, 4, mulberry(7)) / 0.0025, 3: rate(3, 0.05, 0, 60000, 4, mulberry(7)) / 0.0025 };
    const T = SL.T.val; CURVES = { T };
    for (const d of [2, 3]) { const rnd = mulberry(11); CURVES[d] = XS.map(x => rate(d, x, T, 16000, 4, rnd) / NORM[d]); }
    drawPlots();
  }

  /* ---------------- DOM ---------------- */
  const SL = {
    x: { label: 'ε<sub>1</sub> − ε<sub>F</sub>', min: XMIN, max: XMAX, val: 0.1, log: true, fmt: v => v.toFixed(3) + ' ε<sub>F</sub>' },
    T: { label: 'k<sub>B</sub>T', min: 0, max: 0.08, val: 0, step: 0.001, fmt: v => v.toFixed(3) + ' ε<sub>F</sub>' },
  };
  const ctlBox = el('div', 'flw-controls', root);
  for (const [id, c] of Object.entries(SL)) { c.onInput = () => onParams(id); slider(ctlBox, c); }
  const btnBox = el('div', 'flw-btns', ctlBox);
  const runBtn = el('button', 'pill', btnBox); runBtn.type = 'button';
  const clrBtn = el('button', 'pill', btnBox, 'Clear'); clrBtn.type = 'button';

  const grid = el('div', 'flw-grid', root);
  const pBig = el('section', 'flw-panel flw-big', grid);
  el('h4', '', pBig, 'Scattering events of particle 1 (2D Fermi disc)');
  const cvPS = el('canvas', 'flw-square', pBig);
  const readPS = el('p', 'flw-read', pBig);
  el('p', 'flw-legend', pBig,
    '<span><i class="sw-fill sw-occ"></i>occupied</span>' +
    '<span><i class="sw-fill sw-c1"></i>partner shell 2ε<sub>F</sub> − ε<sub>1</sub> &lt; ε<sub>2</sub> &lt; ε<sub>F</sub></span>' +
    '<span><i class="sw-fill sw-c2"></i>final-state shell ε<sub>F</sub> &lt; ε<sub>3,4</sub> &lt; ε<sub>1</sub></span>' +
    '<span><i class="sw-dot sw-c3"></i>particle 1</span><span><i class="sw-ring sw-c1"></i>partner 2</span><span><i class="sw-dot sw-c2"></i>final 3, 4</span>');

  const pRate = el('section', 'flw-panel', grid);
  el('h4', '', pRate, 'Scattering rate τ<sup>−1</sup>');
  const cvRate = el('canvas', 'flw-plot', pRate);
  el('p', 'flw-legend', pRate, '<span><i class="sw-line sw-c1"></i>3D</span><span><i class="sw-line sw-c2"></i>2D</span>' +
    '<span><i class="sw-line sw-dash sw-c3"></i>(ε<sub>1</sub> − ε<sub>F</sub>)<sup>2</sup> + π<sup>2</sup>(k<sub>B</sub>T)<sup>2</sup></span>');
  const pRatio = el('section', 'flw-panel', grid);
  el('h4', '', pRatio, 'Rate over energy τ<sup>−1</sup>/(ε<sub>1</sub> − ε<sub>F</sub>)');
  const cvRatio = el('canvas', 'flw-plot', pRatio);
  el('p', 'flw-legend', pRatio, '<span><i class="sw-line sw-c1"></i>3D</span><span><i class="sw-line sw-c2"></i>2D</span>' +
    '<span><i class="sw-line sw-dash sw-c3"></i>[(ε<sub>1</sub> − ε<sub>F</sub>)<sup>2</sup> + π<sup>2</sup>(k<sub>B</sub>T)<sup>2</sup>]/(ε<sub>1</sub> − ε<sub>F</sub>)</span>');

  /* ---------------- live sampling in the 2D picture ---------------- */
  let EVENTS = [], ATT = 0, ACC = 0, RUN = !kit.reduced, rndPic = mulberry(3);
  function setRunLabel() { runBtn.textContent = RUN ? 'Pause' : 'Sample'; runBtn.setAttribute('aria-pressed', String(RUN)); }
  function sampleFrame(n) {
    const x = SL.x.val, T = SL.T.val, p1 = Math.sqrt(1 + x), R = Math.sqrt(1 + 14 * T);
    for (let i = 0; i < n; i++) {
      ATT++;
      const r = R * Math.sqrt(rndPic()), ph = 2 * PI * rndPic(), x2 = r * Math.cos(ph), y2 = r * Math.sin(ph);
      const Px = (p1 + x2) / 2, Py = y2 / 2, q = 0.5 * Math.hypot(p1 - x2, y2), th = 2 * PI * rndPic();
      const x3 = Px + q * Math.cos(th), y3 = Py + q * Math.sin(th), x4 = Px - q * Math.cos(th), y4 = Py - q * Math.sin(th);
      const pr = occ(r * r, T) * (1 - occ(x3 * x3 + y3 * y3, T)) * (1 - occ(x4 * x4 + y4 * y4, T));
      if (rndPic() < pr) { ACC++; EVENTS.push([x2, y2, x3, y3, x4, y4]); if (EVENTS.length > 500) EVENTS.shift(); }
    }
  }
  function clearEvents() { EVENTS = []; ATT = 0; ACC = 0; }

  const L = 1.55;
  let occImg = null, occKey = '';
  function occupationImage(T) {           // cached: depends only on T and the theme colours
    const key = T + COL.panel + COL.c1;
    if (key === occKey) return occImg;
    const n = 260, off = document.createElement('canvas'); off.width = n; off.height = n;
    const oc = off.getContext('2d'), img = oc.createImageData(n, n), dd = img.data, bg = rgb(COL.panel), fg = rgb(COL.c1);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const px = -L + 2 * L * (i + .5) / n, py = L - 2 * L * (j + .5) / n, f = 0.28 * occ(px * px + py * py, T), o = 4 * (j * n + i);
      dd[o] = bg[0] + f * (fg[0] - bg[0]); dd[o + 1] = bg[1] + f * (fg[1] - bg[1]); dd[o + 2] = bg[2] + f * (fg[2] - bg[2]); dd[o + 3] = 255;
    }
    oc.putImageData(img, 0, 0); occImg = off; occKey = key;
    return off;
  }
  let picA = null;
  function drawPicture() {
    const S = prep(cvPS), x = SL.x.val, T = SL.T.val;
    const side = Math.min(S.W - 54, S.H - 44), ml = 44 + Math.max(0, (S.W - 54 - side) / 2);
    const A = axes(S, [-L, L], [-L, L], { l: ml, r: S.W - ml - side, t: 8, b: S.H - 8 - side }), c = A.ctx;
    picA = A;
    c.imageSmoothingEnabled = true; c.drawImage(occupationImage(T), A.px, A.py, A.pw, A.ph);
    const sc = A.pw / (2 * L), X0 = A.X(0), Y0 = A.Y(0);
    const ring = (r1, r2, col) => { c.fillStyle = col; c.beginPath(); c.arc(X0, Y0, r2 * sc, 0, 2 * PI); c.arc(X0, Y0, r1 * sc, 0, 2 * PI, true); c.fill(); };
    ring(Math.sqrt(Math.max(0, 1 - x)), 1, rgba(COL.c1, .45));
    ring(1, Math.sqrt(1 + x), rgba(COL.c2, .45));
    c.strokeStyle = COL.c1; c.lineWidth = 1.5; c.beginPath(); c.arc(X0, Y0, sc, 0, 2 * PI); c.stroke();
    c.strokeStyle = COL.c3; c.setLineDash([5, 4]); c.lineWidth = 1; c.beginPath(); c.arc(X0, Y0, Math.sqrt(1 + x) * sc, 0, 2 * PI); c.stroke(); c.setLineDash([]);
    c.lineWidth = 1.2; c.strokeStyle = COL.c1; c.beginPath();
    for (const e of EVENTS) { const X = A.X(e[0]), Y = A.Y(e[1]); c.moveTo(X + 3, Y); c.arc(X, Y, 3, 0, 2 * PI); }
    c.stroke();
    c.fillStyle = COL.c2; c.beginPath();
    for (const e of EVENTS) for (const k of [2, 4]) { const X = A.X(e[k]), Y = A.Y(e[k + 1]); c.moveTo(X + 2.4, Y); c.arc(X, Y, 2.4, 0, 2 * PI); }
    c.fill();
    c.fillStyle = COL.c3; c.strokeStyle = COL.panel; c.lineWidth = 1.5;
    c.beginPath(); c.arc(A.X(Math.sqrt(1 + x)), Y0, 6, 0, 2 * PI); c.fill(); c.stroke();
    frame(A, { xlabel: 'p_x / p_F', ylabel: 'p_y / p_F', nx: 6, ny: 6 });
    readPS.textContent = `${ACC} allowed of ${ATT.toLocaleString('en')} attempts` + (ATT ? ` (${(100 * ACC / ATT).toPrecision(2)} %)` : '') + '. Drag particle 1 sideways to change ε₁.';
  }

  /* ---------------- rate plots ---------------- */
  let rateA = null, ratioA = null;
  function drawPlots() {
    if (!CURVES) return;
    const x0 = SL.x.val, T = SL.T.val, lx = XS.map(Math.log10), g = XS.map(x => x * x + PI * PI * T * T);
    const all = [...CURVES[2], ...CURVES[3], ...g].filter(v => v > 0).map(Math.log10);
    const ylo = Math.floor(Math.min(...all)), yhi = Math.ceil(Math.max(...all) + 0.1);
    let A = axes(prep(cvRate), [lx[0], lx[lx.length - 1]], [ylo, yhi], { l: 50 });
    rateA = A;
    frame(A, { grid: true, xticks: logTicks(lx[0], lx[lx.length - 1]), yticks: logTicks(ylo, yhi), xlabel: '(ε_1 − ε_F) / ε_F', ylabel: 'τ^{−1} (arb. units)' });
    A.clip();
    line(A, lx, g.map(Math.log10), COL.c3, 1.3, [5, 4]);
    line(A, lx, CURVES[2].map(v => v > 0 ? Math.log10(v) : NaN), COL.c2, 2);
    line(A, lx, CURVES[3].map(v => v > 0 ? Math.log10(v) : NaN), COL.c1, 2);
    vline(A, Math.log10(x0), COL.muted, [3, 3]);
    A.ctx.restore();

    A = axes(prep(cvRatio), [0, XMAX], [0, 0.8], { l: 50 });
    ratioA = A;
    frame(A, { grid: true, xlabel: '(ε_1 − ε_F) / ε_F', ylabel: 'τ^{−1} / (ε_1 − ε_F)' });
    A.clip();
    const xf = Array.from({ length: 200 }, (_, i) => 0.0025 * (i + 1));
    line(A, xf, xf.map(x => (x * x + PI * PI * T * T) / x), COL.c3, 1.3, [5, 4]);
    line(A, XS, CURVES[2].map((v, i) => v / XS[i]), COL.c2, 2);
    line(A, XS, CURVES[3].map((v, i) => v / XS[i]), COL.c1, 2);
    vline(A, x0, COL.muted, [3, 3]);
    A.ctx.restore();
  }

  let tCurve = null;
  function onParams(id) {
    clearEvents(); if (!RUN) sampleFrame(20000);
    drawPicture(); drawPlots();
    if (id === 'T') { clearTimeout(tCurve); tCurve = setTimeout(computeCurves, 120); }
  }
  function setX(x) { SL.x.set(Math.max(XMIN, Math.min(XMAX, x))); onParams('x'); }
  // drag particle 1 along p_x, or the marker in the rate plots
  dragX(cvPS, X => { if (!picA) return; const p = picA.Xi(X); setX(p * p - 1); });
  dragX(cvRate, X => { if (rateA) setX(Math.pow(10, rateA.Xi(X))); });
  dragX(cvRatio, X => { if (ratioA) setX(ratioA.Xi(X)); });

  runBtn.addEventListener('click', () => { RUN = !RUN; setRunLabel(); });
  clrBtn.addEventListener('click', () => { clearEvents(); drawPicture(); });
  setRunLabel();

  function redraw() { drawPicture(); drawPlots(); }
  colours();
  document.addEventListener('themechange', () => { colours(); redraw(); });
  let rq = false;
  new ResizeObserver(() => { if (!rq) { rq = true; requestAnimationFrame(() => { rq = false; redraw(); }); } }).observe(root);

  if (!RUN) sampleFrame(20000);
  drawPicture();
  setTimeout(computeCurves, 0);
  kit.loop(fig, () => { if (RUN) { sampleFrame(3000); drawPicture(); } });
};
