// Shared mockup UI: compact menu on phones, light/dark switch.
(function () {
  const btn = document.querySelector('.menu-btn'), nav = document.querySelector('nav');
  if (btn && nav) btn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  const sw = document.querySelector('.theme-btn');
  if (sw) {
    const root = document.documentElement;
    const sysDark = matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = sysDark ? 'dark' : 'light';
    const label = () => { sw.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; };
    label();
    sw.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      label();
    });
  }
})();
