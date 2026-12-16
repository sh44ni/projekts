import { NextResponse } from 'next/server';
import { createHash } from 'node:crypto';
import { SERVICES } from '../../../../../content/services';
import { SITE } from '../../../../../content/site';
import { publicPath, validOffer } from '../../../../../lib/lead-context.js';
import { createContactLeadOnce, recordNotificationFailure } from '../../../../../lib/crm-db.js';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;

// shortcut: in-memory rate-limit map resets on serverless cold start, upgrade to Redis/Upstash when scaling across multiple instances
const ipRequestLog = new Map();

const GOAL_TO_SERVICE_MAP = {
  'get-online': 'web-application-development',
  'grow-online': 'search-engine-optimization',
  'work-smarter': 'custom-software-development',
  'own-more-spend-less': 'custom-software-development',
};

const ALLOWED_PROJECT_TYPES = new Set([
  ...SERVICES.map((s) => s.slug),
  ...SERVICES.map((s) => s.title.toLowerCase()),
  ...Object.keys(GOAL_TO_SERVICE_MAP),
  'search-engine-optimization',
  'paid-advertising',
  'seo',
  'paid-ads',
  'growth-marketing',
  'other',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function getHeaderCountry(request) {
  const candidates = [
    request.headers.get('x-vercel-ip-country'),
    request.headers.get('cf-ipcountry'),
    request.headers.get('x-country-code'),
  ];
  for (const raw of candidates) {
    if (typeof raw === 'string') {
      const code = raw.trim().toUpperCase();
      if (code.length >= 2 && code.length <= 3 && code !== 'XX' && code !== 'T1' && code !== 'ZZ') {
        return code;
      }
    }
  }
  return '';
}

function cleanField(val, maxLen = 255) {
  if (typeof val !== 'string') return '';
  const trimmed = val.trim();
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = ipRequestLog.get(ip) || [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequestLog.set(ip, recent);
  return false;
}

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        message: `Too many requests from this connection. Please wait a few minutes or email us directly at ${SITE.email}.`,
      },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: 'Invalid request payload. Please check your entries and try again.',
        errors: { form: 'Invalid JSON request body.' },
      },
      { status: 400 }
    );
  }

  const honeypot =
    typeof body?.companyWebsite === 'string' ? body.companyWebsite.trim() : '';

  if (honeypot.length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const rawName = typeof body?.name === 'string' ? body.name.trim() : '';
  const rawEmail = typeof body?.email === 'string' ? body.email.trim() : '';
  const rawPhone = cleanField(body?.phone, 60);
  const rawCompany = cleanField(body?.company, 160);
  const rawBusinessWebsite = cleanField(body?.businessWebsite, 300);
  const rawGoal = typeof body?.goal === 'string' ? body.goal.trim().toLowerCase() : '';
  const validGoal = Object.hasOwn(GOAL_TO_SERVICE_MAP, rawGoal) ? rawGoal : '';
  const rawProjectType = typeof body?.projectType === 'string' ? body.projectType.trim() : '';
  const rawMessage = typeof body?.message === 'string' ? body.message.trim() : '';

  const errors = {};
  const submissionId = typeof body?.submissionId === 'string' ? body.submissionId : '';
  if (submissionId && !/^[A-Za-z0-9_-]{8,128}$/.test(submissionId)) errors.submissionId = 'Invalid submission identifier.';

  if (rawName.length < 2 || rawName.length > 120) {
    errors.name = 'Please enter your name (between 2 and 120 characters).';
  }

  if (!rawEmail || rawEmail.length > 254 || !EMAIL_REGEX.test(rawEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (rawGoal && !validGoal) {
    errors.goal = 'Please select a valid business goal.';
  }

  const normalizedType = rawProjectType.toLowerCase();
  let resolvedProjectType = '';
  if (rawProjectType) {
    if (!ALLOWED_PROJECT_TYPES.has(normalizedType)) {
      errors.projectType = 'Please select a project type from the list.';
    } else {
      resolvedProjectType = GOAL_TO_SERVICE_MAP[normalizedType] || rawProjectType;
    }
  } else if (validGoal) {
    resolvedProjectType = GOAL_TO_SERVICE_MAP[validGoal];
  } else {
    errors.projectType = 'Please select a project type from the list.';
  }

  const resolvedGoal =
    validGoal || (Object.hasOwn(GOAL_TO_SERVICE_MAP, normalizedType) ? normalizedType : '');

  if (rawMessage.length > 4000) {
    errors.message = 'Please keep your project note under 4,000 characters.';
  }

  if (typeof body?.phone === 'string' && body.phone.trim().length > 60) {
    errors.phone = 'Please keep your phone number under 60 characters.';
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        message: 'Please review the highlighted fields and try again.',
        errors,
      },
      { status: 400 }
    );
  }

  const attrObj =
    body?.attribution && typeof body.attribution === 'object' ? body.attribution : null;

  const source = body?.source === 'probo_chat_card' ? 'probo_chat_card' : 'contact_form';
  const chatSessionId = cleanField(body?.chatSessionId ?? body?.chat_session_id, 128);
  const visitorId = cleanField(body?.visitorId ?? body?.visitor_id, 128);
  const sessionId = cleanField(body?.sessionId ?? body?.session_id, 128);
  const pagePath = publicPath(body?.pagePath ?? body?.page_path) || '';
  const offerId = validOffer(body?.offerId, resolvedProjectType);
  const referrer = cleanField(body?.referrer || attrObj?.referrer, 500);
  const utmSource = cleanField(body?.utmSource || attrObj?.utmSource, 120);
  const utmMedium = cleanField(body?.utmMedium || attrObj?.utmMedium, 120);
  const utmCampaign = cleanField(body?.utmCampaign || attrObj?.utmCampaign, 160);
  const hasClickId = Boolean(body?.hasClickId ?? attrObj?.hasClickId);
  const deviceType = cleanField(body?.deviceType, 32).toLowerCase();
  const deviceTier = cleanField(body?.deviceTier, 32).toLowerCase();
  const requirementsSummary = cleanField(body?.requirementsSummary, 2500);
  const country = getHeaderCountry(request) || cleanField(body?.country, 80);
  const receivedAt = new Date().toISOString();

  const requirementsObj =
    body?.requirements && typeof body.requirements === 'object' && !Array.isArray(body.requirements)
      ? { ...body.requirements }
      : typeof body?.requirements === 'string' && body.requirements.trim()
        ? { note: body.requirements.trim().slice(0, 1000) }
        : {};
  if (requirementsSummary) {
    requirementsObj.summary = requirementsSummary;
    requirementsObj.source = source;
  }
  if (rawBusinessWebsite) {
    requirementsObj.businessWebsite = rawBusinessWebsite;
  }
  if (resolvedGoal) {
    requirementsObj.goal = resolvedGoal;
  }
  const requirementsPayload =
    Object.keys(requirementsObj).length > 0 ? requirementsObj : undefined;

  // Save before acknowledging the inquiry or attempting optional delivery.
  let savedLead = null;
  try {
    const accepted = createContactLeadOnce({
      createdAt: receivedAt,
      name: rawName,
      email: rawEmail,
      phone: rawPhone,
      company: rawCompany,
      projectType: resolvedProjectType,
      source,
      brief: rawMessage || requirementsSummary,
      requirements: requirementsPayload,
      pagePath,
      entryPath: publicPath(body?.entryPath),
      offerId,
      referrer,
      utmSource,
      utmMedium,
      utmCampaign,
      hasClickId,
      deviceType: deviceType || undefined,
      deviceTier: deviceTier || undefined,
      country,
      visitorId,
      sessionId,
      chatSessionId,
    }, submissionId, createHash('sha256').update(JSON.stringify([rawName, rawEmail.toLowerCase(), rawPhone, rawCompany, rawBusinessWebsite, resolvedGoal, resolvedProjectType, rawMessage, requirementsSummary, source, ...(offerId ? [offerId] : [])])).digest('hex'));
    savedLead = accepted.lead;
    if (accepted.replayed) return NextResponse.json({ ok: true, leadId: savedLead?.id, replayed: true });
  } catch (dbErr) {
    if (dbErr.code === 'CONTACT_SUBMISSION_CONFLICT') return NextResponse.json({ ok: false, message: 'This request identifier belongs to different details. Please start a new inquiry.' }, { status: 409 });
    console.error('[contact-crm-db-error]', dbErr);
    return NextResponse.json({ ok: false, message: `We could not save your inquiry. Please retry or email ${SITE.email}.` }, { status: 503 });
  }

  const submission = {
    leadId: savedLead?.id ?? null,
    name: rawName,
    email: rawEmail,
    phone: rawPhone || undefined,
    company: rawCompany || undefined,
    businessWebsite: rawBusinessWebsite || undefined,
    goal: resolvedGoal || undefined,
    projectType: resolvedProjectType,
    source,
    message: rawMessage,
    pagePath,
    receivedAt,
  };

  // CONFIRM: Configure CONTACT_WEBHOOK_URL or RESEND_API_KEY in production environment variables to route form submissions to info@projektsvision.com.
  try {
    if (process.env.CONTACT_WEBHOOK_URL) {
      const webhookResponse = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submission),
      });
      if (!webhookResponse.ok) {
        throw new Error(`Webhook responded with status ${webhookResponse.status}`);
      }
    } else if (process.env.RESEND_API_KEY) {
      const resendResponse = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || 'Projekts Vision <onboarding@resend.dev>',
          to: [SITE.email],
          reply_to: submission.email,
          subject: `New project inquiry (${submission.projectType}) from ${submission.name}`,
          text: [
            `Name: ${submission.name}`,
            `Email: ${submission.email}`,
            submission.phone ? `Phone: ${submission.phone}` : null,
            submission.company ? `Company: ${submission.company}` : null,
            submission.businessWebsite ? `Website: ${submission.businessWebsite}` : null,
            submission.goal ? `Business goal: ${submission.goal}` : null,
            `Project type: ${submission.projectType}`,
            `Source: ${submission.source}`,
            `Page: ${submission.pagePath}`,
            `Received at: ${submission.receivedAt}`,
            '',
            submission.message || '(No additional project note provided)',
          ]
            .filter((line) => line !== null)
            .join('\n'),
        }),
      });
      if (!resendResponse.ok) {
        throw new Error(`Resend responded with status ${resendResponse.status}`);
      }
    } else {
      console.info('[contact-intake]', JSON.stringify({ leadId: savedLead?.id, projectType: resolvedProjectType, goal: resolvedGoal || undefined, receivedAt }));
    }
  } catch (err) {
    if (savedLead?.id) recordNotificationFailure(savedLead.id);
    console.error('[contact-intake-error] delivery failed');
    if (!savedLead?.id) {
      return NextResponse.json(
        {
          ok: false,
          message: `We could not deliver your note right now. Please email us directly at ${SITE.email}.`,
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      leadId: savedLead?.id ?? null,
      message: 'Thanks, we received your note and will reply by email.',
    },
    { status: 200 }
  );
}
