'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

// CSS picks the icon from data-theme, so the server and the browser render the same markup.
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Moon className="icon-moon" size={20} aria-hidden="true" />
      <Sun className="icon-sun" size={20} aria-hidden="true" />
    </button>
  );
}
