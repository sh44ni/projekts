import { NextResponse } from 'next/server';
import { sanitizeAnalyticsMeta } from '../../../../../../lib/analytics.js';
import { recordAnalyticsBatch } from '../../../../../../lib/crm-db.js';

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 150;
const MAX_BODY_CHARS = 65536;

// shortcut: in-memory per-IP beacon bucket resets on process restart, move to shared edge rate-limiter when horizontally scaled
const ipBeaconLog = new Map();

const CRAWLER_UA_RE =
  /bot|spider|crawl|slurp|bingpreview|facebookexternalhit|lighthouse|chrome-lighthouse|pagespeed/i;

const TIMEZONE_COUNTRY_MAP = {
  'asia/muscat': 'OM',
  'asia/dubai': 'AE',
  'asia/riyadh': 'SA',
  'asia/qatar': 'QA',
  'asia/kuwait': 'KW',
  'asia/bahrain': 'BH',
  'asia/karachi': 'PK',
  'asia/kolkata': 'IN',
  'asia/calcutta': 'IN',
  'asia/dhaka': 'BD',
  'asia/singapore': 'SG',
  'asia/tokyo': 'JP',
  'europe/london': 'GB',
  'europe/dublin': 'IE',
  'europe/berlin': 'DE',
  'europe/paris': 'FR',
  'europe/amsterdam': 'NL',
  'europe/madrid': 'ES',
  'europe/rome': 'IT',
  'europe/zurich': 'CH',
};

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  if (ipBeaconLog.size > 2000) {
    for (const [k, list] of ipBeaconLog.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
      if (fresh.length === 0) ipBeaconLog.delete(k);
      else ipBeaconLog.set(k, fresh);
    }
  }

  const timestamps = ipBeaconLog.get(ip) || [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBeaconLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipBeaconLog.set(ip, recent);
  return false;
}

export function parseUserAgent(uaRaw) {
  const ua = typeof uaRaw === 'string' ? uaRaw : '';
  if (!ua) {
    return { os: 'Other', browser: 'Other' };
  }

  let os = 'Other';
  if (/android/i.test(ua)) {
    os = 'Android';
  } else if (/iphone|ipad|ipod|ios/i.test(ua)) {
    os = 'iOS';
  } else if (/windows nt|windows/i.test(ua)) {
    os = 'Windows';
  } else if (/macintosh|mac os x/i.test(ua)) {
    os = 'macOS';
  } else if (/linux|x11|cros/i.test(ua)) {
    os = 'Linux';
  }

  let browser = 'Other';
  if (/edg\/|edga\/|edgios\/|edge\//i.test(ua)) {
    browser = 'Edge';
  } else if (/firefox\/|fxios\//i.test(ua)) {
    browser = 'Firefox';
  } else if (/opr\/|opera/i.test(ua)) {
    browser = 'Other';
  } else if (/chrome\/|crios\/|chromium\//i.test(ua)) {
    browser = 'Chrome';
  } else if (/safari\//i.test(ua)) {
    browser = 'Safari';
  }

  return { os, browser };
}

export function resolveCountry(request, timezone = '', explicitCountry = '') {
  const headerCandidates = [
    request.headers.get('x-vercel-ip-country'),
    request.headers.get('cf-ipcountry'),
    request.headers.get('x-country-code'),
    request.headers.get('x-appengine-country'),
  ];

  for (const raw of headerCandidates) {
    if (typeof raw === 'string') {
      const code = raw.trim().toUpperCase();
      if (
        code.length >= 2 &&
        code.length <= 3 &&
        code !== 'XX' &&
        code !== 'T1' &&
        code !== 'ZZ' &&
        code !== 'UNK'
      ) {
        return code;
      }
    }
  }

  if (typeof explicitCountry === 'string') {
    const cleaned = explicitCountry.trim();
    if (cleaned && cleaned.toLowerCase() !== 'unknown') {
      return cleaned.slice(0, 80);
    }
  }

  const tz = typeof timezone === 'string' ? timezone.trim().toLowerCase() : '';
  if (tz) {
    if (TIMEZONE_COUNTRY_MAP[tz]) {
      return TIMEZONE_COUNTRY_MAP[tz];
    }
    if (tz.startsWith('australia/')) return 'AU';
    if (tz.startsWith('america/')) return 'Americas';
    if (tz.startsWith('europe/')) return 'Europe';
    if (tz.startsWith('asia/')) return 'Asia';
    if (tz.startsWith('africa/')) return 'Africa';
    if (tz.startsWith('pacific/')) return 'Oceania';
  }

  return 'Unknown';
}

export async function POST(request) {
  const ua = request.headers.get('user-agent') || '';
  if (ua && CRAWLER_UA_RE.test(ua)) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
  }

  let body = null;
  try {
    const rawText = await request.text();
    if (!rawText || rawText.length > MAX_BODY_CHARS) {
      return NextResponse.json({ ok: false, skipped: true }, { status: 400 });
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, skipped: true }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ ok: false, skipped: true }, { status: 400 });
  }

  const rawMeta =
    body.sessionMeta && typeof body.sessionMeta === 'object' ? body.sessionMeta : body;

  const entryCheck = String(rawMeta.entryPath ?? rawMeta.path ?? '').trim();
  if (entryCheck.startsWith('/crm')) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
  }

  let rawEvents = [];
  if (Array.isArray(body.events)) {
    rawEvents = body.events;
  } else if (body.event_type || body.eventType || body.type || body.event || body.path) {
    rawEvents = [
      {
        ...body,
        event_type: body.event_type ?? body.eventType ?? body.type ?? body.event ?? 'pageview',
      },
    ];
  }

  const filteredEvents = rawEvents
    .filter((ev) => {
      if (!ev || typeof ev !== 'object') return false;
      const p = String(ev.path ?? ev.pathname ?? '').trim();
      return !p.startsWith('/crm');
    })
    .map((ev) => {
      const sanitizedMeta = sanitizeAnalyticsMeta(ev.meta_json ?? ev.meta);
      const cleanPath = String(ev.path ?? ev.pathname ?? '/').split(/[?#]/)[0].slice(0, 200);
      const { meta_json: _ignored, ...rest } = ev;
      return {
        ...rest,
        path: cleanPath || '/',
        meta: sanitizedMeta,
      };
    });

  if (rawEvents.length > 0 && filteredEvents.length === 0) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 200 });
  }

  const visitorId =
    typeof body.visitorId === 'string'
      ? body.visitorId
      : typeof rawMeta.visitorId === 'string'
        ? rawMeta.visitorId
        : '';
  const sessionId =
    typeof body.sessionId === 'string'
      ? body.sessionId
      : typeof rawMeta.sessionId === 'string'
        ? rawMeta.sessionId
        : '';

  if (!sessionId.trim() && !visitorId.trim()) {
    return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
  }

  const { os, browser } = parseUserAgent(ua);
  const timezone = typeof rawMeta.timezone === 'string' ? rawMeta.timezone.trim() : '';
  const country = resolveCountry(request, timezone, rawMeta.country);

  const enrichedMeta = {
    ...rawMeta,
    os: rawMeta.os && rawMeta.os !== 'Other' ? rawMeta.os : os,
    browser: rawMeta.browser && rawMeta.browser !== 'Other' ? rawMeta.browser : browser,
    country,
    timezone,
  };

  try {
    const result = recordAnalyticsBatch({
      visitorId: visitorId || sessionId,
      sessionId: sessionId || visitorId,
      sessionMeta: enrichedMeta,
      events: filteredEvents,
    });

    return NextResponse.json(
      {
        ok: Boolean(result?.ok),
        sessionId: result?.sessionId || '',
        insertedEvents: result?.insertedEvents || 0,
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('[analytics-collect-error]', err);
    return NextResponse.json({ ok: false, skipped: true }, { status: 200 });
  }
}
