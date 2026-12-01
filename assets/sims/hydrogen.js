// Stretching hydrogen: one bond length R, a molecule and a solid.
// Data from tools/hydrogen.py (window.SimData.hydrogen): H2 energies (exact and Hartree-Fock,
// cc-pVDZ) and DMFT spectral functions of a hydrogen lattice whose t(R) and U(R) come from H2.
window.Sims = window.Sims || {};
window.Sims.hydrogen = function (fig, kit) {
  const D = window.SimData && window.SimData.hydrogen;
  if (!D) return;
  const cv = fig.querySelector('canvas'), ctx = cv.getContext('2d');

  // decode the spectra (bytes scaled per row)
  const raw = atob(D.A), NR = D.Rl.length, NW = D.nw;
  const A = new Float32Array(NR * NW);
  for (let r = 0; r < NR; r++) for (let k = 0; k < NW; k++) A[r * NW + k] = raw.charCodeAt(r * NW + k) / 255 * D.amax[r];

  const Rmin = D.Rl[0], Rmax = D.Rl[NR - 1];
  let R = 1.4, phase = 0, auto = !kit.reduced, col = {};

  const lerp = (xs, ys, x) => {
    if (x <= xs[0]) return ys[0];
    for (let i = 1; i < xs.length; i++) if (x <= xs[i]) { const f = (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[i - 1] + f * (ys[i] - ys[i - 1]); }
    return ys[ys.length - 1];
  };
  const rowAt = x => { const f = Math.min(NR - 1.0001, Math.max(0, (x - Rmin) / (D.Rl[1] - Rmin))); return [Math.floor(f), f - Math.floor(f)]; };

  function colours() {
    col = { bg: kit.cssVar('--panel'), ink: kit.cssVar('--ink'), muted: kit.cssVar('--muted'), rule: kit.cssVar('--rule'),
            acc: kit.cssVar('--accent'), cloud: kit.cssVar('--spin'), hf: kit.cssVar('--charge') };
    // the cloud colour, fully transparent, so the gradient fades in its own hue (not into black)
    const h = col.cloud.replace('#', ''), n = parseInt(h.length === 3 ? h.replace(/./g, c => c + c) : h, 16);
    col.cloud0 = `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},0)`;
  }
  colours();
  document.addEventListener('themechange', () => { colours(); draw(); });

  function size() {
    const w = Math.round(cv.clientWidth * (devicePixelRatio || 1));
    if (w && cv.width !== w) { cv.width = w; cv.height = w; }
  }

  function atom(x, y, rc) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, rc);
    g.addColorStop(0, col.cloud); g.addColorStop(1, col.cloud0);
    ctx.globalAlpha = 0.6; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rc, 0, 2 * Math.PI); ctx.fill();
    ctx.globalAlpha = 1; ctx.fillStyle = col.ink; ctx.beginPath(); ctx.arc(x, y, rc * 0.09, 0, 2 * Math.PI); ctx.fill();
  }

  function axes(x0, y0, x1, y1, title) {
    ctx.strokeStyle = col.rule; ctx.lineWidth = 1; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    ctx.fillStyle = col.ink; ctx.textAlign = 'left'; ctx.fillText(title, x0, y0 - ctx.measureText('M').width * 0.9);
  }

  function draw() {
    size();
    const S = cv.width, u = S / 100;
    ctx.fillStyle = col.bg; ctx.fillRect(0, 0, S, S);
    ctx.font = `${3.1 * u}px system-ui, sans-serif`; ctx.textBaseline = 'middle';
    const sc = 7.5 * u, rc = 0.95 * sc;                      // pixels per angstrom, cloud radius

    // atoms: molecule left, lattice right
    ctx.fillStyle = col.muted; ctx.textAlign = 'center';
    ctx.fillText('H₂ molecule', 25 * u, 5 * u); ctx.fillText('hydrogen lattice', 75 * u, 5 * u);
    atom(25 * u - R * sc / 2, 19 * u, rc); atom(25 * u + R * sc / 2, 19 * u, rc);
    ctx.save(); ctx.beginPath(); ctx.rect(52 * u, 8 * u, 46 * u, 23 * u); ctx.clip();
    const n = Math.ceil(30 * u / (R * sc)) + 1;
    for (let i = -n; i <= n; i++) for (let j = -2; j <= 2; j++) atom(75 * u + i * R * sc, 19.5 * u + j * R * sc, rc);
    ctx.restore();
    ctx.strokeStyle = col.rule; ctx.beginPath(); ctx.moveTo(50 * u, 3 * u); ctx.lineTo(50 * u, 31 * u); ctx.stroke();

    // molecule: energy curves
    const px0 = 5 * u, px1 = 46 * u, py0 = 40 * u, py1 = 86 * u, eMin = -5, eMax = 6;
    const X = r => px0 + (r - D.R[0]) / (D.R[D.R.length - 1] - D.R[0]) * (px1 - px0);
    const Y = e => py1 - (e - eMin) / (eMax - eMin) * (py1 - py0);
    axes(px0, py0, px1, py1, 'Energy of H₂ (eV)');
    ctx.strokeStyle = col.rule; ctx.beginPath(); ctx.moveTo(px0, Y(0)); ctx.lineTo(px1, Y(0)); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(px0, py0, px1 - px0, py1 - py0); ctx.clip();
    [[D.E_exact, col.ink, []], [D.E_rhf, col.hf, [1.6 * u, 1 * u]]].forEach(([E, c, dash]) => {
      ctx.strokeStyle = c; ctx.lineWidth = 0.55 * u; ctx.setLineDash(dash); ctx.beginPath();
      D.R.forEach((r, i) => (i ? ctx.lineTo(X(r), Y(E[i])) : ctx.moveTo(X(r), Y(E[i])))); ctx.stroke();
    });
    ctx.setLineDash([]); ctx.restore();
    ctx.strokeStyle = col.acc; ctx.lineWidth = 0.3 * u; ctx.beginPath(); ctx.moveTo(X(R), py0); ctx.lineTo(X(R), py1); ctx.stroke();
    [[D.E_exact, col.ink], [D.E_rhf, col.hf]].forEach(([E, c]) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(X(R), Y(lerp(D.R, E, R)), 1.1 * u, 0, 2 * Math.PI); ctx.fill(); });
    // legend inside the panel, top left
    ctx.textAlign = 'left'; ctx.lineWidth = 0.55 * u;
    [[col.ink, [], 'exact'], [col.hf, [1.6 * u, 1 * u], 'Hartree-Fock']].forEach(([c, dash, txt], i) => {
      const ly = py0 + (3.5 + 4.2 * i) * u;
      ctx.strokeStyle = c; ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(px0 + 2 * u, ly); ctx.lineTo(px0 + 7 * u, ly); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = c; ctx.fillText(txt, px0 + 8.5 * u, ly);
    });
    ctx.fillStyle = col.muted; ctx.textAlign = 'right';
    [-4, 0, 4].forEach(e => ctx.fillText(String(e), px1 - 1 * u, Y(e) - 1.8 * u));
    ctx.textAlign = 'center';
    [1, 2].forEach(r => ctx.fillText(String(r), X(r), py1 + 2.4 * u));
    ctx.fillText('bond length R (Å)', (px0 + px1) / 2, py1 + 7 * u);

    // solid: spectral function
    const qx0 = 55 * u, qx1 = 96 * u, wMin = -20, wMax = 20, aMax = 0.2;
    const QX = w => qx0 + (w - wMin) / (wMax - wMin) * (qx1 - qx0);
    const QY = a => py1 - Math.min(a / aMax, 1.05) * (py1 - py0);
    axes(qx0, py0, qx1, py1, 'Spectrum of the lattice');
    const [r0, f] = rowAt(R);
    ctx.save(); ctx.beginPath(); ctx.rect(qx0, py0, qx1 - qx0, py1 - py0); ctx.clip();
    ctx.beginPath(); ctx.moveTo(QX(wMin), py1);
    for (let k = 0; k < NW; k++) {
      const w = D.w0 + k * D.dw; if (w < wMin || w > wMax) continue;
      const a = (1 - f) * A[r0 * NW + k] + f * A[(r0 + 1) * NW + k];
      ctx.lineTo(QX(w), QY(a));
    }
    ctx.lineTo(QX(wMax), py1); ctx.closePath();
    ctx.globalAlpha = 0.35; ctx.fillStyle = col.cloud; ctx.fill(); ctx.globalAlpha = 1;
    ctx.strokeStyle = col.cloud; ctx.lineWidth = 0.45 * u; ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = col.rule; ctx.beginPath(); ctx.moveTo(QX(0), py0); ctx.lineTo(QX(0), py1); ctx.stroke();
    const Z = lerp(D.Rl, D.Z, R), t = lerp(D.Rl, D.t, R), U = lerp(D.Rl, D.U, R);
    ctx.textAlign = 'left'; ctx.fillStyle = col.ink;
    ctx.fillText(Z > 0.01 ? `metal, Z = ${Z.toFixed(2)}` : 'Mott insulator', qx0 + 1.5 * u, py0 + 3.5 * u);
    ctx.fillStyle = col.muted; ctx.textAlign = 'center';
    [-10, 0, 10].forEach(w => ctx.fillText(String(w), QX(w), py1 + 2.4 * u));
    ctx.fillText('energy ω (eV)', (qx0 + qx1) / 2, py1 + 7 * u);

    out.textContent = `R = ${R.toFixed(2)} Å   t = ${t.toFixed(2)} eV   U = ${U.toFixed(1)} eV`;
    if (slider) { slider.value = R.toFixed(2); slider.nextElementSibling.textContent = R.toFixed(2); }
  }

  let slider = null;
  slider = kit.slider(fig, { label: 'R (Å)', min: Rmin, max: Rmax, step: 0.01, value: R, onInput: v => { R = v; auto = false; btn.textContent = 'Play'; draw(); } });
  const btn = kit.button(fig, auto ? 'Pause' : 'Play', () => { auto = !auto; btn.textContent = auto ? 'Pause' : 'Play'; if (auto) phase = Math.asin(Math.max(-1, Math.min(1, (R - (Rmin + Rmax) / 2) / ((Rmax - Rmin) / 2)))) + Math.PI / 2; });
  const out = kit.readout(fig);
  addEventListener('resize', draw);

  if (kit.reduced) { draw(); return; }
  kit.loop(fig, () => {
    if (auto) { phase += 0.0035; R = (Rmin + Rmax) / 2 + (Rmax - Rmin) / 2 * Math.sin(phase - Math.PI / 2); draw(); }
  });
  draw();
};
