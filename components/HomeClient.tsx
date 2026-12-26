'use client';

import { useState } from 'react';
import type { Project } from '@/data/projects';
import Header from './Header';
import Hero from './Hero';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';

export default function HomeClient({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <Header />
      <main className="relative mx-auto max-w-6xl px-6 pb-32 sm:px-10 lg:px-16">
        <Hero />

      <section id="work" className="pt-16">
        <div className="mb-10 flex items-end justify-between border-b border-white/10 pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-400">
              01 / Selected work
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-4xl">
              Things I&apos;ve built
            </h2>
          </div>
          <span className="hidden font-mono text-xs text-zinc-600 sm:block">
            {projects.length} project{projects.length === 1 ? '' : 's'}
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-16 text-center">
            <p className="text-sm text-zinc-500">
              No projects yet. Add your first one from{' '}
              <a href="/admin" className="text-indigo-300 underline underline-offset-4">
                /admin
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} onSelect={setSelected} />
            ))}
          </div>
        )}
      </section>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </main>
    </>
  );
}