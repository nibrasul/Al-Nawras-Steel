import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

export function middleware(request: NextRequest) {
  const { pathname, hostname } = request.nextUrl;
  const proto = request.headers.get('x-forwarded-proto');
  const isLocalhost = hostname === 'localhost' || hostname === '127.0.0.1';

  // Enforce HTTPS for all non-local production traffic
  if (proto === 'http' && !isLocalhost) {
    const httpsUrl = request.nextUrl.clone();
    httpsUrl.protocol = 'https:';
    return NextResponse.redirect(httpsUrl, 308);
  }

  // Require encrypted admin_token cookie on protected /api/admin/* endpoints
  if (pathname.startsWith('/api/admin/') && pathname !== '/api/admin/login') {
    const token = request.cookies.get('admin_token')?.value;
    if (!token || !token.startsWith('enc:v1:')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized: encrypted admin session required.' },
        { status: 401, headers: SECURITY_HEADERS }
      );
    }
  }

  const response = NextResponse.next();
  Object.entries(SECURITY_HEADERS).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
