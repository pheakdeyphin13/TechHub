/* Khmer Tech Hub — theme toggle behaviour.
   theme-init.js (in the page <head>) applies the theme before first paint;
   this file only handles the navbar button. */
(function () {
  var root = document.documentElement;
  var KEY = 'kth-theme';

  function isDark() {
    return root.classList.contains('dark');
  }

  function setTheme(mode) {
    root.classList.toggle('dark', mode === 'dark');
    try {
      localStorage.setItem(KEY, mode);
    } catch (e) {
      /* Storage blocked: the choice lasts for this page view only. */
    }
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
      btn.setAttribute('aria-pressed', isDark() ? 'true' : 'false');
    }
  }

  var btn = document.getElementById('theme-toggle');
  if (btn) {
    // Reflect whatever theme-init.js applied.
    setTheme(isDark() ? 'dark' : 'light');
    btn.addEventListener('click', function () {
      setTheme(isDark() ? 'light' : 'dark');
    });
  }
})();
