import { NextResponse } from 'next/server';

// Replaces Next's built-in trailing-slash redirect (disabled with skipTrailingSlashRedirect) so that
// API endpoints can be called with or without the final "/" and never answer a POST with a 308.
// Pages keep the same behaviour as before: /path -> 308 -> /path/.
export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  if (pathname === '/' || pathname.endsWith('/')) return NextResponse.next();
  if (pathname.startsWith('/api/') || pathname.startsWith('/_next/')) return NextResponse.next();
  if (/\.[a-zA-Z0-9]+$/.test(pathname.split('/').pop())) return NextResponse.next(); // files: sitemap.xml, llms.txt, images
  // Built by hand with an absolute Location (Next rejects relative ones here); NextResponse.redirect / nextUrl
  // would drop the trailing slash again because of the trailingSlash setting.
  return new Response(null, { status: 308, headers: { Location: `${new URL(request.url).origin}${pathname}/${search}` } });
}

export const config = { matcher: ['/((?!_next/static|_next/image).*)'] };
