// The prime staircase psi(x) = sum_{p^k <= x} ln p and the explicit formula
//   psi(x) = x - sum_rho x^rho / rho - ln(2 pi) - (1/2) ln(1 - x^-2)
// truncated to the first N pairs of non-trivial zeros rho = 1/2 +- i gamma_n. Each pair contributes the wave
// 2 x^(1/2) / |rho| cos(gamma ln x - arg rho). Zeros: the first 100 gamma_n to 10 significant digits
// (from the slides' anim/zeta_zeros.npy, computed with mpmath.zetazero). Same formula as
// tools/figures/zeta/primes_explicit.py, which also checks it.
window.Sims = window.Sims || {};
window.Sims['prime-staircase'] = function (fig, kit) {
  const GAMMA = [
    14.13472514, 21.02203964, 25.01085758, 30.42487613, 32.93506159, 37.58617816, 40.91871901, 43.32707328, 48.00515088, 49.77383248,
    52.97032148, 56.4462477, 59.347044, 60.83177852, 65.11254405, 67.07981053, 69.54640171, 72.06715767, 75.7046907, 77.14484007,
    79.33737502, 82.91038085, 84.73549298, 87.42527461, 88.80911121, 92.49189927, 94.65134404, 95.87063423, 98.83119422, 101.317851,
    103.725538, 105.4466231, 107.1686112, 111.0295355, 111.8746592, 114.3202209, 116.2266803, 118.7907829, 121.370125, 122.9468293,
    124.2568186, 127.5166839, 129.5787042, 131.0876885, 133.4977372, 134.7565098, 138.1160421, 139.736209, 141.1237074, 143.1118458,
    146.0009825, 147.4227653, 150.0535204, 150.9252576, 153.0246938, 156.1129093, 157.5975918, 158.8499882, 161.1889641, 163.0307097,
    165.5370692, 167.18444, 169.0945154, 169.9119765, 173.4115365, 174.7541915, 176.4414343, 178.3774078, 179.916484, 182.2070785,
    184.8744678, 185.5987837, 187.2289226, 189.4161587, 192.0266564, 193.0797266, 195.2653967, 196.8764818, 198.0153097, 201.2647519,
    202.4935945, 204.1896718, 205.3946972, 207.9062589, 209.5765097, 211.6908626, 213.3479194, 214.5470448, 216.1695385, 219.0675963,
    220.7149188, 221.4307056, 224.0070003, 224.9833247, 227.4214443, 229.3374133, 231.2501887, 231.9872353, 233.6934042, 236.5242297,
  ];
  const AMP = GAMMA.map(g => 2 / Math.hypot(0.5, g));          // 2 / |rho|
  const ARG = GAMMA.map(g => Math.atan2(g, 0.5));              // arg rho
  const LN2PI = Math.log(2 * Math.PI);
  const X0 = 2;

  // explicit formula with n pairs of zeros
  function explicit(x, n) {
    const L = Math.log(x), r = Math.sqrt(x);
    let osc = 0;
    for (let k = 0; k < n; k++) osc += AMP[k] * Math.cos(GAMMA[k] * L - ARG[k]);
    return x - r * osc - LN2PI - 0.5 * Math.log(1 - 1 / (x * x));
  }
  // prime powers p^k <= xmax with their jump ln p
  function jumps(xmax) {
    const out = [];
    for (let n = 2; n <= xmax; n++) {
      let p = 0;
      for (let q = 2; q * q <= n; q++) if (n % q === 0) { p = q; break; }
      if (!p) { out.push([n, Math.log(n), true]); continue; }
      let m = n; while (m % p === 0) m /= p;
      if (m === 1) out.push([n, Math.log(p), false]);
    }
    return out;
  }

  // ---------------------------------------------------------------- DOM
  const box = fig.querySelector('.widget');
  const cv = document.createElement('canvas');
  cv.className = 'ps-plot';
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', 'The step function psi of x, which jumps by ln p at every prime power p to the k, and the explicit formula built from the chosen number of pairs of zeta zeros, drawn on top of it.');
  box.append(cv);
  const ctx = cv.getContext('2d');
  const note = document.createElement('p');
  note.className = 'ps-readout';
  box.append(note);

  let N = 10, xmax = 50, C = {};
  function colours() {
    const v = n => kit.cssVar('--' + n);
    C = { bg: v('panel'), ink: v('ink'), body: v('body'), muted: v('muted'), rule: v('rule'), acc: v('accent'),
          sans: v('sans') || 'system-ui, sans-serif' };
  }
  colours();

  // ---------------------------------------------------------------- drawing
  function draw() {
    const d = window.devicePixelRatio || 1;
    const W = cv.clientWidth, H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * d) || cv.height !== Math.round(H * d)) { cv.width = Math.round(W * d); cv.height = Math.round(H * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);

    const small = W < 460, fs = small ? 11 : 12.5;
    const ml = small ? 34 : 44, mr = 12, mt = 12, mb = small ? 38 : 42;
    const pw = W - ml - mr, ph = H - mt - mb;
    const ymax = Math.ceil(xmax * 1.08 / 5) * 5, ymin = -0.03 * ymax;
    const X = x => ml + (x - X0) / (xmax - X0) * pw;
    const Y = y => mt + (ymax - y) / (ymax - ymin) * ph;

    // grid and ticks
    ctx.font = `${fs}px ${C.sans}`; ctx.lineWidth = 1;
    const step = xmax <= 30 ? 5 : 10;
    ctx.strokeStyle = C.rule; ctx.fillStyle = C.muted;
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    for (let x = step; x <= xmax; x += step) {
      if (x < X0) continue;
      ctx.beginPath(); ctx.moveTo(X(x), mt); ctx.lineTo(X(x), mt + ph); ctx.stroke();
      ctx.fillText(String(x), X(x), mt + ph + 4);
    }
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let y = 0; y <= ymax; y += step) {
      ctx.beginPath(); ctx.moveTo(ml, Y(y)); ctx.lineTo(ml + pw, Y(y)); ctx.stroke();
      ctx.fillText(String(y), ml - 5, Y(y));
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
    ctx.fillText('x', ml + pw / 2, H - 2);
    ctx.strokeRect(ml, mt, pw, ph);

    const J = jumps(xmax);
    // primes marked below the axis
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.2;
    for (const [n, , prime] of J) if (prime) { ctx.beginPath(); ctx.moveTo(X(n), mt + ph); ctx.lineTo(X(n), mt + ph - 5); ctx.stroke(); }

    ctx.save(); ctx.beginPath(); ctx.rect(ml, mt, pw, ph); ctx.clip();
    // smooth part (no zeros), dashed
    ctx.strokeStyle = C.muted; ctx.lineWidth = 1.3; ctx.setLineDash([5, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) { const x = X0 * Math.pow(xmax / X0, i / 200), y = explicit(x, 0); i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)); }
    ctx.stroke(); ctx.setLineDash([]);
    // staircase
    ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8; ctx.beginPath();
    let psi = 0; ctx.moveTo(X(X0), Y(psi));
    for (const [n, h] of J) { ctx.lineTo(X(n), Y(psi)); psi += h; ctx.lineTo(X(n), Y(psi)); }
    ctx.lineTo(X(xmax), Y(psi)); ctx.stroke();
    // explicit formula, sampled uniformly in ln x fine enough for the fastest wave
    if (N > 0) {
      const span = Math.log(xmax / X0);
      const ns = Math.max(Math.ceil(pw * 2), Math.ceil(span * GAMMA[N - 1] / 0.12));
      ctx.strokeStyle = C.acc; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath();
      for (let i = 0; i <= ns; i++) {
        const x = X0 * Math.exp(span * i / ns), y = explicit(x, N);
        i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y));
      }
      ctx.stroke();
    }
    ctx.restore();

    // legend, top left inside the plot
    const items = [[C.ink, [], 'primes: ψ(x)'], [C.muted, [5, 4], 'no zeros'], [C.acc, [], `${N} pair${N === 1 ? '' : 's'} of zeros`]];
    if (!N) items.pop();
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `${fs}px ${C.sans}`;
    items.forEach(([c, dash, t], i) => {
      const ly = mt + 12 + i * (fs + 7), lx = ml + 10;
      ctx.fillStyle = C.bg; ctx.globalAlpha = 0.85; ctx.fillRect(lx - 4, ly - fs / 2 - 3, ctx.measureText(t).width + 36, fs + 6); ctx.globalAlpha = 1;
      ctx.strokeStyle = c; ctx.lineWidth = 1.8; ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx + 22, ly); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = C.body; ctx.fillText(t, lx + 28, ly);
    });

    // readout: the shortest wave resolves features of width about 2 pi x / gamma_N
    if (N > 0) {
      const g = GAMMA[N - 1], dx = 2 * Math.PI * xmax / g;
      note.textContent = `Fastest wave: γ${sub(N)} = ${g.toFixed(2)}, period in x near x = ${xmax}: 2πx/γ${sub(N)} ≈ ${dx.toFixed(dx < 10 ? 1 : 0)}. `
        + 'Steps closer together than about one period are smeared out.';
    } else {
      note.textContent = 'No zeros: only the smooth part x − ln 2π − ½ ln(1 − x⁻²), from the pole at s = 1 and the trivial zeros.';
    }
  }
  function sub(n) { return String(n).replace(/\d/g, c => '₀₁₂₃₄₅₆₇₈₉'[+c]); }

  // ---------------------------------------------------------------- controls
  let playing = false, timer = 0;
  const sN = kit.slider(fig, { label: 'pairs of zeros N', min: 0, max: 100, step: 1, value: N, digits: 0, onInput: v => { N = v; stop(); draw(); } });
  kit.slider(fig, { label: 'x up to', min: 20, max: 100, step: 10, value: xmax, digits: 0, onInput: v => { xmax = v; draw(); } });
  const btn = kit.button(fig, 'Add zeros one by one', () => (playing ? stop() : play()));
  function stop() { playing = false; clearInterval(timer); btn.textContent = 'Add zeros one by one'; }
  function play() {
    if (kit.reduced) { N = 100; sN.value = 100; sN.nextElementSibling.textContent = '100'; draw(); return; }
    playing = true; btn.textContent = 'Stop';
    if (N >= 100) N = 0;
    timer = setInterval(() => {
      N += N < 20 ? 1 : 2; if (N >= 100) { N = 100; stop(); }
      sN.value = N; sN.nextElementSibling.textContent = String(N); draw();
    }, N < 20 ? 160 : 90);
  }

  document.addEventListener('themechange', () => { colours(); draw(); });
  let lastW = 0;
  new ResizeObserver(() => { if (cv.clientWidth !== lastW) { lastW = cv.clientWidth; draw(); } }).observe(cv);
  draw();
};
