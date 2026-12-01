// 2D classical XY model, Metropolis + over-relaxation, periodic boundaries.
// Usage: startXY(canvas, {W, H, tInput, tLabel, quenchButton})
// Colour encodes the spin angle on a cyclic palette.
window.startXY = function (cv, o) {
  const W = o.W, H = o.H, ctx = cv.getContext('2d');
  cv.width = W; cv.height = H;
  const th = new Float32Array(W * H), img = ctx.createImageData(W, H);
  const pal = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const t = i / 256, c = x => 255 * (0.42 + 0.38 * Math.cos(2 * Math.PI * (t + x)));
    pal[3 * i] = c(0.0); pal[3 * i + 1] = c(0.33); pal[3 * i + 2] = c(0.67);
  }
  const quench = () => { for (let k = 0; k < W * H; k++) th[k] = 2 * Math.PI * Math.random(); };
  quench();
  let T = o.tInput ? +o.tInput.value : 0.6;
  if (o.tInput) o.tInput.addEventListener('input', () => {
    T = +o.tInput.value;
    if (o.tLabel) o.tLabel.textContent = T.toFixed(2);
  });
  if (o.quenchButton) o.quenchButton.addEventListener('click', quench);
  const idx = (i, j) => ((i + H) % H) * W + (j + W) % W;
  function sweep() {
    for (let n = 0; n < W * H; n++) {
      const i = (Math.random() * H) | 0, j = (Math.random() * W) | 0, k = i * W + j;
      const a = idx(i + 1, j), b = idx(i - 1, j), c = idx(i, j + 1), d = idx(i, j - 1);
      const hx = Math.cos(th[a]) + Math.cos(th[b]) + Math.cos(th[c]) + Math.cos(th[d]);
      const hy = Math.sin(th[a]) + Math.sin(th[b]) + Math.sin(th[c]) + Math.sin(th[d]);
      if (Math.random() < 0.5) {
        th[k] = 2 * Math.atan2(hy, hx) - th[k];          // over-relaxation (energy conserving)
      } else {
        const nt = th[k] + (Math.random() - 0.5) * 2.0;  // Metropolis
        const dE = (hx * Math.cos(th[k]) + hy * Math.sin(th[k])) - (hx * Math.cos(nt) + hy * Math.sin(nt));
        if (dE <= 0 || Math.random() < Math.exp(-dE / T)) th[k] = nt;
      }
    }
  }
  function draw() {
    const TP = 2 * Math.PI;
    for (let k = 0; k < W * H; k++) {
      let a = th[k] % TP; if (a < 0) a += TP;
      const p = 3 * Math.min(255, (a / TP * 256) | 0), q = 4 * k;
      img.data[q] = pal[p]; img.data[q + 1] = pal[p + 1]; img.data[q + 2] = pal[p + 2]; img.data[q + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  let visible = true;
  new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(cv);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let t = 0; t < 60; t++) sweep();
    draw();
    return;
  }
  (function loop() { if (visible && !document.hidden) { sweep(); draw(); } requestAnimationFrame(loop); })();
};
