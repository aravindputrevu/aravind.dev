// Set the theme before the page paints. The switch still works without storage.
(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    preference = localStorage.getItem('theme');
  } catch { /* Storage can be disabled. */ }

  function applyTheme() {
    const dark = preference ? preference === 'dark' : system.matches;
    document.documentElement.classList.toggle('dark', dark);
    document.getElementById('dark-mode-button')?.setAttribute('aria-pressed', String(dark));
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('dark-mode-button');
    if (!button) return;
    if (!preference) system.addEventListener('change', applyTheme);
    applyTheme();
    button.hidden = false;
    button.addEventListener('click', () => {
      system.removeEventListener('change', applyTheme);
      preference = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
      applyTheme();
      try {
        localStorage.setItem('theme', preference);
      } catch { /* Keep the page preference. */ }
    });
  });
})();
