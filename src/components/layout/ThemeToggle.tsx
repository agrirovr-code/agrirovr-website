import { Moon, Sun } from 'lucide-react';
import type { Theme } from '@/hooks/useTheme';

type ThemeToggleProps = {
  theme: Theme;
  toggle: () => void;
};

export function ThemeToggle({ theme, toggle }: ThemeToggleProps) {
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
