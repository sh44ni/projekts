import { NextResponse } from 'next/server';

export function proxy(request) {
  const { pathname, search } = request.nextUrl;
  const destination = `https://projektsvision.com${pathname || '/'}${search || ''}`;
  return NextResponse.redirect(destination, {
    status: 308,
    headers: {
      'Strict-Transport-Security': 'max-age=31536000',
    },
  });
}

export const config = {
  matcher: [
    {
      source: '/:path*',
      has: [{ type: 'header', key: 'host', value: 'www.projektsvision.com' }],
    },
  ],
};
