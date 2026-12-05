import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../../../lib/crm-auth.js';
import { listChatSessions } from '../../../../../../lib/crm-db.js';

const { NextResponse } = nextServer;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

export async function GET(request) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }

  try {
    const { searchParams } = request.nextUrl ?? new URL(request.url, 'http://localhost');
    const result = listChatSessions({
      status: searchParams.get('status') || undefined,
      service:
        searchParams.get('service') ||
        searchParams.get('detected_service') ||
        searchParams.get('serviceSlug') ||
        undefined,
      search: searchParams.get('search') || searchParams.get('q') || undefined,
      from: searchParams.get('from') || undefined,
      to: searchParams.get('to') || undefined,
      limit: searchParams.get('limit') || undefined,
      offset: searchParams.get('offset') || undefined,
    });

    return NextResponse.json(
      { ok: true, ...result },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to list chat sessions.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
