// Analytic continuation in practice (notes Sec. 3.5.6, Fig. continuation_noise).
// G_A: two Lorentzians of Eq. (3.67). G_B: left peak split in two, right peak broadened, fitted at beta = 10
// so that |G_A - G_B| < 0.003 at all Matsubara frequencies. Both are evaluated on the line z = omega + iy.
// Left: the G-plane with the images of the line at height y (A solid, B dashed), of the real axis (faint) and
// of the imaginary axis with the Matsubara values (dots A, crosses B), plus a zoom on the Matsubara values with
// discs of radius sigma (the noise). Right: the blurred spectra -Im G(omega + iy)/pi, and the difference
// |G_A - G_B| as a function of the height y, compared with the noise level sigma.
window.Sims = window.Sims || {};
window.Sims.continuation = function (fig, kit) {
  const box = fig.querySelector('.widget');
  const wrap = document.createElement('div');
  wrap.className = 'ct-wrap';
  const cg = document.createElement('canvas'), cs = document.createElement('canvas');
  cg.className = 'ct-g'; cs.className = 'ct-s';
  cg.setAttribute('role', 'img');
  cg.setAttribute('aria-label', 'G-plane: the images of the line at height y for two Green\'s functions with different spectra, and their nearly identical Matsubara values.');
  cs.setAttribute('role', 'img');
  cs.setAttribute('aria-label', 'Top: the two spectra blurred by a Lorentzian of half width y. Bottom: the difference of the two Green\'s functions as a function of the height y on a logarithmic scale, compared with the noise level; drag to change y.');
  wrap.append(cg, cs);
  box.append(wrap);
  const xg = cg.getContext('2d'), xs = cs.getContext('2d');

  // ---------------------------------------------------------------- model
  const PA = [[0.6, -1.0, 0.15], [0.4, 1.5, 0.15]];                       // weight, position, half width
  const PB = [[0.298, -1.22, 0.08], [0.277, -0.80, 0.08], [0.425, 1.484, 0.25]];
  function G(p, x, y) {
    let re = 0, im = 0;
    for (const [w, e, g] of p) { const dx = x - e, dy = y + g, d = w / (dx * dx + dy * dy); re += dx * d; im -= dy * d; }
    return [re, im];
  }
  const diff = (x, y) => { const a = G(PA, x, y), b = G(PB, x, y); return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  let y = Math.PI / 10, beta = 10, sigma = 0.005;
  const wn = n => (2 * n + 1) * Math.PI / beta;
  const YM = 3.2;

  // omega grid: uniform core, dense near every peak, tails to infinity
  const OM = (() => {
    const a = [];
    for (let i = 0; i <= 600; i++) a.push(-6 + 12 * i / 600);
    for (const [, e, g] of PA.concat(PB)) for (let i = 0; i <= 80; i++) a.push(e + g * Math.tan(-1.5 + 3 * i / 80));
    for (let i = 1; i <= 40; i++) { const t = 6 * Math.pow(400, i / 40); a.push(t, -t); }
    return a.sort((p, q) => p - q);
  })();
  // largest difference on the line at height y, and the difference on the imaginary axis
  const DY = [], DI = [];
  for (let i = 0; i <= 200; i++) {
    const h = YM * i / 200;
    let m = 0;
    for (const x of OM) m = Math.max(m, diff(x, h));
    DY.push(h, m); DI.push(h, diff(0, h));
  }

  // ---------------------------------------------------------------- helpers
  let C = {};
  function colours() {
    const v = n => kit.cssVar('--' + n);
    C = { bg: v('panel'), ink: v('ink'), body: v('body'), muted: v('muted'), rule: v('rule'), acc: v('accent'),
          vv: v('charge'), sp: v('spin'), sans: v('sans') || 'system-ui, sans-serif' };
  }
  function rgba(hex, a) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  }
  function panel(px, py, pw, ph, x0, x1, y0, y1) {
    const P = { px, py, pw, ph, x0, x1, y0, y1 };
    P.X = u => P.px + (u - P.x0) / (P.x1 - P.x0) * P.pw;
    P.Y = v => P.py + (P.y1 - v) / (P.y1 - P.y0) * P.ph;
    P.u = X => P.x0 + (X - P.px) / P.pw * (P.x1 - P.x0);
    return P;
  }
  const lim = v => Math.max(-1e5, Math.min(1e5, v));
  function clip(ctx, P) { ctx.save(); ctx.beginPath(); ctx.rect(P.px, P.py, P.pw, P.ph); ctx.clip(); }
  function poly(ctx, P, pts, col, lw, dash) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      const X = lim(P.X(pts[i])), Y = lim(P.Y(pts[i + 1]));
      if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
    }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
  }
  function dot(ctx, X, Y, r, fill, stroke, lw = 1) {
    ctx.beginPath(); ctx.arc(X, Y, r, 0, 2 * Math.PI);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function cross(ctx, X, Y, r, col, lw) {
    ctx.beginPath(); ctx.moveTo(X - r, Y - r); ctx.lineTo(X + r, Y + r); ctx.moveTo(X - r, Y + r); ctx.lineTo(X + r, Y - r);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
  }
  function text(ctx, s, X, Y, col, align = 'left', size = 12, base = 'alphabetic') {
    ctx.font = `${size}px ${C.sans}`; ctx.fillStyle = col; ctx.textAlign = align; ctx.textBaseline = base; ctx.fillText(s, X, Y);
  }
  // label with a subscript, for example G_A
  function gsub(ctx, base, sb, rest, X, Y, col, size = 11) {
    ctx.font = `${size}px ${C.sans}`; ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    ctx.fillText(base, X, Y); X += ctx.measureText(base).width;
    ctx.font = `${Math.round(size * 0.75)}px ${C.sans}`; ctx.fillText(sb, X, Y + 3); X += ctx.measureText(sb).width;
    ctx.font = `${size}px ${C.sans}`; ctx.fillText(rest, X, Y); return X + ctx.measureText(rest).width;
  }
  function frame(ctx, P) { ctx.strokeStyle = C.rule; ctx.lineWidth = 1; ctx.strokeRect(P.px + 0.5, P.py + 0.5, P.pw - 1, P.ph - 1); }
  const lab = t => { const r = Math.abs(t) < 1e-9 ? 0 : t; return (r < 0 ? '−' : '') + +Math.abs(r).toFixed(3); };
  function ticks(ctx, P, step, axis, f = lab) {
    ctx.font = `11px ${C.sans}`; ctx.fillStyle = C.muted;
    if (axis === 'x') {
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (let t = Math.ceil(P.x0 / step - 1e-9) * step; t <= P.x1 + 1e-9; t += step) ctx.fillText(f(t), P.X(t), P.py + P.ph + 4);
    } else {
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (let t = Math.ceil(P.y0 / step - 1e-9) * step; t <= P.y1 + 1e-9; t += step) ctx.fillText(f(t), P.px - 5, P.Y(t));
    }
  }
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');
  const sig = v => v >= 0.01 ? v.toFixed(3) : v >= 0.001 ? v.toFixed(4) : v.toFixed(5);
  function line(p, h) { const o = [0, 0]; for (const x of OM) { const g = G(p, x, h); o.push(g[0], g[1]); } o.push(0, 0); return o; }
  const YS = []; for (let i = 0; i <= 200; i++) YS.push(4 * (i / 200) ** 2); for (let i = 1; i <= 40; i++) YS.push(4 * Math.pow(500, i / 40));
  function imag(p) { const o = []; for (const h of YS) { const g = G(p, 0, h); o.push(g[0], g[1]); } o.push(0, 0); return o; }
  const LA0 = line(PA, 0), LB0 = line(PB, 0), IA = imag(PA), IB = imag(PB);

  // ---------------------------------------------------------------- layout
  let W1 = 0, H1 = 0, W2 = 0, H2 = 0, Pg, Ps, Pd, row = false;
  function size(cv, ctx, w, h) {
    const d = window.devicePixelRatio || 1;
    cv.style.height = h + 'px';
    cv.width = Math.round(w * d); cv.height = Math.round(h * d);
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  function layout() {
    const W = box.clientWidth;
    if (!W) return;
    row = W >= 640;
    wrap.classList.toggle('ct-row', row);
    W1 = row ? Math.floor((W - 12) / 2) : W;
    W2 = row ? W - 12 - W1 : W;
    const L = 44, R = 10, pw = W2 - L - R, sh = Math.round(0.42 * pw), dh = Math.round(0.52 * pw);
    Ps = panel(L, 24, pw, sh, -3, 3, 0, 1.6);
    Pd = panel(L, 24 + sh + 54, pw, dh, 0, YM, -4, 1);
    H2 = Pd.py + dh + 34;
    H1 = row ? H2 : Math.round(Math.min(W1, 460));
    const gL = 40, gT = 24, gB = 34, gw = W1 - gL - 10, gh = H1 - gT - gB;
    // equal aspect, top edge at Im G = 0.7, centred on Re G = 0
    const s = Math.min(gw / 5.4, gh / 5.4), ex = gw / s / 2;
    Pg = panel(gL, gT, gw, gh, -ex, ex, 0.7 - gh / s, 0.7);
    size(cg, xg, W1, H1); size(cs, xs, W2, H2);
  }

  // ---------------------------------------------------------------- drawing
  function drawG() {
    const ctx = xg, P = Pg;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W1, H1);
    text(ctx, 'G-plane: line at height y', P.px, 15, C.ink, 'left', 13);
    clip(ctx, P);
    ctx.fillStyle = rgba(C.acc, 0.10); ctx.fillRect(P.px, P.py, P.pw, P.Y(0) - P.py);
    poly(ctx, P, [P.x0, 0, P.x1, 0], rgba(C.muted, 0.6), 1);
    poly(ctx, P, [0, P.y0, 0, P.y1], rgba(C.muted, 0.6), 1);
    poly(ctx, P, LA0, rgba(C.muted, 0.45), 1);
    poly(ctx, P, LB0, rgba(C.muted, 0.45), 1, [4, 3]);
    poly(ctx, P, IA, C.vv, 2);
    poly(ctx, P, line(PA, y), C.ink, 2);
    poly(ctx, P, line(PB, y), C.acc, 2, [6, 4]);
    // the points omega = 0 of both loops
    const a = G(PA, 0, y), b = G(PB, 0, y);
    dot(ctx, P.X(a[0]), P.Y(a[1]), 3.5, C.ink, null);
    cross(ctx, P.X(b[0]), P.Y(b[1]), 4, C.acc, 1.6);
    ctx.restore();
    frame(ctx, P);
    ticks(ctx, P, 1, 'x'); ticks(ctx, P, 1, 'y');
    text(ctx, 'Re G', P.px + P.pw, P.py + P.ph + 28, C.muted, 'right', 11);
    text(ctx, 'Im G', P.px - 6, P.py - 6, C.muted, 'right', 11);
    // legend
    const lx = P.px + 10, ly = P.py + P.ph - 30;
    poly(ctx, panel(0, 0, 1, 1, 0, 1, 1, 0), [lx, ly, lx + 22, ly], C.ink, 2);
    gsub(ctx, 'G', 'A', ': two peaks', lx + 28, ly + 4, C.ink);
    poly(ctx, panel(0, 0, 1, 1, 0, 1, 1, 0), [lx, ly + 17, lx + 22, ly + 17], C.acc, 2, [6, 4]);
    gsub(ctx, 'G', 'B', ': three peaks', lx + 28, ly + 21, C.acc);
    inset(ctx);
  }

  // zoom on the Matsubara values, with discs of radius sigma around G_A(i omega_n)
  function inset(ctx) {
    const P0 = Pg, side = Math.round(Math.min(P0.pw, P0.ph) * 0.42), m = 8;
    const ix = P0.px + P0.pw - side - m, iy = P0.py + P0.ph - side - m;
    let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    for (let n = 0; n < 4; n++) { const g = G(PA, 0, wn(n)); x0 = Math.min(x0, g[0]); x1 = Math.max(x1, g[0]); y0 = Math.min(y0, g[1]); y1 = Math.max(y1, g[1]); }
    const d = Math.max(x1 - x0, y1 - y0) * 1.3, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const P = panel(ix, iy, side, side, cx - d / 2, cx + d / 2, cy - d / 2, cy + d / 2);
    ctx.fillStyle = C.bg; ctx.fillRect(ix, iy, side, side);
    clip(ctx, P);
    poly(ctx, P, [P.x0, 0, P.x1, 0], rgba(C.muted, 0.6), 1);
    poly(ctx, P, [0, P.y0, 0, P.y1], rgba(C.muted, 0.6), 1);
    poly(ctx, P, IA, C.vv, 2);
    poly(ctx, P, IB, C.acc, 1.4, [5, 4]);
    const s = side / d;
    for (let n = 30; n >= 0; n--) {
      const a = G(PA, 0, wn(n)), b = G(PB, 0, wn(n));
      dot(ctx, P.X(a[0]), P.Y(a[1]), sigma * s, rgba(C.acc, 0.22), rgba(C.acc, 0.5), 0.8);
      dot(ctx, P.X(a[0]), P.Y(a[1]), n < 4 ? 3.8 : 2.6, C.vv, C.ink, 1);
      cross(ctx, P.X(b[0]), P.Y(b[1]), n < 4 ? 3.5 : 2.5, C.ink, 1.3);
    }
    ctx.restore();
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1; ctx.strokeRect(ix + 0.5, iy + 0.5, side - 1, side - 1);
    text(ctx, 'zoom: G(iωₙ)', ix + 6, iy + 14, C.body, 'left', 11);
    text(ctx, 'discs: σ', ix + 6, iy + side - 7, C.acc, 'left', 11);
  }

  function drawS() {
    const ctx = xs, P = Ps, D = Pd;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W2, H2);
    text(ctx, 'spectra blurred to height y', P.px, 15, C.ink, 'left', 13);
    const a0 = [], b0 = [], ay = [], by = [];
    for (const x of OM) {
      if (x < -3.1 || x > 3.1) continue;
      a0.push(x, -G(PA, x, 0)[1] / Math.PI); b0.push(x, -G(PB, x, 0)[1] / Math.PI);
      ay.push(x, -G(PA, x, y)[1] / Math.PI); by.push(x, -G(PB, x, y)[1] / Math.PI);
    }
    clip(ctx, P);
    poly(ctx, P, a0, rgba(C.muted, 0.45), 1); poly(ctx, P, b0, rgba(C.muted, 0.45), 1, [4, 3]);
    poly(ctx, P, ay, C.ink, 2); poly(ctx, P, by, C.acc, 2, [6, 4]);
    ctx.restore();
    frame(ctx, P);
    ticks(ctx, P, 1, 'x'); ticks(ctx, P, 0.5, 'y');
    text(ctx, 'ω', P.px + P.pw, P.py + P.ph + 26, C.muted, 'right', 11);
    text(ctx, '−Im G(ω + iy)/π', P.px + 6, P.py + 15, C.body, 'left', 11);
    text(ctx, 'faint: y = 0', P.px + P.pw - 6, P.py + 15, C.muted, 'right', 11);

    // difference against height
    { const X = gsub(ctx, '|G', 'A', ' \u2212 G', D.px, D.py - 10, C.ink, 13); gsub(ctx, '', 'B', '| against the height y', X, D.py - 10, C.ink, 13); }
    clip(ctx, D);
    const ls = Math.log10(sigma);
    ctx.fillStyle = rgba(C.acc, 0.10); ctx.fillRect(D.px, D.Y(ls), D.pw, D.py + D.ph - D.Y(ls));
    for (let k = -3; k <= 0; k++) poly(ctx, D, [0, k, YM, k], rgba(C.rule, 0.9), 1);
    poly(ctx, D, [0, ls, YM, ls], C.acc, 1.6, [6, 4]);
    const lg = arr => { const o = []; for (let i = 0; i < arr.length; i += 2) o.push(arr[i], Math.log10(Math.max(1e-6, arr[i + 1]))); return o; };
    poly(ctx, D, lg(DY), C.ink, 2);
    poly(ctx, D, lg(DI), C.vv, 2);
    poly(ctx, D, [y, D.y0, y, D.y1], rgba(C.ink, 0.5), 1, [3, 3]);
    let worst = 0, nw = 0;
    for (let n = 0; wn(n) <= YM; n++) {
      const v = diff(0, wn(n)); if (v > worst) { worst = v; nw = n; }
      dot(ctx, D.X(wn(n)), D.Y(Math.log10(v)), 4, C.vv, C.ink, 1);
    }
    for (let n = 0; wn(n) <= 40; n++) { const v = diff(0, wn(n)); if (v > worst) { worst = v; nw = n; } }
    let m = 0; for (const x of OM) m = Math.max(m, diff(x, y));
    dot(ctx, D.X(y), D.Y(Math.log10(m)), 6, rgba(C.ink, 0.2), null);
    dot(ctx, D.X(y), D.Y(Math.log10(m)), 3.5, C.ink, null);
    ctx.restore();
    frame(ctx, D);
    ticks(ctx, D, YM > 2 ? 0.5 : 0.25, 'x');
    ticks(ctx, D, 1, 'y', t => t === 1 ? '10' : t === 0 ? '1' : '10' + ['⁻¹', '⁻²', '⁻³', '⁻⁴'][-t - 1]);
    text(ctx, 'height y = Im z', D.px + D.pw, D.py + D.ph + 28, C.muted, 'right', 11);
    text(ctx, 'largest on the line', D.X(0.08), D.Y(0.55), C.ink, 'left', 11);
    text(ctx, 'at ω = 0, dots: iωₙ', D.X(YM) - 6, D.Y(-3.78), C.vv, 'right', 11);
    text(ctx, 'noise σ', D.px + D.pw - 6, D.Y(ls) - 5, C.acc, 'right', 11);
    return { worst, nw, m };
  }

  const out = document.createElement('p');
  out.className = 'ct-readout';
  box.append(out);
  function draw() {
    if (!Pg) return;
    drawG();
    const r = drawS();
    const verdict = r.worst < sigma
      ? `below the noise σ = ${sig(sigma)}: the data cannot tell two peaks from three.`
      : `above the noise σ = ${sig(sigma)}: the data can tell the two spectra apart.`;
    out.textContent = `Height y = ${y.toFixed(2)}: the loops differ by up to ${r.m.toFixed(r.m < 0.01 ? 4 : 3)}. ` +
      `Matsubara data at β = ${beta}: largest difference ${sig(r.worst)} (n = ${r.nw}), ${verdict}`;
  }

  // ---------------------------------------------------------------- controls
  const ySl = kit.slider(fig, { label: 'height y', min: 0, max: YM, step: 0.01, value: y.toFixed(2),
    onInput: v => { y = v; draw(); } });
  kit.slider(fig, { label: 'β', min: 2, max: 100, step: 1, value: 10, digits: 0, onInput: v => { beta = v; draw(); } });
  const sSl = kit.slider(fig, { label: 'noise σ', min: -4, max: -1, step: 0.01, value: Math.log10(sigma), onInput: v => {
    sigma = 10 ** v; sSl.parentNode.querySelector('output').textContent = sig(sigma); draw(); } });
  sSl.parentNode.querySelector('output').textContent = sig(sigma);
  kit.button(fig, 'y = ω₀', () => { setY(Math.PI / beta); });
  function setY(v) { y = Math.max(0, Math.min(YM, v)); ySl.value = y; ySl.parentNode.querySelector('output').textContent = y.toFixed(2); draw(); }

  // drag on the lower plot (or the spectra) to change the height
  let drag = false;
  const toY = e => { const r = cs.getBoundingClientRect(); setY(Pd.u(e.clientX - r.left)); };
  cs.addEventListener('pointerdown', e => {
    const r = cs.getBoundingClientRect(), Y = e.clientY - r.top;
    if (Y < Pd.py - 20) return;
    drag = true; cs.setPointerCapture(e.pointerId); toY(e); e.preventDefault();
  });
  cs.addEventListener('pointermove', e => { if (drag) { toY(e); e.preventDefault(); } });
  cs.addEventListener('pointerup', () => { drag = false; });
  cs.addEventListener('pointercancel', () => { drag = false; });

  colours();
  layout();
  draw();
  let lastW = box.clientWidth;
  new ResizeObserver(() => { if (box.clientWidth !== lastW) { lastW = box.clientWidth; layout(); draw(); } }).observe(box);
  document.addEventListener('themechange', () => { colours(); draw(); });
};
