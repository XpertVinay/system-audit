/**
 * @file middleware.ts
 * @description Next.js Middleware for protecting authenticated routes.
 *
 * Allows public access to the single-page landing page (/), /login, and auth callbacks.
 * Protects internal app routes like /dashboard, /projects, /audits, etc.
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const PUBLIC_PATHS = ['/', '/login', '/callback', '/auth/callback', '/api/v1/auth/google', '/api/v1/auth/google/callback'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Root path '/' is strictly public
  const isPublicPath = pathname === '/' || PUBLIC_PATHS.some((path) => path !== '/' && pathname.startsWith(path));

  // Access token cookie or refresh token cookie check (if set by server)
  const refreshToken = request.cookies.get('sa_refresh_token');

  if (!isPublicPath && !refreshToken) {
    // If attempting to access protected route without refresh token cookie, redirect to login
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  if (isPublicPath && refreshToken && pathname === '/login') {
    // If logged in and visiting /login, redirect to dashboard
    const url = request.nextUrl.clone();
    url.pathname = '/dashboard';
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
