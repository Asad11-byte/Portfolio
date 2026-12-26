'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { siteConfig } from '@/lib/site-config';

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const initials = siteConfig.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-28 sm:px-10 lg:px-16">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-fade" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-indigo-600/10 blur-[120px]" />
      <div className="bg-noise pointer-events-none absolute inset-0" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]"
      >
        {/* Text column */}
        <div>
          <motion.div variants={item} className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
            <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_0_4px_rgba(96,165,250,0.12)]" />
            Available for select projects
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-5 font-display text-4xl font-semibold leading-[1.1] text-white sm:text-5xl lg:text-[3.4rem]"
          >
            {siteConfig.role}
          </motion.h1>

          <motion.p variants={item} className="mt-3 font-display text-xl text-zinc-300 sm:text-2xl">
            {siteConfig.name} <span className="text-zinc-600">—</span> {siteConfig.location}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-zinc-400"
          >
            {siteConfig.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="inline-flex cursor-pointer items-center border border-white bg-white px-5 py-3 text-sm font-medium text-zinc-950 transition-colors hover:border-blue-400 hover:bg-blue-400"
            >
              View my work
            </a>
            <a
              href={siteConfig.resumeUrl}
              className="inline-flex cursor-pointer items-center border border-white/20 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-blue-400 hover:text-blue-300"
            >
              Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 flex gap-5 text-sm text-zinc-500">
            <a href={siteConfig.socials.github} className="hover:text-zinc-200">
              GitHub
            </a>
            <a href={siteConfig.socials.linkedin} className="hover:text-zinc-200">
              LinkedIn
            </a>
            <a href={siteConfig.socials.twitter} className="hover:text-zinc-200">
              X
            </a>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-zinc-200">
              Email
            </a>
          </motion.div>
        </div>

        {/* Portrait column */}
        <motion.div variants={item} className="relative mx-auto aspect-[4/5] w-full max-w-sm">
          <div className="absolute -inset-3 bg-gradient-to-br from-blue-500/20 via-transparent to-transparent blur-2xl" />
          <div className="relative h-full w-full overflow-hidden border border-white/15 bg-zinc-900">
            {siteConfig.avatarUrl ? (
              <Image
                src={siteConfig.avatarUrl}
                alt={siteConfig.name}
                fill
                sizes="(min-width: 1024px) 384px, 320px"
                className="object-cover"
                priority
              />
            ) : (
              // Placeholder until a real photo is set — a quiet monogram
              // rather than a generic person icon, so it still looks
              // intentional before the photo is dropped in.
              <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-zinc-900 to-zinc-950">
                <span className="font-display text-6xl font-semibold text-zinc-700">
                  {initials}
                </span>
                <p className="max-w-[70%] text-center text-xs text-zinc-600">
                  Photo pending — set <code className="text-zinc-500">avatarUrl</code> in{' '}
                  <code className="text-zinc-500">lib/site-config.ts</code>
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}