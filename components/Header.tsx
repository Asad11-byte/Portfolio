'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site-config';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#" className="font-display text-sm font-semibold tracking-tight text-slate-950">
          {siteConfig.name}
          <span className="ml-2 font-mono text-[10px] font-normal text-sky-700">AI ENGINEER</span>
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="min-h-11 border border-slate-300 px-3 text-xs font-semibold text-slate-800 sm:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav className="hidden items-center gap-8 text-sm text-slate-600 sm:flex" aria-label="Primary navigation">
          <a className="transition-colors hover:text-slate-950" href="#work">Work</a>
          <a className="transition-colors hover:text-slate-950" href="#expertise">Expertise</a>
          <a className="transition-colors hover:text-slate-950" href={`mailto:${siteConfig.email}`}>Contact</a>
          <a href={siteConfig.resumeUrl} className="border border-slate-300 px-4 py-2 font-semibold text-slate-900 transition-colors hover:border-sky-700 hover:text-sky-700">
            Resume
          </a>
        </nav>
      </div>

      {menuOpen && (
        <nav id="mobile-navigation" className="border-t border-slate-200 bg-white px-6 py-5 sm:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-4 text-sm font-medium text-slate-700">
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
