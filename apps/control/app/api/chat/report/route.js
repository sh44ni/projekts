import { getBusinessReport, updateBusinessReportEdits } from '../../../../../../lib/crm-db.js';
import { containsSensitiveSecret } from '../../../../../../lib/probo-agent/schemas.js';
import { verifyChatSessionCookie } from '../../../../../../lib/probo-agent/tools.js';

function sanitizeReportEdits(rawEdits) {
  if (!rawEdits || typeof rawEdits !== 'object' || Array.isArray(rawEdits)) {
    return { ok: false, error: 'userEdits must be an object.' };
  }

  const out = {};
  if (typeof rawEdits.title === 'string') {
    const t = rawEdits.title.trim().slice(0, 160);
    if (containsSensitiveSecret(t)) return { ok: false, error: 'Sensitive secrets are not allowed.' };
    out.title = t;
  }
  if (typeof rawEdits.notes === 'string') {
    const n = rawEdits.notes.trim().slice(0, 3000);
    if (containsSensitiveSecret(n)) return { ok: false, error: 'Sensitive secrets are not allowed.' };
    out.notes = n;
  }
  if (typeof rawEdits.selectedNextStep === 'string') {
    const s = rawEdits.selectedNextStep.trim().slice(0, 240);
    if (containsSensitiveSecret(s)) return { ok: false, error: 'Sensitive secrets are not allowed.' };
    out.selectedNextStep = s;
  }
  if (Array.isArray(rawEdits.priorities)) {
    const priorities = [];
    for (const item of rawEdits.priorities.slice(0, 10)) {
      if (typeof item === 'string') {
        const clean = item.trim().slice(0, 200);
        if (clean && !containsSensitiveSecret(clean)) priorities.push(clean);
      } else if (item && typeof item === 'object') {
        const title = typeof item.title === 'string' ? item.title.trim().slice(0, 140) : '';
        const priority =
          item.priority === 'now' || item.priority === 'next' || item.priority === 'later'
            ? item.priority
            : 'now';
        if (title && !containsSensitiveSecret(title)) {
          priorities.push({ title, priority });
        }
      }
    }
    out.priorities = priorities;
  }

  return { ok: true, edits: out };
}

export async function GET(request) {
  let reportId = '';
  try {
    const url = new URL(request.url);
    reportId = (url.searchParams.get('reportId') || '').trim();
  } catch {
    reportId = '';
  }

  if (!reportId) {
    return Response.json({ ok: false, message: 'reportId query parameter is required.' }, { status: 400 });
  }

  const report = getBusinessReport(reportId);
  if (!report) {
    return Response.json({ ok: false, message: 'Report not found.' }, { status: 404 });
  }

  const auth = verifyChatSessionCookie(request, report.chat_session_id);
  if (!auth.authorized) {
    return Response.json(
      { ok: false, message: 'Forbidden: missing or invalid session cookie.' },
      { status: 403 }
    );
  }

  return Response.json(
    {
      ok: true,
      report: {
        id: report.id,
        chatSessionId: report.chat_session_id,
        version: report.version,
        report: report.report,
        userEdits: report.userEdits,
        createdAt: report.created_at,
        updatedAt: report.updated_at,
      },
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function PATCH(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: 'Invalid JSON request body.' }, { status: 400 });
  }

  const reportId = typeof body?.reportId === 'string' ? body.reportId.trim() : '';
  if (!reportId) {
    return Response.json({ ok: false, message: 'reportId is required.' }, { status: 400 });
  }

  const existing = getBusinessReport(reportId);
  if (!existing) {
    return Response.json({ ok: false, message: 'Report not found.' }, { status: 404 });
  }

  const auth = verifyChatSessionCookie(request, existing.chat_session_id);
  if (!auth.authorized) {
    return Response.json(
      { ok: false, message: 'Forbidden: missing or invalid session cookie.' },
      { status: 403 }
    );
  }

  const sanitized = sanitizeReportEdits(body?.userEdits);
  if (!sanitized.ok) {
    return Response.json({ ok: false, message: sanitized.error }, { status: 400 });
  }

  const updated = updateBusinessReportEdits(reportId, sanitized.edits, {
    chatSessionId: existing.chat_session_id,
  });

  return Response.json(
    {
      ok: true,
      report: {
        id: updated.id,
        chatSessionId: updated.chat_session_id,
        version: updated.version,
        report: updated.report,
        userEdits: updated.userEdits,
        createdAt: updated.created_at,
        updatedAt: updated.updated_at,
      },
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
