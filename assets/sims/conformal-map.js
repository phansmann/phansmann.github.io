// The Green's function as a conformal map (notes Secs. 3.5.4 and 3.5.5).
// G(z) = sum_k w_k / (z - eps_k + i gamma_k) for Im z >= 0: Lorentzian levels, w_1 + w_2 = 1 (sum rule).
// Left: upper half of the z-plane with its square grid, the poles eps_k - i gamma_k of the continued expression
// (draggable), the Matsubara frequencies i omega_n, and a probe point z = omega + iy (draggable) with the line at
// height y through it. Below, on the same omega axis: A(omega) and the blurred spectrum -Im G(omega + iy)/pi.
// Right: the G-plane with the image of the grid, of the real axis (G^R), of the imaginary axis with the
// Matsubara values G(i omega_n), and of the line at height y.
window.Sims = window.Sims || {};
window.Sims['conformal-map'] = function (fig, kit) {
  const box = fig.querySelector('.widget');
  const wrap = document.createElement('div');
  wrap.className = 'cm-wrap';
  const cz = document.createElement('canvas'), cg = document.createElement('canvas');
  cz.className = 'cm-z'; cg.className = 'cm-g';
  cz.setAttribute('role', 'img');
  cz.setAttribute('aria-label', 'Upper half of the complex frequency plane with a square grid, two draggable poles below the real axis, the Matsubara frequencies on the imaginary axis and a draggable probe point; below it the spectral function and its blurred version at the height of the probe.');
  cg.setAttribute('role', 'img');
  cg.setAttribute('aria-label', 'Image of the grid under the Green\'s function G(z), with the image of the real axis, of the imaginary axis with the Matsubara values, and of the line through the probe point.');
  wrap.append(cz, cg);
  box.append(wrap);
  const xz = cz.getContext('2d'), xg = cg.getContext('2d');

  // ---------------------------------------------------------------- model
  const DEF = () => ({ poles: [{ w: 0.6, e: -1.0, g: 0.15 }, { w: 0.4, e: 1.5, g: 0.15 }], beta: 10 });
  let st = DEF();
  let probe = { x: 0, y: Math.PI / st.beta };
  let zoomM = false, sweep = null;
  const XR = [-3, 3], YR = [-0.5, 2.6], YMAX = 2.5;
  const wn = n => (2 * n + 1) * Math.PI / st.beta;

  function G(x, y) {
    let re = 0, im = 0;
    for (const p of st.poles) {
      const dx = x - p.e, dy = y + p.g, d = p.w / (dx * dx + dy * dy);
      re += dx * d; im -= dy * d;
    }
    return [re, im];
  }

  // ---------------------------------------------------------------- colours and helpers
  let C = {};
  function colours() {
    const v = n => kit.cssVar('--' + n);
    C = { bg: v('panel'), ink: v('ink'), body: v('body'), muted: v('muted'), rule: v('rule'), acc: v('accent'),
          h: v('spin'), vv: v('charge'), sans: v('sans') || 'system-ui, sans-serif' };
  }
  function rgba(hex, a) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const n = parseInt(h, 16);
    return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
  }
  const fmt = (v, d = 2) => (v < 0 || Object.is(v, -0) ? '−' : '') + Math.abs(v).toFixed(d);
  function fmtC(re, im, d = 2) {
    const r = Math.abs(re) < 0.5 * 10 ** -d ? 0 : re, i = Math.abs(im) < 0.5 * 10 ** -d ? 0 : im;
    if (r === 0 && i === 0) return '0';
    if (i === 0) return fmt(r, d);
    const ip = Math.abs(i).toFixed(d) + 'i';
    if (r === 0) return (i < 0 ? '−' : '') + ip;
    return fmt(r, d) + (i < 0 ? ' − ' : ' + ') + ip;
  }
  const SUB = '₀₁₂₃₄₅₆₇₈₉';
  const sub = n => String(n).split('').map(c => SUB[+c]).join('');

  // panel transform: data range [x0,x1] x [y0,y1] onto the pixel rectangle (px, py, pw, ph)
  function panel(px, py, pw, ph, x0, x1, y0, y1) {
    const P = { px, py, pw, ph, x0, x1, y0, y1 };
    P.X = u => P.px + (u - P.x0) / (P.x1 - P.x0) * P.pw;
    P.Y = v => P.py + (P.y1 - v) / (P.y1 - P.y0) * P.ph;
    P.u = X => P.x0 + (X - P.px) / P.pw * (P.x1 - P.x0);
    P.v = Y => P.y1 - (Y - P.py) / P.ph * (P.y1 - P.y0);
    return P;
  }
  function clip(ctx, P) { ctx.save(); ctx.beginPath(); ctx.rect(P.px, P.py, P.pw, P.ph); ctx.clip(); }
  const lim = v => Math.max(-1e5, Math.min(1e5, v));
  function poly(ctx, P, pts, col, lw, dash) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) {
      const X = lim(P.X(pts[i])), Y = lim(P.Y(pts[i + 1]));
      if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y);
    }
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
  }
  function dot(ctx, X, Y, r, fill, stroke, lw = 1.2) {
    ctx.beginPath(); ctx.arc(X, Y, r, 0, 2 * Math.PI);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function cross(ctx, X, Y, r, col, lw) {
    ctx.beginPath(); ctx.moveTo(X - r, Y - r); ctx.lineTo(X + r, Y + r); ctx.moveTo(X - r, Y + r); ctx.lineTo(X + r, Y - r);
    ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
  }
  function text(ctx, s, X, Y, col, align = 'left', size = 12, base = 'alphabetic', bg = false) {
    ctx.font = `${size}px ${C.sans}`; ctx.textAlign = align; ctx.textBaseline = base;
    if (bg) {
      const w = ctx.measureText(s).width, x0 = align === 'right' ? X - w : align === 'center' ? X - w / 2 : X;
      ctx.fillStyle = rgba(C.bg, 0.85); ctx.fillRect(x0 - 3, Y - size, w + 6, size + 5);
    }
    ctx.fillStyle = col; ctx.fillText(s, X, Y);
  }
  function frame(ctx, P) { ctx.strokeStyle = C.rule; ctx.lineWidth = 1; ctx.strokeRect(P.px + 0.5, P.py + 0.5, P.pw - 1, P.ph - 1); }

  // ---------------------------------------------------------------- sampling of lines
  // omega values for a horizontal line at height y: uniform core, extra points near each pole, tails to infinity
  function omegas(y) {
    const a = [];
    for (let i = 0; i <= 480; i++) a.push(-6 + 12 * i / 480);
    for (const p of st.poles) {
      const w = p.g + y;
      for (let i = 0; i <= 120; i++) a.push(p.e + w * Math.tan(-1.5 + 3 * i / 120));
    }
    for (let i = 1; i <= 40; i++) { const t = 6 * Math.pow(400, i / 40); a.push(t, -t); }
    return a.filter(v => isFinite(v)).sort((p, q) => p - q);
  }
  function hline(y) {
    const om = omegas(y), out = [0, 0];
    for (const x of om) { const g = G(x, y); out.push(g[0], g[1]); }
    out.push(0, 0);
    return out;
  }
  const YS = [];
  for (let i = 0; i <= 150; i++) YS.push(3 * (i / 150) ** 2);
  for (let i = 1; i <= 40; i++) YS.push(3 * Math.pow(800, i / 40));
  function vline(x, y0 = 0) {
    const out = [];
    for (const y of YS) if (y >= y0) { const g = G(x, y); out.push(g[0], g[1]); }
    out.push(0, 0);
    return out;
  }
  function cellPts() {
    let d = 1e9;
    for (const p of st.poles) d = Math.min(d, Math.hypot(probe.x - p.e, probe.y + p.g));
    // small compared with the distance to the nearest pole, so that the cell stays nearly square
    const h = Math.min(0.2, 0.3 * d), x0 = probe.x - h / 2, y0 = Math.max(0, probe.y - h / 2), x1 = x0 + h, y1 = y0 + h, pts = [];
    const edge = (ax, ay, bx, by) => { for (let i = 0; i < 40; i++) { const t = i / 40; pts.push(ax + (bx - ax) * t, ay + (by - ay) * t); } };
    edge(x0, y0, x1, y0); edge(x1, y0, x1, y1); edge(x1, y1, x0, y1); edge(x0, y1, x0, y0);
    return pts;
  }

  // ---------------------------------------------------------------- layout
  let W1 = 0, H1 = 0, W2 = 0, H2 = 0, Pz, Ps, Pg, row = false;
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
    wrap.classList.toggle('cm-row', row);
    W1 = row ? Math.floor((W - 12) * 0.56) : W;
    W2 = row ? W - 12 - W1 : W;
    const L = 36, R = 10, T = 24, pw = W1 - L - R, s = pw / (XR[1] - XR[0]);
    const zh = s * (YR[1] - YR[0]), sh = Math.max(96, Math.round(0.30 * pw));
    Pz = panel(L, T, pw, zh, XR[0], XR[1], YR[0], YR[1]);
    Ps = panel(L, T + zh + 34, pw, sh, XR[0], XR[1], 0, 1);
    H1 = Math.round(T + zh + 34 + sh + 30);
    H2 = row ? H1 : Math.round(Math.min(W2 * 0.95, 460));
    size(cz, xz, W1, H1); size(cg, xg, W2, H2);
  }

  // view of the G-plane: equal aspect, fitted to the real-axis loop or to the Matsubara values
  let view = null;
  function targetView() {
    let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
    const add = (u, v) => { x0 = Math.min(x0, u); x1 = Math.max(x1, u); y0 = Math.min(y0, v); y1 = Math.max(y1, v); };
    if (zoomM) {
      for (let n = 0; n < 4; n++) { const g = G(0, wn(n)); add(g[0], g[1]); }
      const g = G(0, Math.max(0.02, wn(0) * 0.35)); add(g[0], g[1]);
      const d = Math.max(x1 - x0, y1 - y0);
      x0 -= 0.12 * d; x1 += 0.12 * d; y0 -= 0.12 * d; y1 += 0.12 * d;
    } else {
      const om = omegas(0);
      for (const x of om) { const g = G(x, 0); add(g[0], g[1]); }
      const d = Math.max(x1 - x0, y1 - y0);
      x0 -= 0.06 * d; x1 += 0.06 * d; y0 -= 0.05 * d; y1 = Math.max(y1, 0) + 0.12 * d;
    }
    return [x0, x1, y0, y1];
  }
  function gPanel() {
    const L = 40, R = 10, T = 24, B = 34, pw = W2 - L - R, ph = H2 - T - B;
    let [x0, x1, y0, y1] = view;
    const s = Math.min(pw / (x1 - x0), ph / (y1 - y0));
    const cx = (x0 + x1) / 2, ex = pw / s / 2, ey = ph / s / 2;
    // keep the top edge (forbidden half) in place, extend downwards
    return panel(L, T, pw, ph, cx - ex, cx + ex, y1 - 2 * ey, y1);
  }

  // ---------------------------------------------------------------- drawing
  function ticks(ctx, P, step, axis, lab) {
    ctx.font = `11px ${C.sans}`; ctx.fillStyle = C.muted;
    if (axis === 'x') {
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      for (let t = Math.ceil(P.x0 / step) * step; t <= P.x1 + 1e-9; t += step) ctx.fillText(lab(t), P.X(t), P.py + P.ph + 4);
    } else {
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (let t = Math.ceil(P.y0 / step) * step; t <= P.y1 + 1e-9; t += step) ctx.fillText(lab(t), P.px - 5, P.Y(t));
    }
  }
  function nice(span, n) {
    const raw = span / n, m = 10 ** Math.floor(Math.log10(raw)), f = raw / m;
    return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * m;
  }
  const lab = t => { const r = Math.abs(t) < 1e-9 ? 0 : t; return (r < 0 ? '−' : '') + +Math.abs(r).toFixed(3); };
  const nMax = () => { let n = 0; while (wn(n) <= YMAX) n++; return n; };

  function drawZ() {
    const ctx = xz, P = Pz, S = Ps;
    ctx.clearRect(0, 0, W1, H1);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W1, H1);
    text(ctx, 'z-plane', P.px, 15, C.ink, 'left', 13);
    text(ctx, 'drag the probe or a pole', P.px + P.pw, 15, C.muted, 'right', 11);
    clip(ctx, P);
    ctx.fillStyle = rgba(C.rule, 0.55); ctx.fillRect(P.px, P.Y(0), P.pw, P.Y(P.y0) - P.Y(0));
    for (let k = 1; k <= 10; k++) poly(ctx, P, [P.x0, k / 4, P.x1, k / 4], rgba(C.h, 0.45), 1);
    for (let k = -12; k <= 12; k++) if (k) poly(ctx, P, [k / 4, 0, k / 4, P.y1], rgba(C.vv, 0.35), 1);
    // probe cell
    const cp = cellPts();
    ctx.beginPath();
    for (let i = 0; i < cp.length; i += 2) ctx.lineTo(P.X(cp[i]), P.Y(cp[i + 1]));
    ctx.closePath(); ctx.fillStyle = rgba(C.acc, 0.35); ctx.fill();
    poly(ctx, P, [P.x0, 0, P.x1, 0], C.ink, 1.6);
    poly(ctx, P, [0, 0, 0, P.y1], C.vv, 2.6);
    poly(ctx, P, [P.x0, probe.y, P.x1, probe.y], C.acc, 2.4);
    // Matsubara frequencies
    for (let n = 0; wn(n) < P.y1; n++) {
      const Y = P.Y(wn(n));
      dot(ctx, P.X(0), Y, 4.2, C.vv, C.ink, 1);
      if (n < 3 && (n === 0 || wn(n) - wn(n - 1) > 0.22)) text(ctx, 'iω' + sub(n), P.X(0) + 8, Y + 4, C.body, 'left', 11);
    }
    // poles of the continued expression
    st.poles.forEach((p, k) => {
      const X = P.X(p.e), Y = P.Y(-p.g);
      dot(ctx, X, Y, 11, rgba(C.ink, 0.08), rgba(C.ink, 0.35), 1);
      cross(ctx, X, Y, 5, C.ink, 2);
      text(ctx, 'ε' + sub(k + 1) + ' − iγ' + sub(k + 1), X + 13, Y + 4, C.muted, 'left', 11);
    });
    // probe
    dot(ctx, P.X(probe.x), P.Y(probe.y), 9, rgba(C.acc, 0.18), null);
    dot(ctx, P.X(probe.x), P.Y(probe.y), 4.5, C.acc, C.bg, 1.5);
    ctx.restore();
    frame(ctx, P);
    ticks(ctx, P, 1, 'y', lab);
    text(ctx, 'Im z', P.px - 6, P.py - 6, C.muted, 'right', 11);

    // spectrum panel
    const om = omegas(0), A0 = [], Ay = [];
    let amax = 0;
    for (const x of om) {
      if (x < S.x0 - 0.1 || x > S.x1 + 0.1) continue;
      const a = -G(x, 0)[1] / Math.PI, b = -G(x, probe.y)[1] / Math.PI;
      A0.push(x, a); Ay.push(x, b); amax = Math.max(amax, a);
    }
    S.y1 = Math.max(0.5, amax * 1.12);
    clip(ctx, S);
    poly(ctx, S, [probe.x, 0, probe.x, S.y1], rgba(C.acc, 0.45), 1, [3, 3]);
    poly(ctx, S, A0, C.ink, 1.4);
    poly(ctx, S, Ay, C.acc, 2.4);
    dot(ctx, S.X(probe.x), S.Y(-G(probe.x, probe.y)[1] / Math.PI), 4.5, C.acc, C.bg, 1.5);
    ctx.restore();
    frame(ctx, S);
    // connector from the probe down to its spectrum point
    ctx.beginPath(); ctx.setLineDash([3, 3]); ctx.strokeStyle = rgba(C.acc, 0.45); ctx.lineWidth = 1;
    ctx.moveTo(P.X(probe.x), P.py + P.ph); ctx.lineTo(P.X(probe.x), S.py); ctx.stroke(); ctx.setLineDash([]);
    ticks(ctx, P, 1, 'x', lab);
    ticks(ctx, S, 1, 'x', lab);
    ticks(ctx, S, nice(S.y1, 3), 'y', lab);
    text(ctx, 'Re z = ω', P.px + P.pw, P.py + P.ph + 26, C.muted, 'right', 11);
    text(ctx, 'ω', S.px + S.pw, S.py + S.ph + 26, C.muted, 'right', 11);
    text(ctx, 'A(ω)', S.px + 6, S.py + 15, C.ink, 'left', 12, 'alphabetic', true);
    text(ctx, '−Im G(ω + iy)/π,  y = ' + probe.y.toFixed(2), S.px + 6, S.py + 31, C.acc, 'left', 12, 'alphabetic', true);
  }

  function drawG() {
    const ctx = xg;
    ctx.clearRect(0, 0, W2, H2);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W2, H2);
    const P = gPanel();
    text(ctx, zoomM ? 'G-plane, zoom on the Matsubara values' : 'G-plane: image of the grid', P.px, 15, C.ink, 'left', 13);
    clip(ctx, P);
    ctx.fillStyle = rgba(C.acc, 0.10); ctx.fillRect(P.px, P.py, P.pw, P.Y(0) - P.py);
    poly(ctx, P, [P.x0, 0, P.x1, 0], rgba(C.muted, 0.6), 1);
    poly(ctx, P, [0, P.y0, 0, P.y1], rgba(C.muted, 0.6), 1);
    if (P.Y(0) - P.py > 16) text(ctx, 'forbidden: Im G > 0', P.px + P.pw - 6, P.py + 14, C.acc, 'right', 11);
    for (let k = 1; k <= 10; k++) poly(ctx, P, hline(k / 4), rgba(C.h, 0.5), 1);
    for (let k = -12; k <= 12; k++) if (k) poly(ctx, P, vline(k / 4), rgba(C.vv, 0.5), 1);
    // probe cell image
    const cp = cellPts();
    ctx.beginPath();
    for (let i = 0; i < cp.length; i += 2) { const g = G(cp[i], cp[i + 1]); ctx.lineTo(lim(P.X(g[0])), lim(P.Y(g[1]))); }
    ctx.closePath(); ctx.fillStyle = rgba(C.acc, 0.35); ctx.fill();
    poly(ctx, P, hline(0), C.ink, 1.6);
    poly(ctx, P, vline(0, 1e-6), C.vv, 2.6);
    poly(ctx, P, hline(probe.y), C.acc, 2.4);
    for (let n = 40; n >= 0; n--) {
      const g = G(0, wn(n));
      dot(ctx, P.X(g[0]), P.Y(g[1]), n < 4 ? 4.2 : 3, C.vv, C.ink, 1);
      if (zoomM && n < 4) text(ctx, 'G(iω' + sub(n) + ')', P.X(g[0]) + 8, P.Y(g[1]) + 4, C.body, 'left', 11);
    }
    const g0 = G(probe.x, probe.y);
    dot(ctx, P.X(g0[0]), P.Y(g0[1]), 9, rgba(C.acc, 0.18), null);
    dot(ctx, P.X(g0[0]), P.Y(g0[1]), 4.5, C.acc, C.bg, 1.5);
    ctx.restore();
    frame(ctx, P);
    const step = nice(Math.min(P.x1 - P.x0, P.y1 - P.y0), 4);
    ticks(ctx, P, step, 'x', lab);
    ticks(ctx, P, step, 'y', lab);
    text(ctx, 'Re G', P.px + P.pw, P.py + P.ph + 28, C.muted, 'right', 11);
    text(ctx, 'Im G', P.px - 6, P.py - 6, C.muted, 'right', 11);
  }

  // ---------------------------------------------------------------- readout
  const out = document.createElement('p');
  out.className = 'cm-readout';
  box.append(out);
  function readout() {
    const g = G(probe.x, probe.y);
    let n = -1;
    for (let k = 0; k < 40; k++) if (probe.x === 0 && Math.abs(probe.y - wn(k)) < 1e-9) n = k;
    const zs = n >= 0 ? `z = iω${sub(n)} = ${fmtC(0, probe.y)}` : `z = ${fmtC(probe.x, probe.y)}`;
    const what = n >= 0 ? `Matsubara value G(iω${sub(n)}) = ${fmtC(g[0], g[1], 3)}`
      : probe.y === 0 ? `Gᴿ(ω) = ${fmtC(g[0], g[1])}, A(ω) = ${(-g[1] / Math.PI).toFixed(3)}`
      : `G(z) = ${fmtC(g[0], g[1])}`;
    const blur = probe.y === 0 ? 'On the real axis: the spectrum itself.'
      : `Line at height y = ${probe.y.toFixed(2)}: A(ω) blurred by a Lorentzian of half width ${probe.y.toFixed(2)}.`;
    out.textContent = `${zs}, ${what}. ${blur} Matsubara spacing 2π/β = ${(2 * Math.PI / st.beta).toFixed(2)}.`;
  }

  // smooth change of the G-plane view
  let viewT = null;
  function draw(animateView) {
    if (!Pz) return;
    viewT = targetView();
    if (!view || !animateView || kit.reduced) view = viewT.slice();
    drawZ(); drawG(); readout();
  }
  let looping = false;
  function startLoop() {
    if (looping || kit.reduced) return;
    looping = true;
    let last = performance.now();
    kit.loop(fig, () => {
      const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (sweep) {
        sweep.t += dt;
        const f = Math.min(1, sweep.t / sweep.T);
        probe.y = sweep.y0 * (1 - f) * (1 - f);
        if (f >= 1) { probe.y = 0; sweep = null; sweepBtn.textContent = 'Lower the line'; }
        onN = -1;
        drawZ(); drawG(); readout();
      }
      if (view && viewT && view.some((v, i) => v !== viewT[i])) {
        const tol = 1e-3 * (viewT[1] - viewT[0]);
        let d = 0;
        for (let i = 0; i < 4; i++) { const s = viewT[i] - view[i]; view[i] += 0.2 * s; d = Math.max(d, Math.abs(s)); }
        if (d < tol) view = viewT.slice();
        drawG();
      }
    });
  }

  // ---------------------------------------------------------------- controls
  const wSl = kit.slider(fig, { label: 'w₁ (w₂ = 1 − w₁)', min: 0.05, max: 0.95, step: 0.01, value: 0.6,
    onInput: v => { st.poles[0].w = v; st.poles[1].w = 1 - v; draw(true); startLoop(); } });
  const bSl = kit.slider(fig, { label: 'β', min: 2, max: 50, step: 1, value: 10, digits: 0,
    onInput: v => { st.beta = v; snapProbe(); draw(true); startLoop(); } });
  const sweepBtn = kit.button(fig, 'Lower the line', () => {
    if (sweep) { sweep = null; sweepBtn.textContent = 'Lower the line'; return; }
    if (kit.reduced) { probe.y = 0; draw(); return; }
    const y0 = probe.y > 0.05 ? probe.y : YMAX;
    sweep = { t: 0, T: 2.2 + 2.2 * y0, y0 };
    sweepBtn.textContent = 'Stop';
    startLoop();
  });
  const zoomBtn = kit.button(fig, 'Zoom on Matsubara values', () => {
    zoomM = !zoomM; zoomBtn.setAttribute('aria-pressed', zoomM); draw(true); startLoop();
  });
  zoomBtn.setAttribute('aria-pressed', 'false');
  kit.button(fig, 'Reset', () => {
    st = DEF(); probe = { x: 0, y: Math.PI / st.beta }; onN = 0; sweep = null; zoomM = false; zoomBtn.setAttribute('aria-pressed', 'false'); sweepBtn.textContent = 'Lower the line';
    wSl.value = 0.6; wSl.dispatchEvent(new Event('input'));
    bSl.value = 10; bSl.dispatchEvent(new Event('input'));
  });

  // a probe that sat on a Matsubara point stays on the n-th one when beta changes
  let onN = 0;
  function snapProbe() { if (onN >= 0) { probe.x = 0; probe.y = Math.min(YMAX, wn(onN)); if (wn(onN) > YMAX) onN = -1; } }

  // ---------------------------------------------------------------- pointer interaction on the z-plane
  let drag = null;
  function local(e) { const r = cz.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  function setProbe(X, Y, xOnly) {
    let x = Math.max(XR[0], Math.min(XR[1], Pz.u(X)));
    let y = xOnly ? probe.y : Math.max(0, Math.min(YMAX, Pz.v(Y)));
    onN = -1;
    if (!xOnly) {
      for (let n = 0; wn(n) <= YMAX; n++) {
        if (Math.hypot(Pz.X(0) - X, Pz.Y(wn(n)) - Y) < 11) { x = 0; y = wn(n); onN = n; }
      }
      if (Pz.Y(0) - Y < 6 && Pz.Y(0) - Y > -40) y = 0;
    }
    probe.x = Math.abs(x) < 1e-12 ? 0 : x; probe.y = y;
  }
  cz.addEventListener('pointerdown', e => {
    if (!Pz) return;
    const [X, Y] = local(e);
    sweep = null; sweepBtn.textContent = 'Lower the line';
    let best = null, bd = 24;
    st.poles.forEach((p, k) => { const d = Math.hypot(Pz.X(p.e) - X, Pz.Y(-p.g) - Y); if (d < bd) { bd = d; best = { pole: k }; } });
    const dp = Math.hypot(Pz.X(probe.x) - X, Pz.Y(probe.y) - Y);
    if (dp < Math.min(bd, 26)) best = { probe: true, dx: Pz.X(probe.x) - X, dy: Pz.Y(probe.y) - Y };
    if (!best) {
      if (Y >= Ps.py - 20) best = { probe: true, xOnly: true, dx: 0, dy: 0 };
      else if (Y <= Pz.Y(0) + 6) best = { probe: true, dx: 0, dy: 0 };
      else return;
    }
    drag = best;
    cz.setPointerCapture(e.pointerId);
    move(e);
    e.preventDefault();
  });
  function move(e) {
    if (!drag) return;
    const [X, Y] = local(e);
    if (drag.probe) setProbe(X + drag.dx, Y + drag.dy, drag.xOnly);
    else {
      const p = st.poles[drag.pole];
      p.e = Math.max(-2.8, Math.min(2.8, Pz.u(X)));
      p.g = Math.max(0.03, Math.min(0.45, -Pz.v(Y)));
    }
    draw(!drag.probe); if (!drag.probe) startLoop();
  }
  cz.addEventListener('pointermove', e => { if (drag) { move(e); e.preventDefault(); } else hover(e); });
  const end = () => { drag = null; };
  cz.addEventListener('pointerup', end);
  cz.addEventListener('pointercancel', end);
  function hover(e) {
    if (!Pz) return;
    const [X, Y] = local(e);
    const near = st.poles.some(p => Math.hypot(Pz.X(p.e) - X, Pz.Y(-p.g) - Y) < 24) || Math.hypot(Pz.X(probe.x) - X, Pz.Y(probe.y) - Y) < 26;
    cz.classList.toggle('cm-grab', near);
  }

  // keyboard: arrow keys move the probe
  cz.tabIndex = 0;
  cz.addEventListener('keydown', e => {
    const d = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[e.key];
    if (!d) return;
    probe.x = Math.max(XR[0], Math.min(XR[1], +(probe.x + d[0]).toFixed(4)));
    probe.y = Math.max(0, Math.min(YMAX, +(probe.y + d[1]).toFixed(4)));
    onN = -1; draw(); e.preventDefault();
  });

  // ---------------------------------------------------------------- start
  colours();
  layout();
  draw();
  let lastW = box.clientWidth;
  new ResizeObserver(() => { if (box.clientWidth !== lastW) { lastW = box.clientWidth; layout(); draw(); } }).observe(box);
  document.addEventListener('themechange', () => { colours(); draw(); });
};
