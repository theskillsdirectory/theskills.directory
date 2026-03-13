import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// This middleware can be used for:
// 1. Authentication checks
// 2. URL redirects
// 3. Request modifications

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Example: Add your middleware logic here
  // if (pathname.startsWith('/admin')) {
  //   // Check authentication
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Add your routes here
    // '/admin/:path*',
  ],
};
