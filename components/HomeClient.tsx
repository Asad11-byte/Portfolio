'use client';

import { useState } from 'react';
import type { Project } from '@/data/projects';
import Header from './Header';
import Hero from './Hero';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import { siteConfig } from '@/lib/site-config';

export default function HomeClient({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const expertise = [
    {
      number: '01',
      title: 'LLM Applications',
      text: 'Production interfaces for reasoning, tool use, structured output, and human-in-the-loop workflows.',
    },
    {
      number: '02',
      title: 'Agentic Systems',
      text: 'Stateful agents and orchestration patterns designed for dependable multi-step execution.',
    },
    {
      number: '03',
      title: 'Retrieval & Context',
      text: 'RAG pipelines, embeddings, vector search, and grounded responses over private knowledge.',
    },
  ];

  return (
    <>
      <Header />
      <main className="bg-white text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Hero projectCount={projects.length} />

          <section id="expertise" className="py-20 sm:py-28">
            <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-700">Expertise / 01</p>
                <h2 className="mt-4 max-w-sm font-display text-4xl font-semibold tracking-tight text-slate-950 dark:text-white">From model capability to useful software.</h2>
              </div>
              <div className="grid border-t border-slate-200 dark:border-white/10 md:grid-cols-3">
                {expertise.map((item) => (
                  <article key={item.number} className="border-b border-slate-200 py-6 dark:border-white/10 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                    <span className="font-mono text-xs text-sky-700">{item.number}</span>
                    <h3 className="mt-8 font-display text-xl font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="work" className="border-t border-slate-200 py-20 dark:border-white/10 sm:py-28">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-700">Selected work / 02</p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
                  Applied AI systems
                </h2>
              </div>
              <span className="hidden font-mono text-xs text-slate-500 sm:block">
                {projects.length.toString().padStart(2, '0')} projects
              </span>
            </div>

            {projects.length === 0 ? (
              <div className="border border-dashed border-slate-300 p-16 text-center">
                <p className="text-sm text-slate-500">
                  No projects yet. Add your first project from{' '}
                  <a href="/admin" className="font-semibold text-sky-700 underline underline-offset-4">/admin</a>.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} onSelect={setSelected} />
                ))}
              </div>
            )}
          </section>

          <section className="mb-20 flex flex-col items-start justify-between gap-8 bg-slate-950 px-6 py-12 dark:bg-sky-950/40 sm:flex-row sm:items-end sm:px-10 sm:py-16">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-400">Contact / 03</p>
              <h2 className="mt-4 max-w-xl font-display text-3xl font-semibold text-white sm:text-5xl">Have an AI system to build or improve?</h2>
            </div>
            <a href={`mailto:${siteConfig.email}`} className="min-h-12 border border-sky-400 px-5 py-3 text-sm font-semibold text-sky-300 transition-colors hover:bg-sky-400 hover:text-slate-950">
              Start a conversation
            </a>
          </section>
        </div>

        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      </main>
    </>
  );
}