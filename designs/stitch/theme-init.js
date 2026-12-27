/* Khmer Tech Hub — applies the saved (or system) theme before first paint.
   Loaded from the page <head>, before the stylesheet, so the page never
   flashes the wrong theme. */
(function () {
  try {
    var saved = localStorage.getItem('kth-theme');
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {
    /* Storage blocked: fall back to the system setting. */
    try {
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
      }
    } catch (e2) {}
  }
})();
