import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Get the user cookie - this identifies if the user is authenticated
  const userCookie = request.cookies.get('user');

  // Define route types
  const isPublicRoute = pathname === '/login' || pathname === '/register';
  const isProtectedRoute =
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/budgets') ||
    pathname.startsWith('/categories') ||
    pathname.startsWith('/transactions');

  // Logic 1: Handle the root route '/'
  if (pathname === '/') {
    if (userCookie) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Logic 2: Redirect logged-in users away from public routes (login/register) to dashboard
  if (isPublicRoute && userCookie) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // Logic 3: Redirect unauthenticated users away from protected routes to login
  if (isProtectedRoute && !userCookie) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Allow all other requests
  return NextResponse.next();
}

/**
 * Configure the routes the middleware should run on.
 * We want to match all pages but exclude system files and API routes.
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - images, robots.txt, sitemap.xml etc (standard public files)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
  ],
};
