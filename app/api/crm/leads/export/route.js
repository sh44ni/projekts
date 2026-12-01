import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../../lib/crm-auth.js';
import { exportLeadsCsv } from '../../../../../lib/crm-db.js';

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
    const csv = exportLeadsCsv({
      status: searchParams.get('status') || undefined,
      source: searchParams.get('source') || undefined,
      service:
        searchParams.get('service') ||
        searchParams.get('serviceSlug') ||
        searchParams.get('service_slug') ||
        undefined,
      owner: searchParams.get('owner') || undefined,
      search: searchParams.get('search') || searchParams.get('q') || undefined,
      from: searchParams.get('from') || undefined,
      to: searchParams.get('to') || undefined,
    });

    const dateStamp = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="projekts-leads-${dateStamp}.csv"`,
        'Cache-Control': 'no-store',
      },
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to export leads CSV.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
