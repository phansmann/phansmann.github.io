// Lattice aspect follows the screen: wide on desktop, tall on phones.
(function () {
  const cv = document.getElementById('xy');
  const r = cv.clientHeight / Math.max(cv.clientWidth, 1);
  const W = r > 1 ? 72 : 128, H = Math.max(48, Math.round(W * r));
  startXY(cv, {
    W, H,
    tInput: document.getElementById('T'),
    tLabel: document.getElementById('Tv'),
    quenchButton: document.getElementById('quench'),
  });
})();
