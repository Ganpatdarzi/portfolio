import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ darkMode, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`focus-ring inline-flex h-10 w-10 items-center justify-center rounded-sm glass-subtle hover-glow text-ink ${className}`}
      aria-label="Toggle dark mode"
      title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {darkMode ? <Sun className="h-5 w-5 text-primary" /> : <Moon className="h-5 w-5 text-primary" />}
    </button>
  );
}
