'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Project } from '@/data/projects';
import { uploadToBucket, deleteFromBucket, VIDEO_BUCKET, IMAGE_BUCKET } from '@/lib/supabaseClient';

const EMPTY: Omit<Project, 'order'> = {
  id: '',
  title: '',
  description: '',
  longDescription: '',
  category: '',
  previewVideoUrl: '',
  detailVideoUrl: '',
  posterUrl: '',
  techStack: [],
  liveUrl: '',
  githubUrl: '',
  size: 'md',
  featured: false,
  year: String(new Date().getFullYear()),
};

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function AdminDashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null); // null = "adding new"
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Omit<Project, 'order'>>(EMPTY);
  const [techInput, setTechInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploadStatus, setUploadStatus] = useState<Record<string, number>>({});

  async function refresh() {
    setLoading(true);
    const res = await fetch('/api/projects', { cache: 'no-store' });
    const data = await res.json();
    setProjects(data.projects ?? []);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  function openNew() {
    setForm(EMPTY);
    setTechInput('');
    setEditingId(null);
    setShowForm(true);
    setError('');
  }

  function openEdit(project: Project) {
    setForm(project);
    setTechInput(project.techStack.join(', '));
    setEditingId(project.id);
    setShowForm(true);
    setError('');
  }

  async function handleDelete(project: Project) {
    if (!confirm(`Delete "${project.title}"? This can't be undone.`)) return;
    const res = await fetch(`/api/projects/${project.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      alert(data.error || 'Failed to delete project.');
      return;
    }
    // Best-effort cleanup of associated media. Ignore failures — the DB
    // record is already gone, which is what matters most.
    try {
      if (project.posterUrl) await deleteFromBucket(IMAGE_BUCKET, project.posterUrl);
      if (project.previewVideoUrl) await deleteFromBucket(VIDEO_BUCKET, project.previewVideoUrl);
      if (project.detailVideoUrl) await deleteFromBucket(VIDEO_BUCKET, project.detailVideoUrl);
    } catch {
      /* non-fatal */
    }
    refresh();
  }

  async function handleUpload(
    file: File,
    bucket: string,
    field: 'posterUrl' | 'previewVideoUrl' | 'detailVideoUrl'
  ) {
    setError('');
    setUploadStatus((s) => ({ ...s, [field]: 1 }));
    try {
      const url = await uploadToBucket(file, bucket, (pct) =>
        setUploadStatus((s) => ({ ...s, [field]: pct }))
      );
      setForm((f) => ({ ...f, [field]: url }));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploadStatus((s) => {
        const { [field]: _omit, ...rest } = s;
        return rest;
      });
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    const payload: Omit<Project, 'order'> = {
      ...form,
      id: editingId ?? (form.id.trim() ? slugify(form.id) : slugify(form.title)),
      techStack: techInput
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
    };

    if (!payload.id || !payload.title) {
      setError('Title is required.');
      return;
    }

    setSaving(true);
    const res = editingId
      ? await fetch(`/api/projects/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      : await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
    setSaving(false);

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to save project.');
      return;
    }

    setShowForm(false);
    refresh();
  }

  async function handleLogout() {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/');
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-base-950 px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-indigo-300/80">
              Local admin
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-white">
              Manage projects
            </h1>
          </div>
          <div className="flex gap-3">
            <button
              onClick={openNew}
              className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200"
            >
              + Add project
            </button>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 transition hover:bg-white/5"
            >
              Log out
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-sm text-zinc-500">Loading…</p>
        ) : projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-12 text-center">
            <p className="text-sm text-zinc-500">No projects yet. Add your first one above.</p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03] text-xs uppercase tracking-wider text-zinc-500">
                  <th className="px-4 py-3 font-medium">Poster</th>
                  <th className="px-4 py-3 font-medium">Title</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Size</th>
                  <th className="px-4 py-3 font-medium">Featured</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id} className="border-b border-white/5 last:border-0">
                    <td className="px-4 py-3">
                      {p.posterUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={p.posterUrl}
                          alt=""
                          className="h-10 w-14 rounded-md object-cover"
                        />
                      ) : (
                        <div className="h-10 w-14 rounded-md bg-white/5" />
                      )}
                    </td>
                    <td className="px-4 py-3 text-zinc-200">{p.title}</td>
                    <td className="px-4 py-3 text-zinc-500">{p.category}</td>
                    <td className="px-4 py-3 text-zinc-500">{p.size}</td>
                    <td className="px-4 py-3 text-zinc-500">{p.featured ? 'Yes' : '—'}</td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => openEdit(p)}
                        className="mr-3 text-indigo-300 hover:text-indigo-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(p)}
                        className="text-red-400 hover:text-red-300"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm sm:p-8">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-2xl rounded-2xl border border-white/10 bg-zinc-950 p-6 shadow-glow-hover sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-white">
                  {editingId ? `Edit "${form.title}"` : 'Add project'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="text-zinc-500 hover:text-zinc-300"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Title">
                  <input
                    required
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    className="input"
                  />
                </Field>
                <Field label="Category">
                  <input
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="input"
                  />
                </Field>

                <Field label="Short description" full>
                  <input
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    className="input"
                  />
                </Field>

                <Field label="Long description" full>
                  <textarea
                    value={form.longDescription}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, longDescription: e.target.value }))
                    }
                    rows={3}
                    className="input"
                  />
                </Field>

                <Field label="Tech stack (comma separated)" full>
                  <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="Next.js, TypeScript, Tailwind"
                    className="input"
                  />
                </Field>

                <Field label="Live URL">
                  <input
                    value={form.liveUrl}
                    onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
                    className="input"
                  />
                </Field>
                <Field label="GitHub URL">
                  <input
                    value={form.githubUrl}
                    onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
                    className="input"
                  />
                </Field>

                <Field label="Size">
                  <select
                    value={form.size}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, size: e.target.value as Project['size'] }))
                    }
                    className="input"
                  >
                    <option value="sm">sm</option>
                    <option value="md">md</option>
                    <option value="lg">lg</option>
                    <option value="wide">wide</option>
                    <option value="tall">tall</option>
                  </select>
                </Field>
                <Field label="Year">
                  <input
                    value={form.year}
                    onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                    className="input"
                  />
                </Field>

                <label className="flex items-center gap-2 text-sm text-zinc-400">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                  />
                  Featured
                </label>

                <div className="col-span-full h-px bg-white/10" />

                <UploadField
                  label="Poster image"
                  currentUrl={form.posterUrl}
                  accept="image/*"
                  progress={uploadStatus.posterUrl}
                  onFile={(file) => handleUpload(file, IMAGE_BUCKET, 'posterUrl')}
                />
                <UploadField
                  label="Preview video (card hover)"
                  currentUrl={form.previewVideoUrl}
                  accept="video/*"
                  progress={uploadStatus.previewVideoUrl}
                  onFile={(file) => handleUpload(file, VIDEO_BUCKET, 'previewVideoUrl')}
                />
                <UploadField
                  label="Detail video (modal, optional)"
                  currentUrl={form.detailVideoUrl}
                  accept="video/*"
                  progress={uploadStatus.detailVideoUrl}
                  onFile={(file) => handleUpload(file, VIDEO_BUCKET, 'detailVideoUrl')}
                />
              </div>

              {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-zinc-950 hover:bg-zinc-200 disabled:opacity-50"
                >
                  {saving ? 'Saving…' : editingId ? 'Save changes' : 'Add project'}
                </button>
              </div>

              <style jsx>{`
                .input {
                  width: 100%;
                  border-radius: 0.5rem;
                  border: 1px solid rgba(255, 255, 255, 0.1);
                  background: rgba(255, 255, 255, 0.04);
                  padding: 0.5rem 0.75rem;
                  font-size: 0.875rem;
                  color: white;
                }
                .input:focus {
                  outline: none;
                  border-color: rgba(129, 140, 248, 0.5);
                }
              `}</style>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <div className={full ? 'col-span-full' : ''}>
      <label className="mb-1.5 block text-xs font-medium text-zinc-500">{label}</label>
      {children}
    </div>
  );
}

function UploadField({
  label,
  currentUrl,
  accept,
  progress,
  onFile,
}: {
  label: string;
  currentUrl?: string;
  accept: string;
  progress?: number;
  onFile: (file: File) => void;
}) {
  return (
    <div className="col-span-full">
      <label className="mb-1.5 block text-xs font-medium text-zinc-500">{label}</label>
      <div className="flex items-center gap-3">
        <input
          type="file"
          accept={accept}
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onFile(file);
          }}
          className="block flex-1 text-xs text-zinc-400 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-xs file:text-white hover:file:bg-white/20"
        />
        {progress !== undefined && progress < 100 && (
          <span className="text-xs text-indigo-300">{progress}%</span>
        )}
      </div>
      {currentUrl && (
        <p className="mt-1 truncate text-xs text-zinc-600" title={currentUrl}>
          ✓ {currentUrl.split('/').pop()}
        </p>
      )}
    </div>
  );
}
