import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect all routes under /admin
  if (pathname.startsWith('/admin')) {
    // Allow the login page to be accessed without authentication
    if (pathname === '/admin/login') {
      return NextResponse.next();
    }

    // Check for the authentication cookie
    const authCookie = request.cookies.get('sehapostmart-auth');

    // If the cookie doesn't exist or is invalid, redirect to the login page
    if (!authCookie) {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }

    // If the cookie exists, allow the request to proceed
    // (In a real app, you'd also verify the cookie's signature/token here)
  }

  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: ['/admin/:path*'],
};
