const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const themeLabel = themeToggle?.querySelector('.theme-label');
const themeColor = document.querySelector('meta[name="theme-color"]');
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');

function applyTheme(theme) {
  const isDark = theme === 'dark';
  root.dataset.theme = isDark ? 'dark' : 'light';

  if (themeToggle) {
    themeToggle.setAttribute('aria-label', isDark ? '切换到浅色主题' : '切换到深色主题');
  }
  if (themeLabel) {
    themeLabel.textContent = isDark ? '浅色' : '深色';
  }
  if (themeColor) {
    themeColor.content = isDark ? '#19241f' : '#f4f6f1';
  }
}

applyTheme(root.dataset.theme || 'light');

themeToggle?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try {
    localStorage.setItem('xf-theme', nextTheme);
  } catch (_) {
    // The visual toggle still works when storage is unavailable.
  }
});

function setNavOpen(open) {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  siteNav.dataset.open = String(open);
}

navToggle?.addEventListener('click', () => {
  setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

siteNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setNavOpen(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle?.getAttribute('aria-expanded') === 'true') {
    setNavOpen(false);
    navToggle.focus();
  }
});

document.addEventListener('click', (event) => {
  if (
    navToggle?.getAttribute('aria-expanded') === 'true' &&
    !siteNav?.contains(event.target) &&
    !navToggle.contains(event.target)
  ) {
    setNavOpen(false);
  }
});

const desktopQuery = window.matchMedia('(min-width: 781px)');
desktopQuery.addEventListener('change', (event) => {
  if (event.matches) setNavOpen(false);
});

const year = document.querySelector('#current-year');
if (year) year.textContent = String(new Date().getFullYear());
