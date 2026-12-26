'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import type { Project } from '@/data/projects';
import TechBadge from './TechBadge';

const SIZE_CLASSES: Record<Project['size'], string> = {
  sm: 'lg:col-span-1 row-span-1',
  md: 'sm:col-span-2 lg:col-span-2 row-span-1',
  lg: 'sm:col-span-2 lg:col-span-2 row-span-2',
  wide: 'sm:col-span-2 lg:col-span-3 row-span-1',
  tall: 'lg:col-span-1 row-span-2',
};

export default function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (project: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  // Only load/play video once the card has actually entered the viewport —
  // prevents dozens of hidden <video> elements from competing for bandwidth.
  const inView = useInView(cardRef, { once: true, margin: '200px 0px' });

  const handleEnter = () => {
    setHovered(true);
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {
      /* autoplay can be blocked before the first user gesture — safe to ignore */
    });
  };

  const handleLeave = () => {
    setHovered(false);
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <motion.div
      ref={cardRef}
      layoutId={`card-${project.id}`}
      onClick={() => onSelect(project)}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.title} details`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className={`group relative cursor-pointer overflow-hidden border border-white/10 bg-zinc-900/40 transition-[border-color,transform] duration-300 hover:border-blue-400/60 ${SIZE_CLASSES[project.size]}`}
    >
      {/* Media layer */}
      <div className="absolute inset-0">
        {inView && (
          <motion.video
            layoutId={`video-${project.id}`}
            ref={videoRef}
            src={project.previewVideoUrl}
            poster={project.posterUrl}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        )}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 transition-opacity duration-300 ${
            hovered ? 'opacity-70' : 'opacity-90'
          }`}
        />
      </div>

      {/* Content layer */}
      <div className="relative flex h-full flex-col justify-end p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-300/80">
            {project.category}
          </span>
          <span className="text-[11px] font-mono text-zinc-500">{project.year}</span>
        </div>
        <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-zinc-400">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          {project.techStack.slice(0, 3).map((t) => (
            <TechBadge key={t} label={t} />
          ))}
        </div>
      </div>

      {/* Corner glow accent */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/20 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
    </motion.div>
  );
}
