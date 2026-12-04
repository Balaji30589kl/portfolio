// Tiny external store for the theme, so the toggle and the command palette
// stay in sync. The initial class is set by an inline script in index.html.
const listeners = new Set();

export const getTheme = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

export const setTheme = (theme) => {
  const root = document.documentElement;
  root.classList.remove(theme === 'dark' ? 'light' : 'dark');
  root.classList.add(theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0F0F0E' : '#F6F4EF');
  try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
  listeners.forEach((fn) => fn());
};

export const toggleTheme = () => setTheme(getTheme() === 'dark' ? 'light' : 'dark');

export const subscribeTheme = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
