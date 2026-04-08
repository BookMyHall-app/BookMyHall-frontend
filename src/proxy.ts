import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Get auth data from cookies
  const authToken = request.cookies.get('auth-token')?.value;
  const userRole = request.cookies.get('user-role')?.value?.replace(/"/g, '');
  const isVerified = request.cookies.get('user-verified')?.value?.replace(/"/g, '') === 'true';

  // 2. Define protected routes
  const isOwnerRoute = pathname.startsWith('/owner');
  const isOwnerVerifyRoute = pathname === '/owner/verify';
  const isAdminRoute = pathname.startsWith('/admin');
  const isAuthRoute = pathname.startsWith('/login') || pathname.startsWith('/signup');
  const isProtectedRoute = isOwnerRoute || isAdminRoute || pathname.startsWith('/booking') || pathname.startsWith('/profile');

  // 3. Protection Logic
  
  // Redirect unauthenticated users from protected routes to login
  if (isProtectedRoute && !authToken) {
    const url = new URL('/login', request.url);
    url.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(url);
  }

  // Redirect non-owner users from owner routes to home
  if (isOwnerRoute && userRole !== 'owner') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect non-admin users from admin routes to home
  if (isAdminRoute && userRole !== 'admin') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // NEW: Owner Role Check
  if (isOwnerRoute && userRole !== 'owner') {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // Redirect authenticated users from auth pages to their respective dashboards
  if (isAuthRoute && authToken) {
    if (userRole === 'owner') {
      return NextResponse.redirect(new URL('/owner/dashboard', request.url));
    }
    if (userRole === 'admin') {
      return NextResponse.redirect(new URL('/admin/dashboard', request.url));
    }
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: [
    '/owner/:path*',
    '/admin/:path*',
    '/booking/:path*',
    '/profile/:path*',
    '/login',
    '/signup',
  ],
};
