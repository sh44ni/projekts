import nextServer from 'next/server.js';
import { requireCrmAuth } from '../../../../../../../lib/crm-auth.js';
import {
  getCrmDb,
  getLeadById,
  updateLead,
} from '../../../../../../../lib/crm-db.js';
import { saveLead, moveLead, archiveLead, addNote } from '../../../../../../../lib/crm/leads.js';
import { transaction } from '../../../../../../../lib/crm/core.js';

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
  if (auth.actor.legacy) return NextResponse.json({ ok: false, error: 'Set up a named owner before making changes.' }, { status: 409, headers: NO_STORE_HEADERS });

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
    const lead = transaction(() => {
      let current = getCrmDb().prepare('SELECT * FROM leads WHERE id=?').get(numId);
      if (!current) return null;
      if (body.status !== undefined) current = moveLead({ id: numId, version: body.version, stage: body.status, reason: body.lost_reason, before_id: body.before_id }, auth.actor);
      const result = saveLead({ ...patch, id: numId, version: current.version === body.version ? body.version : body.status !== undefined ? current.version : body.version, currency: body.currency, amount: body.amount, owner_id: body.owner_id }, auth.actor);
      if (body.notes) addNote({ lead_id: numId, body: body.notes }, auth.actor);
      return result;
    });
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
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || 'Failed to update lead.' },
      { status: error.status || 400, headers: NO_STORE_HEADERS }
    );
  }
}

export async function DELETE(request, context) {
  const auth = requireCrmAuth(request);
  if (!auth.ok) {
    auth.response.headers.set('Cache-Control', 'no-store');
    return auth.response;
  }
  if (auth.actor.legacy) return NextResponse.json({ ok: false, error: 'Set up a named owner before making changes.' }, { status: 409, headers: NO_STORE_HEADERS });

  const params = await context?.params;
  const numId = parsePositiveIntId(params?.id);
  if (!numId) {
    return NextResponse.json(
      { ok: false, error: 'Invalid lead ID.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    archiveLead({ id: numId, version: body.version }, auth.actor);

    return NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error.message || 'Failed to archive lead.' },
      { status: error.status || 400, headers: NO_STORE_HEADERS }
    );
  }
}
