'use client';

import { useState } from 'react';
import { siteConfig } from '@/lib/site-config';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-zinc-950/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:h-20 sm:px-10 lg:px-16">
        <a href="#" className="font-display text-sm font-bold tracking-tight text-white">
          {siteConfig.name}
          <span className="ml-1 text-blue-400">/</span>
        </a>

        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="cursor-pointer border border-white/15 px-3 py-2 text-xs font-medium text-zinc-200 sm:hidden"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="primary-navigation" className="hidden items-center gap-7 text-sm text-zinc-400 sm:flex">
          <a className="cursor-pointer transition-colors hover:text-white" href="#work">
            Work
          </a>
          <a className="cursor-pointer transition-colors hover:text-white" href={`mailto:${siteConfig.email}`}>
            Contact
          </a>
          <a
            href={siteConfig.resumeUrl}
            className="cursor-pointer border border-white/20 px-4 py-2 text-zinc-100 transition-colors hover:border-blue-400 hover:text-blue-300"
          >
            Resume
          </a>
        </nav>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-white/10 bg-zinc-950 px-6 py-5 sm:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-4 text-sm text-zinc-300">
            <a href="#work" onClick={() => setMenuOpen(false)}>
              Work
            </a>
            <a href={`mailto:${siteConfig.email}`}>Contact</a>
            <a href={siteConfig.resumeUrl}>Resume</a>
          </div>
        </nav>
      )}
    </header>
  );
}
