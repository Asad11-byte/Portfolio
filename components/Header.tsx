'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/lib/site-config';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('dark', nextTheme === 'dark');
    localStorage.setItem('portfolio-theme', nextTheme);
    setTheme(nextTheme);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="font-display text-sm font-semibold tracking-tight text-slate-950 dark:text-white">
          {siteConfig.name}
          <span className="ml-2 font-mono text-[10px] font-normal text-sky-700">AI ENGINEER</span>
        </a>

        <div className="ml-auto mr-3 flex items-center sm:mr-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            className="flex h-10 min-w-10 cursor-pointer items-center justify-center border border-slate-300 text-sm text-slate-700 transition-colors hover:border-sky-600 dark:border-white/15 dark:text-slate-200"
          >
            {theme === 'dark' ? (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <circle cx="12" cy="12" r="3.5" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.5">
                <path d="M20 15.2A8.5 8.5 0 0 1 8.8 4a8.5 8.5 0 1 0 11.2 11.2Z" />
              </svg>
            )}
          </button>
        </div>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="min-h-11 border border-slate-300 px-3 text-xs font-semibold text-slate-800 dark:border-white/15 dark:text-slate-200 sm:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav className="hidden items-center gap-8 text-sm text-slate-600 sm:ml-8 sm:flex dark:text-slate-300" aria-label="Primary navigation">
          <a className="transition-colors hover:text-slate-950" href="#work">Work</a>
          <a className="transition-colors hover:text-slate-950" href="#expertise">Expertise</a>
          <a className="transition-colors hover:text-slate-950" href={`mailto:${siteConfig.email}`}>Contact</a>
          <a href={siteConfig.resumeUrl} className="border border-slate-300 px-4 py-2 font-semibold text-slate-900 transition-colors hover:border-sky-700 hover:text-sky-700 dark:border-white/20 dark:text-white">
            Resume
          </a>
        </nav>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="border-t border-slate-200 bg-white px-6 py-5 dark:border-white/10 dark:bg-slate-950 sm:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4 text-sm font-medium text-slate-700 dark:text-slate-300">
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#expertise" onClick={() => setMenuOpen(false)}>Expertise</a>
            <a href={`mailto:${siteConfig.email}`}>Contact</a>
            <a href={siteConfig.resumeUrl}>Resume</a>
          </div>
        </nav>
      )}
    </header>
  );
}
