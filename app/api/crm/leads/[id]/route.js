import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../../lib/crm-auth.js';
import {
  getCrmDb,
  getLeadById,
  updateLead,
} from '../../../../../lib/crm-db.js';

const { NextResponse } = nextServer;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

const ALLOWED_PATCH_KEYS = [
  'status',
  'priority',
  'owner',
  'estimatedValue',
  'estimated_value',
  'notes',
  'name',
  'email',
  'phone',
  'company',
  'serviceSlug',
  'service_slug',
  'brief',
];

function parsePositiveIntId(rawId) {
  if (typeof rawId !== 'string' && typeof rawId !== 'number') return null;
  const str = String(rawId).trim();
  if (!/^\d+$/.test(str)) return null;
  const num = Number(str);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

export async function GET(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }

  const params = await context?.params;
  const numId = parsePositiveIntId(params?.id);
  if (!numId) {
    return NextResponse.json(
      { ok: false, error: 'Invalid lead ID.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const lead = getLeadById(numId);
    if (!lead) {
      return NextResponse.json(
        { ok: false, error: 'Lead not found.' },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, lead },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to load lead.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PATCH(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }

  const params = await context?.params;
  const numId = parsePositiveIntId(params?.id);
  if (!numId) {
    return NextResponse.json(
      { ok: false, error: 'Invalid lead ID.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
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

  const patch = {};
  for (const key of ALLOWED_PATCH_KEYS) {
    if (body[key] !== undefined) {
      patch[key] = body[key];
    }
  }

  try {
    const lead = updateLead(numId, patch);
    if (!lead) {
      return NextResponse.json(
        { ok: false, error: 'Lead not found.' },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { ok: true, lead },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to update lead.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }

  const params = await context?.params;
  const numId = parsePositiveIntId(params?.id);
  if (!numId) {
    return NextResponse.json(
      { ok: false, error: 'Invalid lead ID.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const db = getCrmDb();
    const existing = db.prepare('SELECT id FROM leads WHERE id = ?').get(numId);
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: 'Lead not found.' },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    db.prepare('UPDATE chat_sessions SET lead_id = NULL WHERE lead_id = ?').run(numId);
    db.prepare('DELETE FROM leads WHERE id = ?').run(numId);

    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Failed to delete lead.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
