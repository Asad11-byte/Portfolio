import { NextRequest, NextResponse } from 'next/server';
import { getProjects, createProject } from '@/lib/db';
import { isAuthed } from '@/lib/auth';

// GET is public — the landing page fetches from here.
export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

// POST is gated by middleware.ts (requires the admin session cookie), but we
// re-check here too since API routes can be reached in more ways than pages.
export async function POST(req: NextRequest) {
  if (!(await isAuthed(req))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  if (!body?.id || !body?.title) {
    return NextResponse.json(
      { error: 'A project needs at least an "id" and a "title".' },
      { status: 400 }
    );
  }

  try {
    const project = await createProject(body);
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to create project';
    return NextResponse.json({ error: message }, { status: 409 });
  }
}
