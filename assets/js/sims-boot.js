// Start every <figure class="sim" data-sim="name"> on the page.
// Each simulation file registers itself as window.Sims[name] = function (figure, kit) { ... }.
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const kit = {
    reduced,
    // Range slider with live value readout, appended to the figure's control bar.
    slider(fig, { label, min, max, step, value, digits = 2, onInput }) {
      const bar = fig.querySelector('.sim-controls');
      const wrap = document.createElement('label');
      const inp = Object.assign(document.createElement('input'), { type: 'range', min, max, step, value });
      const out = document.createElement('output');
      out.textContent = (+value).toFixed(digits);
      wrap.append(label + ' ', inp, ' ', out);
      bar.append(wrap);
      inp.addEventListener('input', () => { out.textContent = (+inp.value).toFixed(digits); onInput(+inp.value); });
      return inp;
    },
    button(fig, text, onClick) {
      const b = Object.assign(document.createElement('button'), { type: 'button', className: 'pill', textContent: text });
      b.addEventListener('click', onClick);
      fig.querySelector('.sim-controls').append(b);
      return b;
    },
    readout(fig) {
      const s = document.createElement('output');
      fig.querySelector('.sim-controls').append(s);
      return s;
    },
    cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); },
    // Animation loop that pauses when the figure is off-screen or the tab is hidden.
    loop(fig, step) {
      let visible = true;
      new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(fig);
      (function frame() { if (visible && !document.hidden) step(); requestAnimationFrame(frame); })();
    },
  };

  document.querySelectorAll('figure.sim[data-sim]').forEach(fig => {
    const start = window.Sims && window.Sims[fig.dataset.sim];
    if (start) start(fig, kit);
  });
})();
