// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 1. You MUST export a function named 'middleware'
export function middleware(request: NextRequest) {
  const role = request.cookies.get('userRole')?.value;
  const { pathname } = request.nextUrl;

  // List routes that require FULL/WRITE access
  const restrictedPaths = ['/transport', '/roomAllocation', '/settings', '/event/create'];

  const isRestricted = restrictedPaths.some(path => pathname.startsWith(path));

  // Check if user has "READ" only access for a restricted path
  if (isRestricted && role === 'READ') {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
}

// 2. The config must be a separate named export
export const config = {
  matcher: [
    '/transport/:path*',
    '/roomAllocation/:path*',
    '/settings/:path*',
    '/event/create', // Added your specific error path here
  ],
};