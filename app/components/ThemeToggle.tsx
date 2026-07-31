'use client';

import { useEffect, useState } from 'react';
import { HiMoon, HiSun } from 'react-icons/hi2';
import { useThemeStore } from '../stores/themeStore';

export default function ThemeToggle() {
  const { theme, toggle } = useThemeStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  if (!mounted) return <div className="h-9 w-9 md:w-16" />;

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={theme === 'dark'}
      className="relative flex items-center h-9 w-9 md:w-17 rounded-full border border-[var(--border-default)] bg-[var(--bg-secondary)] p-1 transition-colors duration-300 hover:border-accent"
    >
      <div
        className={`absolute top-1 bottom-1 w-7 rounded-full bg-[var(--accent)] shadow-sm transition-all duration-300 flex items-center justify-center text-white ${
          theme === 'dark' ? 'left-1' : 'left-1 md:left-9'
        }`}
      >
        {theme === 'dark' ? <HiMoon size={14} /> : <HiSun size={14} />}
      </div>
    </button>
  );
}