// Set the theme before the page paints. The switch still works without storage.
(() => {
  let dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  try {
    const preference = localStorage.getItem('theme');
    if (preference) dark = preference === 'dark';
  } catch { /* Storage can be disabled. */ }

  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('dark-mode-button');
    if (!button) return;
    button.hidden = false;
    button.setAttribute('aria-pressed', String(dark));
    button.addEventListener('click', () => {
      dark = root.classList.toggle('dark');
      button.setAttribute('aria-pressed', String(dark));
      try {
        localStorage.setItem('theme', dark ? 'dark' : 'light');
      } catch { /* Keep the session theme. */ }
    });
  });
})();
