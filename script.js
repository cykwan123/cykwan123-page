// Set current year in footer
document.addEventListener('DOMContentLoaded', function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const html = document.documentElement;
  const toggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');

  // Initialize theme from localStorage or prefers-color-scheme
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || (!stored && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
  }

  function updateIcon() {
    const isDark = html.classList.contains('dark');
    // swap to a sun/moon like icon by changing path (simple approach: rotate)
    themeIcon.style.transform = isDark ? 'rotate(40deg)' : 'rotate(0deg)';
  }

  updateIcon();

  if (toggle) {
    toggle.addEventListener('click', function () {
      html.classList.toggle('dark');
      const isDark = html.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateIcon();
    });
  }
});
