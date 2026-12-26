import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

/**
 * Client-side Supabase instance. Uses the anon/public key, which is safe to
 * expose in the browser as long as your Storage bucket policies only allow
 * what you intend (see README for the exact RLS policy to apply — insert
 * only, no delete, from authenticated-in-your-own-admin-panel requests).
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const VIDEO_BUCKET = 'project-videos';
export const IMAGE_BUCKET = 'project-images';

function slugifyFilename(name: string) {
  const dot = name.lastIndexOf('.');
  const base = dot === -1 ? name : name.slice(0, dot);
  const ext = dot === -1 ? '' : name.slice(dot);
  const slug = base
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${slug}-${Date.now()}${ext}`;
}

export async function uploadToBucket(
  file: File,
  bucket: string,
  onProgress?: (pct: number) => void
): Promise<string> {
  if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.'
    );
  }

  const path = slugifyFilename(file.name);

  // supabase-js v2 doesn't expose granular upload progress for storage
  // uploads, so we report a coarse start/finish signal instead.
  onProgress?.(10);
  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  onProgress?.(90);

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  onProgress?.(100);
  return data.publicUrl;
}

export async function deleteFromBucket(bucket: string, publicUrl: string): Promise<void> {
  const marker = `/object/public/${bucket}/`;
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return; // not a URL from this bucket, nothing to do
  const path = publicUrl.slice(idx + marker.length);
  const { error } = await supabase.storage.from(bucket).remove([path]);
  if (error) throw new Error(error.message);
}
