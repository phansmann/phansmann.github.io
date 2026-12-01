// Compact menu on phones and the light/dark switch.
(function () {
  const root = document.documentElement;
  const menu = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  const sw = document.querySelector('.theme-btn');
  if (!sw) return;
  const label = () => { sw.textContent = root.dataset.theme === 'dark' ? 'Light' : 'Dark'; };
  label();
  sw.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    label();
    document.dispatchEvent(new Event('themechange'));
  });
})();
