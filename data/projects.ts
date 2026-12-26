/**
 * Core data model for portfolio projects.
 *
 * Videos are expected to live in a public Supabase Storage bucket and be
 * referenced here by their public CDN URL, e.g.
 * https://<project-ref>.supabase.co/storage/v1/object/public/project-videos/foo.mp4
 */
export interface Project {
  id: string;
  title: string;
  /** One-line summary shown on the bento card */
  description: string;
  /** Longer copy shown in the expanded modal */
  longDescription: string;
  category: string;
  /** Lightweight preview clip used for the hover-to-play card video */
  previewVideoUrl: string;
  /** Optional higher quality clip used inside the full-screen modal */
  detailVideoUrl?: string;
  /** Static poster/thumbnail shown before the video plays and as its poster attribute */
  posterUrl: string;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Controls how the card spans the bento grid */
  size: 'sm' | 'md' | 'lg' | 'wide' | 'tall';
  featured: boolean;
  year: string;
  order: number;
}

/**
 * Seed / fallback data. Once the app is running, the source of truth becomes
 * data/projects.json (edited via the /admin panel and the /api/projects
 * routes). No dummy projects — add your own through /admin, which uploads
 * directly to your Supabase `project-videos` / `project-images` buckets.
 */
export const mockProjects: Project[] = [];