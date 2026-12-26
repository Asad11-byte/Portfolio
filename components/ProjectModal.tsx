'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import type { Project } from '@/data/projects';
import TechBadge from './TechBadge';
import { useBodyScrollLock } from './SmoothScroll';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useBodyScrollLock(Boolean(project));
  const liveUrl = project?.liveUrl
    ? /^https?:\/\//i.test(project.liveUrl)
      ? project.liveUrl
      : `https://${project.liveUrl}`
    : undefined;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-0 sm:p-6 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Shared-element card -> modal */}
          <motion.div
            layoutId={`card-${project.id}`}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl overflow-hidden rounded-none border border-white/10 bg-zinc-950 shadow-glow-hover sm:rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby={`modal-title-${project.id}`}
          >
            <button
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/50 text-zinc-300 backdrop-blur-md transition hover:bg-black/70 hover:text-white"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M2 2L14 14M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <motion.video
              layoutId={`video-${project.id}`}
              ref={videoRef}
              src={project.detailVideoUrl || project.previewVideoUrl}
              poster={project.posterUrl}
              autoPlay
              loop
              muted
              playsInline
              controls
              className="aspect-video w-full bg-black object-cover"
            />

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="p-6 sm:p-8"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-mono uppercase tracking-widest text-indigo-300/80">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-zinc-500">{project.year}</span>
              </div>

              <h2
                id={`modal-title-${project.id}`}
                className="font-display text-2xl font-semibold text-white sm:text-3xl"
              >
                {project.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {project.longDescription}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <TechBadge key={t} label={t} />
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-400"
                  >
                    View live site
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:bg-white/10"
                  >
                    View source
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}