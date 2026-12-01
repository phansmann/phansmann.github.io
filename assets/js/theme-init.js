// Runs in <head> before the page paints: apply the stored theme, light by default.
// The choice is kept in localStorage (browser only, never sent anywhere).
(function () {
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) {}
  document.documentElement.dataset.theme = t === 'dark' ? 'dark' : 'light';
})();
