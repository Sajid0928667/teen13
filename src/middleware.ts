
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { ADMIN_COOKIE_NAME } from './app/admin/lib/cookies';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check for the admin session cookie
  const hasSession = request.cookies.has(ADMIN_COOKIE_NAME);
  const session = request.cookies.get(ADMIN_COOKIE_NAME)?.value;

  const isAdminRoute = pathname.startsWith('/admin');
  const isLoginRoute = pathname === '/admin/login';

  if (isAdminRoute) {
    // If user is trying to access any admin page (except login) without a valid session, redirect to login
    if (!isLoginRoute && session !== 'true') {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    // If user is logged in and tries to access login page, redirect to dashboard
    if (isLoginRoute && session === 'true') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
}
