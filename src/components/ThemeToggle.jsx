import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { getTheme, subscribeTheme, toggleTheme } from '../lib/theme.js';

const ThemeToggle = () => {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => 'light');
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface/60 text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
    </button>
  );
};

export default ThemeToggle;
