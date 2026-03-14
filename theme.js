const themeToggleButton = document.getElementById('themeToggle');
const themeSwitcher = document.getElementById('theme-switcher');

function setTheme(theme) {
  document.documentElement.classList.remove('light-mode', 'dark-mode');
  document.documentElement.classList.add(`${theme}-mode`);
  localStorage.setItem('theme', theme);
  const nextMode = theme === 'dark' ? 'Light' : 'Dark';
  if (themeToggleButton) {
    themeToggleButton.innerText = theme === 'dark' ? '☀ Switch to Light' : '🌙 Switch to Dark';
    themeToggleButton.setAttribute('aria-label', `Switch to ${nextMode} mode`);
  }
  if (themeSwitcher) {
    themeSwitcher.textContent = theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme';
    themeSwitcher.setAttribute('aria-label', `Switch to ${nextMode} theme`);
  }
}

function toggleTheme() {
  const current = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(current === 'dark' ? 'light' : 'dark');
}

function initTheme() {
  const stored = localStorage.getItem('theme');
  const initial = stored || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  setTheme(initial);
  if (themeToggleButton) themeToggleButton.addEventListener('click', toggleTheme);
  if (themeSwitcher) themeSwitcher.addEventListener('click', toggleTheme);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTheme);
} else {
  initTheme();
}
