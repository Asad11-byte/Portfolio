# AI Engineer Portfolio

A responsive AI engineer portfolio built with Next.js 14, TypeScript, Tailwind
CSS, Framer Motion, and Lenis. It presents an AI engineering profile, expertise,
selected projects, project details, and an administration panel for portfolio
content.

## Highlights

- AI engineer-focused public design
- Dark mode by default with a persistent light/dark theme toggle
- Responsive desktop and mobile navigation
- Expertise and selected-work sections
- Shared-element project cards and detail modal
- Hover-to-play project preview videos
- Reduced-motion support
- Local project administration through `/admin`
- Supabase Storage integration for project media

## Technology

- Next.js 14 App Router
- React 18 and TypeScript
- Tailwind CSS
- Framer Motion
- Lenis smooth scrolling
- Supabase Storage
- File-backed local project data

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Create a `.env.local` from [`.env.local copy.example`](.env.local%20copy.example)
and provide the required values:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_PASSWORD=change-me
ADMIN_SESSION_SECRET=generate-a-random-secret
```

Generate an admin session secret with:

```bash
openssl rand -hex 32
```

## Profile configuration

Update the portfolio identity and links in `lib/site-config.ts`, including:

- Name and role
- Location
- Tagline
- Email
- Social links
- Resume URL
- Avatar URL

Place a local portrait in `public/` and set `avatarUrl`, for example:

```ts
avatarUrl: '/me.jpeg',
```

## Project data

Projects are stored in `data/projects.json` for local development and managed
through `lib/db.ts`. Add or edit projects from `/admin` after configuring and
starting the app.

The public project interface supports titles, descriptions, categories,
technology stacks, years, media URLs, live/source links, and card layout data.

## Supabase Storage

Create a Supabase project and public buckets named `project-videos` and
`project-images`. Add the project URL and browser anon key to `.env.local`.

Example storage policies for a local/solo admin setup:

```sql
create policy "Allow project media uploads"
on storage.objects for insert
to anon
with check (bucket_id in ('project-videos', 'project-images'));

create policy "Allow project media deletes"
on storage.objects for delete
to anon
using (bucket_id in ('project-videos', 'project-images'));
```

For public deployment, replace permissive `anon` storage policies and protect
the admin workflow with appropriate authentication and authorization.

## Theme

The public website defaults to dark mode. The header toggle switches between
dark and light and stores the preference in `localStorage`. The initial theme
is applied before React hydration to reduce a flash of the wrong theme.

## Administration

Visit `/admin/login` to authenticate, then use `/admin` to manage projects.
The local JSON implementation is suitable for development. Its write behavior
is not persistent across Vercel serverless invocations or deployments.

For production editing, replace `lib/db.ts`'s file operations with a persistent
database such as Supabase Postgres while preserving its exported function
contracts.

## Build and deployment

Run a production build:

```bash
npm run build
npm start
```

The repository includes `vercel.json`. When deploying to Vercel:

1. Import the repository.
2. Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
   `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`.
3. Configure the production database/storage architecture before relying on
   `/admin` writes.

The same environment variable names should be added to Vercel Project Settings.

## Project structure

```text
app/
  layout.tsx
  page.tsx
  globals.css
  admin/
  api/
components/
  Header.tsx
  Hero.tsx
  HomeClient.tsx
  ProjectCard.tsx
  ProjectModal.tsx
  SmoothScroll.tsx
  admin/
data/
lib/
public/
.github/prompts/
  ui-ux-pro-max/
```

## Accessibility and motion

- Visible keyboard focus styles
- Semantic navigation and controls
- Escape-key project modal dismissal
- Project previews avoid playing off-screen
- Global reduced-motion handling disables Lenis and collapses animations

## UI/UX Pro Max

UI/UX Pro Max is installed under `.github/prompts/ui-ux-pro-max/` for
Copilot-assisted design guidance and local design-system searches.
