import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../../../lib/crm-auth.js';
import {
  getAnalyticsOverview,
  listChatSessions,
  listLeads,
} from '../../../../../../lib/crm-db.js';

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
    const preset = searchParams.get('preset') || undefined;
    const compare = searchParams.get('compare') || undefined;
    const from = searchParams.get('from') || undefined;
    const to = searchParams.get('to') || undefined;
    const rawBucket = searchParams.get('bucket');
    const bucket = rawBucket && rawBucket !== 'auto' ? rawBucket : undefined;
    const tzOffsetMin = searchParams.has('tzOffsetMin')
      ? searchParams.get('tzOffsetMin')
      : undefined;

    const overview = getAnalyticsOverview({
      preset,
      compare,
      from,
      to,
      bucket,
      tzOffsetMin,
    });
    const leadCounts = listLeads({ limit: 1 }).countsByStatus;
    const chatCounts = listChatSessions({ limit: 1 }).countsByStatus;

    return NextResponse.json(
      {
        ok: true,
        ...overview,
        leadCounts,
        chatCounts,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to load CRM overview.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
