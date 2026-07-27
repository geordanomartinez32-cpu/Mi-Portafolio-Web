import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Read theme class from HTML element directly to avoid SSR mismatches
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    setTheme(nextTheme);
    window.dispatchEvent(new CustomEvent('theme-change', { detail: { theme: nextTheme } }));
  };

  return (
    <button
      id="theme-toggle-btn"
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 p-3 rounded-none border-2 border-zinc-950 dark:border-zinc-50 bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 hover:bg-zinc-950 hover:text-zinc-50 dark:hover:bg-zinc-50 dark:hover:text-zinc-950 transition-all duration-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] dark:active:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] focus:outline-none cursor-pointer"
      aria-label="Alternar modo de color"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 stroke-[2.5]" />
      ) : (
        <Moon className="w-5 h-5 stroke-[2.5]" />
      )}
    </button>
  );
}
