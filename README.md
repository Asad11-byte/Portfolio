# Developer Portfolio

Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion + Lenis, with a
local `/admin` panel for adding, editing, and deleting projects — no
third-party CMS.

## Stack

- **Framework**: Next.js 14 App Router, TypeScript
- **Styling**: Tailwind CSS
- **Motion**: Framer Motion (shared-element `layoutId` card → modal transition)
- **Scroll**: Lenis (`lenis/react`) for inertia smooth scroll, disabled automatically
  when `prefers-reduced-motion` is set
- **Media**: Supabase Storage (public buckets) serving MP4 previews + poster images
  straight to `<video>`/`<img>` tags via CDN URL
- **Data**: a JSON file (`data/projects.json`) read/written by `lib/db.ts`,
  edited through `/admin`

## 1. Install & run

```bash
npm install
cp .env.local.example .env.local   # then fill in the values below
npm run dev
```

## 2. Add your photo

Drop a photo into `/public` (e.g. `/public/me.jpg`) or upload it to a
Supabase bucket, then set it in `lib/site-config.ts`:

```ts
avatarUrl: '/me.jpg', // or a Supabase public URL
```

Until you do, the hero shows a clean placeholder — nothing breaks.

## 3. Set up Supabase Storage

1. Create a project at supabase.com.
2. Under **Storage**, create two **public** buckets: `project-videos` and
   `project-images`.
3. Copy your project URL and `anon` public key into `.env.local` as
   `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Add Storage policies so the admin panel (using the anon key, from your own
   browser) can upload and remove files. In the SQL editor:

```sql
create policy "Allow uploads to project media"
on storage.objects for insert
to anon
with check (bucket_id in ('project-videos', 'project-images'));

create policy "Allow deletes on project media"
on storage.objects for delete
to anon
using (bucket_id in ('project-videos', 'project-images'));
```

This is fine for a solo local admin tool. If you ever expose `/admin` on the
public internet, tighten this to an authenticated Supabase role instead of
`anon`.

## 4. Set your admin password

In `.env.local`:

```
ADMIN_PASSWORD=pick-something-only-you-know
ADMIN_SESSION_SECRET=$(openssl rand -hex 32)
```

Visit `/admin`, log in, and you can add, edit, and delete projects — each
with poster image + preview/detail video uploads straight to Supabase.

## 5. Deploying to Vercel

Everything works as-is **except** one thing: `data/projects.json` is written
by `lib/db.ts` using the filesystem, and Vercel's serverless functions have a
read-only filesystem outside `/tmp`. That means:

- Reading projects (the public site) always works.
- Editing through `/admin` on Vercel will not persist across deploys or
  separate function invocations.

For editing to work in production, swap `lib/db.ts`'s implementation for a
real table — Supabase Postgres is the natural choice since you already have a
Supabase project — while keeping the same exported function signatures
(`getProjects`, `createProject`, `updateProject`, `deleteProject`,
`reorderProjects`). Nothing else in the app needs to change.

Add the same environment variables in your Vercel project settings.

## Project structure

```
app/
  layout.tsx            root layout, fonts, SmoothScroll provider
  page.tsx               landing page (server component, reads data/projects.json)
  admin/
    login/page.tsx       password gate
    page.tsx              CRUD dashboard
  api/
    projects/route.ts             GET (public) / POST (admin)
    projects/[id]/route.ts        GET / PUT / DELETE (admin)
    admin/login/route.ts          sets session cookie
    admin/logout/route.ts         clears session cookie
components/
  Hero.tsx               hero section incl. photo placeholder
  HomeClient.tsx          client wrapper holding modal state
  ProjectCard.tsx          bento card, hover-to-play preview video
  ProjectModal.tsx          shared-element expanded modal
  SmoothScroll.tsx          Lenis provider + body-scroll-lock hook
  TechBadge.tsx
  admin/AdminDashboard.tsx   full CRUD UI + Supabase upload
data/
  projects.ts             Project type + seed data
  projects.json            live data store (git-ignored after first edit if you prefer)
lib/
  db.ts                    file-backed datastore
  auth.ts                  admin session check
  site-config.ts            your name, tagline, socials, avatar
  supabaseClient.ts          browser Supabase client + upload/delete helpers
middleware.ts              protects /admin and mutating /api/projects calls
```

## Notes

- Card → modal uses matching `layoutId`s (`card-{id}`, `video-{id}`) on the
  card wrapper and the `<video>` itself, so Framer Motion animates both as one
  continuous shared element.
- Cards only mount their `<video>` once in view (`useInView`, `once: true`)
  and only play on hover/focus — nothing autoplays off-screen.
- Reduced motion: Lenis is skipped entirely, and a global CSS rule collapses
  all animation/transition durations, when `prefers-reduced-motion: reduce`
  is set.
