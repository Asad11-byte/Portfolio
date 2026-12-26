import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE } from '@/lib/auth';

const MUTATING_METHODS = new Set(['POST', 'PUT', 'DELETE', 'PATCH']);

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Let the login page and login API through untouched.
  if (pathname === '/admin/login' || pathname === '/api/admin/login') {
    return NextResponse.next();
  }

  const isAdminPage = pathname.startsWith('/admin');
  const isMutatingApiCall =
    pathname.startsWith('/api/projects') && MUTATING_METHODS.has(req.method);

  if (!isAdminPage && !isMutatingApiCall) {
    return NextResponse.next();
  }

  const secret = process.env.ADMIN_SESSION_SECRET;
  const cookie = req.cookies.get(ADMIN_COOKIE)?.value;
  const authed = Boolean(secret) && cookie === secret;

  if (authed) return NextResponse.next();

  if (isAdminPage) {
    const loginUrl = new URL('/admin/login', req.url);
    loginUrl.searchParams.set('next', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export const config = {
  matcher: ['/admin/:path*', '/api/projects/:path*'],
};
