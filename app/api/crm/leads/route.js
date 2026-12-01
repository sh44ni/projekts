import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../lib/crm-auth.js';
import {
  LEAD_SOURCES,
  createOrUpdateLead,
  getLeadById,
  listLeads,
  updateLead,
} from '../../../../lib/crm-db.js';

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
    const result = listLeads({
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
      limit: searchParams.get('limit') || undefined,
      offset: searchParams.get('offset') || undefined,
    });

    return NextResponse.json(
      { ok: true, ...result },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to list leads.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function POST(request) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const phone = typeof body.phone === 'string' ? body.phone.trim() : '';

  if (!name && !email && !phone) {
    return NextResponse.json(
      { ok: false, error: 'At least one of name, email, or phone is required.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const rawSource = typeof body.source === 'string' ? body.source.trim() : '';
    const source = LEAD_SOURCES.has(rawSource) ? rawSource : 'manual';
    const estimatedValue =
      body.estimatedValue !== undefined ? body.estimatedValue : body.estimated_value;

    const created = createOrUpdateLead({
      name,
      email,
      phone,
      company: body.company,
      serviceSlug: body.serviceSlug ?? body.service_slug ?? body.service,
      source,
      status: body.status,
      priority: body.priority,
      owner: body.owner,
      estimatedValue,
      brief: body.brief,
      notes: body.notes,
      chatSessionId: body.chatSessionId ?? body.chat_session_id,
    });

    const hasManualMeta =
      body.status !== undefined ||
      body.priority !== undefined ||
      body.owner !== undefined ||
      body.notes !== undefined ||
      estimatedValue !== undefined;

    const lead = hasManualMeta
      ? updateLead(created.id, {
          status: body.status,
          priority: body.priority,
          owner: body.owner,
          estimatedValue,
          notes: body.notes,
        })
      : getLeadById(created.id) || created;

    return NextResponse.json(
      { ok: true, lead },
      { status: 201, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to create lead.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
