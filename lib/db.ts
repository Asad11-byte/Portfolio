import 'server-only';
import fs from 'node:fs/promises';
import path from 'node:path';
import type { Project } from '@/data/projects';
import { mockProjects } from '@/data/projects';

/**
 * A tiny file-backed datastore for local development.
 *
 * IMPORTANT — read this before deploying:
 * Vercel's serverless functions run on a read-only filesystem (aside from
 * /tmp, which is wiped between invocations). That means this JSON-file
 * approach works great for `next dev` / a self-hosted Node server, but any
 * edits made through /admin on Vercel will NOT persist across deploys or
 * even across separate function invocations.
 *
 * To make editing work in production, swap this file's implementation for
 * a real table (Supabase Postgres is the natural choice since you're
 * already using Supabase Storage) while keeping the same exported function
 * signatures — nothing else in the app needs to change.
 */

const DATA_FILE = path.join(process.cwd(), 'data', 'projects.json');

async function ensureSeeded(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Project[];
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    // File exists but is empty — seed it.
    await fs.writeFile(DATA_FILE, JSON.stringify(mockProjects, null, 2));
    return mockProjects;
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(mockProjects, null, 2));
    return mockProjects;
  }
}

async function writeAll(projects: Project[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

export async function getProjects(): Promise<Project[]> {
  const projects = await ensureSeeded();
  return [...projects].sort((a, b) => a.order - b.order);
}

export async function getProject(id: string): Promise<Project | undefined> {
  const projects = await ensureSeeded();
  return projects.find((p) => p.id === id);
}

export async function createProject(
  input: Omit<Project, 'order'> & { order?: number }
): Promise<Project> {
  const projects = await ensureSeeded();
  if (projects.some((p) => p.id === input.id)) {
    throw new Error(`A project with id "${input.id}" already exists.`);
  }
  const nextOrder =
    input.order ?? (projects.length ? Math.max(...projects.map((p) => p.order)) + 1 : 0);
  const project: Project = { ...input, order: nextOrder };
  const updated = [...projects, project];
  await writeAll(updated);
  return project;
}

export async function updateProject(
  id: string,
  patch: Partial<Project>
): Promise<Project> {
  const projects = await ensureSeeded();
  const idx = projects.findIndex((p) => p.id === id);
  if (idx === -1) throw new Error(`No project with id "${id}".`);
  const updatedProject = { ...projects[idx], ...patch, id: projects[idx].id };
  const updated = [...projects];
  updated[idx] = updatedProject;
  await writeAll(updated);
  return updatedProject;
}

export async function deleteProject(id: string): Promise<void> {
  const projects = await ensureSeeded();
  const updated = projects.filter((p) => p.id !== id);
  if (updated.length === projects.length) {
    throw new Error(`No project with id "${id}".`);
  }
  await writeAll(updated);
}

export async function reorderProjects(orderedIds: string[]): Promise<Project[]> {
  const projects = await ensureSeeded();
  const byId = new Map(projects.map((p) => [p.id, p]));
  const updated = orderedIds
    .map((id, i) => {
      const p = byId.get(id);
      if (!p) return null;
      return { ...p, order: i };
    })
    .filter((p): p is Project => p !== null);
  await writeAll(updated);
  return updated;
}
