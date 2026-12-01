// Spin-charge separation in a 1D t-J chain: exact time evolution after removing one electron.
// Data from tools/spincharge.py (window.SimData.spincharge). Amber: hole density (holon).
// Blue: missing spin density (spinon), smoothed over neighbouring sites to hide the
// antiferromagnetic short-range pattern. Time runs downward.
window.Sims = window.Sims || {};
window.Sims.spincharge = function (fig, kit) {
  const D = window.SimData && window.SimData.spincharge;
  if (!D) return;
  const cv = fig.querySelector('canvas'), ctx = cv.getContext('2d');
  const L = D.L, NT = D.nt;
  let run = 1, t = 0, hold = 0, col = {};

  // Precompute smoothed spin deficit for every run.
  const spin = D.runs.map(r => r.sz.map(row => row.map((_, i) => {
    const a = row[Math.max(i - 1, 0)], b = row[i], c = row[Math.min(i + 1, L - 1)];
    return Math.max(0, -(a + 2 * b + c) / 4);
  })));

  function colours() {
    col = { bg: kit.cssVar('--panel'), ink: kit.cssVar('--ink'), muted: kit.cssVar('--muted'),
            rule: kit.cssVar('--rule'), q: kit.cssVar('--charge'), s: kit.cssVar('--spin') };
  }
  colours();
  document.addEventListener('themechange', () => { colours(); draw(); });

  function size() {
    const w = Math.round(cv.clientWidth * (devicePixelRatio || 1));
    if (w && cv.width !== w) { cv.width = w; cv.height = w; }
  }

  function cell(x, y, w, h, q, s) {
    if (q > 0.004) { ctx.globalAlpha = Math.min(1, Math.sqrt(q / 0.3)); ctx.fillStyle = col.q; ctx.fillRect(x, y, w, h); }
    if (s > 0.004) { ctx.globalAlpha = Math.min(1, s / 0.12) * 0.85; ctx.fillStyle = col.s; ctx.fillRect(x, y, w, h); }
    ctx.globalAlpha = 1;
  }

  function draw() {
    size();
    const S = cv.width, u = S / 100, R = D.runs[run], sp = spin[run], k = Math.min(NT - 1, Math.floor(t));
    ctx.fillStyle = col.bg; ctx.fillRect(0, 0, S, S);
    const x0 = 9 * u, x1 = 95 * u, dx = (x1 - x0) / L;
    ctx.font = `${3.2 * u}px system-ui, sans-serif`; ctx.textBaseline = 'middle';

    // legend
    ctx.fillStyle = col.q; ctx.fillRect(x0, 4 * u, 3 * u, 3 * u);
    ctx.fillStyle = col.ink; ctx.fillText('charge (holon)', x0 + 4.5 * u, 5.6 * u);
    ctx.fillStyle = col.s; ctx.fillRect(x0 + 34 * u, 4 * u, 3 * u, 3 * u);
    ctx.fillStyle = col.ink; ctx.fillText('spin (spinon)', x0 + 38.5 * u, 5.6 * u);

    // the chain now: one disc per site
    const yc = 15 * u, r = Math.min(dx * 0.36, 2.6 * u);
    for (let i = 0; i < L; i++) {
      const cx = x0 + (i + 0.5) * dx;
      ctx.beginPath(); ctx.arc(cx, yc, r, 0, 2 * Math.PI);
      ctx.fillStyle = col.bg; ctx.fill(); ctx.strokeStyle = col.rule; ctx.lineWidth = u * 0.35; ctx.stroke();
      ctx.save(); ctx.clip(); cell(cx - r, yc - r, 2 * r, 2 * r, R.hole[k][i], sp[k][i]); ctx.restore();
    }

    // space-time diagram
    const y0 = 23 * u, y1 = 95 * u, dy = (y1 - y0) / NT;
    ctx.strokeStyle = col.rule; ctx.lineWidth = u * 0.3; ctx.strokeRect(x0, y0, x1 - x0, y1 - y0);
    for (let n = 0; n <= k; n++)
      for (let i = 0; i < L; i++) cell(x0 + i * dx, y0 + n * dy, dx + 0.5, dy + 0.5, R.hole[n][i], sp[n][i]);
    ctx.strokeStyle = col.muted; ctx.beginPath(); ctx.moveTo(x0, y0 + (k + 1) * dy); ctx.lineTo(x1, y0 + (k + 1) * dy); ctx.stroke();

    ctx.save(); ctx.translate(4.5 * u, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = col.muted; ctx.textAlign = 'center'; ctx.fillText('time →', 0, 0); ctx.restore();
    ctx.fillStyle = col.muted; ctx.textAlign = 'center'; ctx.fillText('position along the chain', (x0 + x1) / 2, 98 * u); ctx.textAlign = 'left';
    out.textContent = `time ${(k * D.tmax / (NT - 1)).toFixed(1)} ħ/t`;
  }

  const btns = D.runs.map((r, i) => {
    const b = kit.button(fig, `J = ${r.J} t`, () => { run = i; t = 0; hold = 0; btns.forEach((x, j) => x.setAttribute('aria-pressed', j === i)); draw(); });
    b.setAttribute('aria-pressed', i === run);
    return b;
  });
  const out = kit.readout(fig);
  addEventListener('resize', draw);

  if (kit.reduced) { t = NT - 1; draw(); return; }
  kit.loop(fig, () => {
    if (t < NT - 1) t += 0.4; else if (++hold > 150) { t = 0; hold = 0; }
    draw();
  });
};
