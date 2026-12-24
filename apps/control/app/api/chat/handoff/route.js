import {
  createConsentedAdvisorLead,
  getBusinessReport,
  getChatSessionById,
} from '../../../../../../lib/crm-db.js';
import { verifyChatSessionCookie } from '../../../../../../lib/probo-agent/tools.js';
import { notifyNewLead } from '../../../../../../lib/crm/lead-notifications.js';
import { SITE } from '../../../../../../content/site';
import { validateSms } from '../../../../../../lib/sms-consent.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PRIVACY_VERSION = '2026-12-03-v1';

function cleanStr(val, maxLen = 255) {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: 'Invalid JSON request body.' }, { status: 400 });
  }

  const honeypot = typeof body?.companyWebsite === 'string' ? body.companyWebsite.trim() : '';
  if (honeypot.length > 0) {
    return Response.json({ ok: true }, { status: 200 });
  }

  const chatSessionId = cleanStr(body?.chatSessionId ?? body?.chat_session_id, 128);
  if (!chatSessionId) {
    return Response.json({ ok: false, message: 'chatSessionId is required.' }, { status: 400 });
  }

  const auth = verifyChatSessionCookie(request, chatSessionId);
  if (!auth.authorized) {
    return Response.json(
      { ok: false, message: 'Forbidden: missing or invalid session cookie.' },
      { status: 403 }
    );
  }

  if (body?.consentConfirmed !== true) {
    return Response.json(
      {
        ok: false,
        message: 'Explicit consent confirmation is required before sending your inquiry.',
        errors: { consentConfirmed: 'Confirm that you want to send your details to our team.' },
      },
      { status: 400 }
    );
  }

  const submissionId = cleanStr(body?.submissionId, 128);
  if (!submissionId || !/^[A-Za-z0-9_-]{8,128}$/.test(submissionId)) {
    return Response.json(
      { ok: false, message: 'Valid submissionId (8-128 characters) is required.' },
      { status: 400 }
    );
  }

  const name = cleanStr(body?.name, 120);
  const email = cleanStr(body?.email, 254);
  const phone = cleanStr(body?.phone, 60);
  const company = cleanStr(body?.company, 160);
  const serviceSlug = cleanStr(body?.serviceSlug ?? body?.projectType ?? 'other', 80) || 'other';
  const briefInput = cleanStr(body?.brief ?? body?.message, 2500);
  const reportId = cleanStr(body?.reportId, 128);
  const shareReport = Boolean(body?.shareReport);
  const shareTranscript = Boolean(body?.shareTranscript);
  const marketingOptIn = Boolean(body?.marketingOptIn);

  const errors = {};
  const sms = validateSms(body, errors);
  if (name.length < 2) errors.name = 'Enter your name (at least 2 characters).';
  if (!email || !EMAIL_REGEX.test(email)) errors.email = 'Enter a valid work email address.';
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, message: 'Please review the highlighted fields.', errors },
      { status: 400 }
    );
  }

  let reportSummary = null;
  if (reportId) {
    const rep = getBusinessReport(reportId, chatSessionId);
    if (!rep) {
      return Response.json(
        { ok: false, message: 'Referenced report does not belong to this session.' },
        { status: 403 }
      );
    }
    if (shareReport) {
      reportSummary = {
        reportId: rep.id,
        version: rep.version,
        title: rep.userEdits?.title || rep.report?.title || '',
        summary: rep.report?.summary || '',
        notes: rep.userEdits?.notes || '',
        priorities: rep.userEdits?.priorities || rep.report?.recommendations || [],
      };
    }
  }

  let transcriptExcerpt = '';
  if (shareTranscript) {
    const sessionData = getChatSessionById(chatSessionId);
    const msgs = Array.isArray(sessionData?.messages) ? sessionData.messages.slice(-8) : [];
    transcriptExcerpt = msgs
      .map((m) => `${m.role === 'user' ? 'Visitor' : 'Probo'}: ${String(m.visible_content || '').trim()}`)
      .join('\n')
      .slice(0, 2000);
  }

  const composedBrief = [
    briefInput ? `Brief: ${briefInput}` : '',
    reportSummary?.notes ? `Report notes: ${reportSummary.notes}` : '',
    transcriptExcerpt ? `Consented transcript:\n${transcriptExcerpt}` : '',
  ]
    .filter(Boolean)
    .join('\n\n')
    .slice(0, 4000);

  const requirements = {
    source: 'probo_chat_card',
    shareReport,
    shareTranscript,
    ...(reportSummary ? { report: reportSummary } : {}),
  };

  try {
    const committed = createConsentedAdvisorLead({
      submissionId,
      chatSessionId,
      name,
      email,
      phone: sms.number || phone,
      sms: { ...sms, source: reportId ? 'probo_report' : 'probo_chat_card', path: body?.pagePath },
      company,
      projectType: serviceSlug,
      brief: composedBrief,
      requirements,
      source: 'probo_chat_card',
      pagePath: cleanStr(body?.pagePath, 200),
      entryPath: body?.entryPath,
      offerId: body?.offerId,
      referrer: body?.referrer,
      hasClickId: body?.hasClickId === true,
      hasSocialClickId: body?.hasSocialClickId === true,
      visitorId: cleanStr(body?.visitorId, 128),
      sessionId: cleanStr(body?.sessionId, 128),
      utmSource: cleanStr(body?.utmSource, 120),
      utmMedium: cleanStr(body?.utmMedium, 120),
      utmCampaign: cleanStr(body?.utmCampaign, 160),
      deviceType: cleanStr(body?.deviceType, 32),
      shareReport,
      shareTranscript,
      marketingOptIn,
      privacyVersion: cleanStr(body?.privacyVersion, 64) || PRIVACY_VERSION,
    });

    if (!committed?.lead?.id) {
      return Response.json(
        { ok: false, message: 'Could not save your inquiry right now.' },
        { status: 503 }
      );
    }

    if (!committed.replayed) {
      // Only the explicitly submitted fields belong in an alert. Keep transcripts and reports in the CRM.
      await notifyNewLead({
        leadId: committed.lead.id,
        name, email, phone, company,
        projectType: committed.lead.service_slug,
        source: 'probo_chat_card',
        message: briefInput,
        pagePath: committed.lead.page_path,
        receivedAt: committed.lead.created_at,
      }, SITE.email);
    }

    return Response.json(
      {
        ok: true,
        leadId: committed.lead.id,
        consentId: committed.consent?.id ?? null,
        replayed: Boolean(committed.replayed),
        message: 'Inquiry logged for review by our team.',
      },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    if (err?.code === 'CONTACT_SUBMISSION_CONFLICT') {
      return Response.json(
        {
          ok: false,
          message: 'This submission identifier was already used with different details.',
        },
        { status: 409 }
      );
    }
    console.error('[probo-handoff-error]', err);
    return Response.json(
      { ok: false, message: 'Could not save your inquiry right now.' },
      { status: 503 }
    );
  }
}
