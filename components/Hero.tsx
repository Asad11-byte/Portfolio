'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';

export default function Hero({ projectCount }: { projectCount: number }) {
  const capabilities = [
    'LLM applications',
    'Agentic workflows',
    'RAG systems',
  ];

  return (
    <section className="relative isolate flex min-h-[760px] items-center overflow-hidden border-b border-slate-200/70 pb-16 pt-28 dark:border-white/10 sm:min-h-[820px] lg:min-h-[780px] lg:pb-20 lg:pt-32">
      <div className="hero-grid absolute inset-0 -z-20" />
      <div className="absolute right-0 top-20 -z-10 h-72 w-72 rounded-full bg-sky-100 blur-3xl dark:bg-sky-900/20 lg:h-[520px] lg:w-[520px]" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="grid w-full items-center gap-14 lg:grid-cols-[1fr_390px]"
      >
        <div>
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-sky-600" />
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-600 dark:text-slate-400">
              AI Engineer · {siteConfig.location}
            </p>
          </div>

          <h1 className="max-w-4xl font-display text-[3.25rem] font-semibold leading-[0.96] tracking-[-0.045em] text-slate-950 dark:text-white sm:text-[4.5rem] lg:text-[5.6rem]">
            Building intelligent systems that{' '}
            <span className="text-sky-700">work in the real world.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            {siteConfig.tagline} I combine RAG, LangGraph, Python, and modern web engineering
            to turn AI concepts into reliable products.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center justify-center bg-sky-700 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
            >
              Explore selected work
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-12 items-center justify-center border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-500 dark:border-white/20 dark:bg-slate-950 dark:text-white"
            >
              Start a conversation
            </a>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
            <a className="transition-colors hover:text-sky-700 dark:hover:text-sky-300" href={siteConfig.socials.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="transition-colors hover:text-sky-700 dark:hover:text-sky-300" href={siteConfig.socials.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a className="transition-colors hover:text-sky-700 dark:hover:text-sky-300" href={`mailto:${siteConfig.email}`}>
              Email
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-5 dark:border-white/10">
            {capabilities.map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <span className="h-1.5 w-1.5 bg-sky-600" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12 }}
          className="relative mx-auto w-full max-w-[390px]"
        >
          <div className="absolute -left-5 top-10 h-20 w-20 border-l border-t border-sky-300" />
          <div className="relative aspect-[4/5] overflow-hidden border border-slate-300 bg-slate-100">
            {siteConfig.avatarUrl ? (
              <Image
                src={siteConfig.avatarUrl}
                alt={`${siteConfig.name}, AI Engineer`}
                fill
                sizes="390px"
                className="object-cover grayscale-[15%]"
                priority
              />
            ) : null}
          </div>
          <div className="absolute -bottom-5 -right-5 w-[230px] border border-slate-300 bg-white p-4 shadow-[0_16px_50px_rgba(15,23,42,0.12)] dark:border-white/15 dark:bg-slate-900">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
              Portfolio index
            </p>
            <div className="mt-2 flex items-end justify-between">
              <span className="text-3xl font-semibold text-slate-950 dark:text-white">{projectCount.toString().padStart(2, '0')}</span>
              <span className="text-xs text-slate-500">selected systems</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
