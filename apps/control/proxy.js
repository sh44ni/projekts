import { NextResponse } from 'next/server';
const publicPaths = ['/api/contact', '/api/chat', '/api/analytics/collect'];
export function proxy(request) {
  const pathname = request.nextUrl.pathname;
  if (publicPaths.some(p => pathname === p || pathname.startsWith(`${p}/`))) {
    // Legacy apex traffic is supported only while the existing VPS website is retained.
    // The integration endpoint always verifies its own signed credentials.
    const host = request.headers.get('host')?.split(':')[0];
    const legacy = (process.env.LEGACY_SITE_HOSTS || '').split(',').map(x => x.trim()).filter(Boolean);
    const local = ['127.0.0.1', 'localhost'].includes(host);
    if (!local && !legacy.includes(host)) return NextResponse.json({ ok: false }, { status: 404 });
  }
  return NextResponse.next();
}
export const config = { matcher: ['/api/contact', '/api/chat/:path*', '/api/analytics/collect'] };
