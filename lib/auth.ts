import 'server-only';
import { NextRequest } from 'next/server';

export const ADMIN_COOKIE = 'admin_session';

/**
 * Extremely lightweight session check: the cookie must equal the server's
 * session secret. There's no expiry, no JWT, no rotation — this is meant to
 * keep a *local* editing tool out of casual reach, not to protect sensitive
 * data. If you deploy /admin somewhere public, replace this with real auth
 * (NextAuth, Clerk, Supabase Auth, etc).
 */
export async function isAuthed(req: NextRequest): Promise<boolean> {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) return false;
  const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
  return cookie === secret;
}
