import { offers, publicPath, referrerOrigin, campaignTag } from './lead-context.js';
import { detectDeviceTier } from './device-tier.js';

export const VISITOR_STORAGE_KEY = 'pv_vid';
export const SESSION_STORAGE_KEY = 'pv_sid';
export const ATTRIBUTION_STORAGE_KEY = 'pv_attr';
const DEDUPE_STORAGE_KEY = 'pv_ev_dedupe_v1';

export const TRANSFORMATION_R1_EVENTS = [
  'business_goal_selected',
  'package_viewed',
  'package_cta_clicked',
  'case_study_opened',
  'calculator_started',
  'calculator_completed',
  'lead_submitted',
  'lead_failed',
];

export const TRANSFORMATION_R2_EVENTS = [
  'probo_opened',
  'probo_discovery_completed',
  'probo_recommendation_clicked',
  'probo_report_generated',
  'probo_handoff_started',
];

export const TRANSFORMATION_EVENT_TYPES = new Set([
  ...TRANSFORMATION_R1_EVENTS,
  ...TRANSFORMATION_R2_EVENTS,
]);

export const ANALYTICS_META_ALLOWLIST = new Set([
  'page',
  'goalId',
  'serviceId',
  'offerId',
  'packageId',
  'caseId',
  'toolId',
  'referralSource',
  'placement',
  'consentState',
  'horizonMonths',
  'currency',
  'status',
]);

const PROHIBITED_PII_KEYS = new Set([
  'email',
  'phone',
  'name',
  'company',
  'message',
  'transcript',
  'secret',
  'token',
]);

const EMAIL_LIKE_RE = /[^\s@]+@[^\s@]+\.[^\s@]{2,}/;
const memoryDedupeKeys = new Set();

const CRAWLER_UA_RE =
  /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|meta-externalagent|meta-externalfetcher|lighthouse|pagespeed|headlesschrome|phantomjs/i;

// A Facebook link identifier also appears on unpaid shares. Never retain the values.
const AD_CLICK_PARAMS = ['gclid', 'msclkid', 'ttclid', 'li_fat_id', 'wbraid', 'gbraid'];

let memoryVisitorId = '';
let memorySessionId = '';
let memoryAttribution = null;

function generateId(prefix) {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 16)
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
  return `${prefix}_${rand}`;
}

export function isCrawlerUserAgent(ua) {
  const target =
    typeof ua === 'string'
      ? ua
      : typeof navigator !== 'undefined' && typeof navigator.userAgent === 'string'
        ? navigator.userAgent
        : '';
  return Boolean(target && CRAWLER_UA_RE.test(target));
}

function getExternalReferrer() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return '';
  const raw = (document.referrer || '').trim();
  if (!raw) return '';
  try {
    const refUrl = new URL(raw);
    if (refUrl.origin === window.location.origin) return '';
  } catch { return ''; }
  return referrerOrigin(raw);
}

export function skipBrowserAnalytics() {
  if (typeof window === 'undefined') return true;
  // The loopback integration suite intercepts beacons and uses a fixture database.
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname);
  if (!loopback && (window.navigator?.webdriver === true || isCrawlerUserAgent())) return true;
  return getSessionAttribution().utmSource?.toLowerCase() === 'projekts_qa';
}

export function getSessionAttribution() {
  const empty = {
    entryPath: '/',
    referrer: '',
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
    utmTerm: '',
    utmContent: '',
    hasClickId: false,
    hasSocialClickId: false,
  };

  if (typeof window === 'undefined') return empty;

  let stored = null;
  try {
    const raw = window.sessionStorage?.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        stored = parsed;
      }
    }
  } catch {
    stored = memoryAttribution;
  }

  let searchParams = null;
  try {
    searchParams = new URLSearchParams(window.location.search || '');
  } catch {
    searchParams = null;
  }

  const urlUtmSource = campaignTag(searchParams?.get('utm_source'));
  const urlUtmMedium = campaignTag(searchParams?.get('utm_medium'));
  const urlUtmCampaign = campaignTag(searchParams?.get('utm_campaign'));
  const urlHasClickId = Boolean(
    searchParams && AD_CLICK_PARAMS.some((key) => searchParams.get(key)?.trim())
  );
  const urlHasSocialClickId = Boolean(searchParams?.get('fbclid')?.trim());
  const extReferrer = getExternalReferrer();

  if (stored) {
    // The old flag could mean an unpaid Facebook share. Only reuse typed evidence.
    if (typeof stored.hasSocialClickId !== 'boolean') {
      stored.hasClickId = false;
      stored.hasSocialClickId = false;
    }
    stored.entryPath = publicPath(stored.entryPath);
    stored.referrer = referrerOrigin(stored.referrer);
    for (const field of ['utmSource','utmMedium','utmCampaign']) stored[field]=campaignTag(stored[field]);
    delete stored.utmTerm;
    delete stored.utmContent;
    const needsEnrich =
      (!stored.utmSource && urlUtmSource) ||
      (!stored.utmMedium && urlUtmMedium) ||
      (!stored.utmCampaign && urlUtmCampaign) ||
      (!stored.referrer && extReferrer) ||
      (!stored.hasClickId && urlHasClickId) ||
      (!stored.hasSocialClickId && urlHasSocialClickId);

    if (!needsEnrich) {
      memoryAttribution = stored;
      return stored;
    }

    const enriched = {
      entryPath: stored.entryPath,
      referrer: stored.referrer || extReferrer,
      utmSource: stored.utmSource || urlUtmSource,
      utmMedium: stored.utmMedium || urlUtmMedium,
      utmCampaign: stored.utmCampaign || urlUtmCampaign,
      hasClickId: Boolean(stored.hasClickId || urlHasClickId),
      hasSocialClickId: Boolean(stored.hasSocialClickId || urlHasSocialClickId),
    };
    memoryAttribution = enriched;
    try {
      window.sessionStorage?.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(enriched));
    } catch {
      // Ignore storage write errors
    }
    return enriched;
  }

  const initial = {
    entryPath: publicPath(window.location.pathname),
    referrer: extReferrer,
    utmSource: urlUtmSource,
    utmMedium: urlUtmMedium,
    utmCampaign: urlUtmCampaign,
    hasClickId: urlHasClickId,
    hasSocialClickId: urlHasSocialClickId,
  };

  memoryAttribution = initial;
  try {
    window.sessionStorage?.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(initial));
  } catch {
    // Ignore storage write errors
  }
  return initial;
}

export function getClientTelemetryIds() {
  if (typeof window === 'undefined') {
    return { visitorId: '', sessionId: '' };
  }

  let visitorId = '';
  try {
    visitorId = (window.localStorage?.getItem(VISITOR_STORAGE_KEY) || '').trim();
    if (!visitorId) {
      visitorId = memoryVisitorId || generateId('v');
      window.localStorage?.setItem(VISITOR_STORAGE_KEY, visitorId);
    }
  } catch {
    visitorId = memoryVisitorId || generateId('v');
  }
  memoryVisitorId = visitorId;

  let sessionId = '';
  try {
    sessionId = (window.sessionStorage?.getItem(SESSION_STORAGE_KEY) || '').trim();
    if (!sessionId) {
      sessionId = memorySessionId || generateId('s');
      window.sessionStorage?.setItem(SESSION_STORAGE_KEY, sessionId);
    }
  } catch {
    sessionId = memorySessionId || generateId('s');
  }
  memorySessionId = sessionId;

  getSessionAttribution();

  return { visitorId, sessionId };
}

export function getClientDeviceContext() {
  if (typeof window === 'undefined') {
    return {
      deviceType: 'desktop',
      deviceTier: 'high',
      screenW: 0,
      timezone: '',
    };
  }

  const width = Math.round(window.innerWidth || window.screen?.width || 0);
  const coarse = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);

  let deviceType = 'desktop';
  if (width > 0 && width <= 768) {
    deviceType = 'mobile';
  } else if (width >= 769 && width <= 1024 && coarse) {
    deviceType = 'tablet';
  }

  const tierInfo = detectDeviceTier();
  const deviceTier =
    tierInfo?.tier === 'low' || tierInfo?.tier === 'mid' || tierInfo?.tier === 'high'
      ? tierInfo.tier
      : 'high';

  let timezone = '';
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timezone = '';
  }

  return {
    deviceType,
    deviceTier,
    screenW: width,
    timezone,
  };
}

export function sanitizeAnalyticsMeta(rawMeta) {
  let obj = rawMeta;
  if (typeof obj === 'string') {
    const trimmed = obj.trim();
    if (!trimmed) return {};
    try {
      obj = JSON.parse(trimmed);
    } catch {
      return {};
    }
  }
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
    return {};
  }

  const out = {};
  for (const [key, value] of Object.entries(obj)) {
    if (PROHIBITED_PII_KEYS.has(key.toLowerCase())) continue;
    if (!ANALYTICS_META_ALLOWLIST.has(key)) continue;
    if (value === null || value === undefined || value === '') continue;

    if (key === 'offerId' && (typeof value !== 'string' || !Object.hasOwn(offers,value))) continue;
    if (key === 'page') {
      const path=publicPath(value);
      if (path) out.page=path;
      continue;
    }
    if (key === 'horizonMonths') {
      const n = Number(value);
      if (Number.isFinite(n) && n > 0 && n <= 120) {
        out.horizonMonths = Math.round(n);
      }
      continue;
    }

    if (typeof value === 'boolean' || typeof value === 'number') {
      if (typeof value === 'number' && !Number.isFinite(value)) continue;
      out[key] = value;
      continue;
    }

    if (typeof value !== 'string') continue;
    let cleaned = value.trim().replace(/[\x00-\x1f\x7f<>"]/g, '');
    cleaned = cleaned.slice(0, 120);
    if (!cleaned || EMAIL_LIKE_RE.test(cleaned)) continue;

    out[key] = cleaned;
  }

  return out;
}

function hasSessionDedupeKey(dedupeKey) {
  if (!dedupeKey) return false;
  if (memoryDedupeKeys.has(dedupeKey)) return true;
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage?.getItem(DEDUPE_STORAGE_KEY);
    if (!raw) return false;
    const list = JSON.parse(raw);
    return Array.isArray(list) && list.includes(dedupeKey);
  } catch {
    return false;
  }
}

function recordSessionDedupeKey(dedupeKey) {
  if (!dedupeKey) return;
  memoryDedupeKeys.add(dedupeKey);
  if (typeof window === 'undefined') return;
  try {
    const raw = window.sessionStorage?.getItem(DEDUPE_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const next = Array.isArray(list) ? list : [];
    if (!next.includes(dedupeKey)) {
      next.push(dedupeKey);
      if (next.length > 200) next.shift();
      window.sessionStorage?.setItem(DEDUPE_STORAGE_KEY, JSON.stringify(next));
    }
  } catch {
    // Ignore storage quota or restricted-mode errors
  }
}

// Consent-safe analytics helper: dispatches a local CustomEvent and forwards only to already-loaded first-party/owner tags.
export function trackEvent(eventName, payload = {}) {
  if (typeof window === 'undefined' || !eventName) return false;

  const normalizedName = String(eventName);
  const rawPayload = payload && typeof payload === 'object' ? payload : {};
  const safePayload = TRANSFORMATION_EVENT_TYPES.has(normalizedName)
    ? sanitizeAnalyticsMeta(rawPayload)
    : rawPayload;
  const detail = {
    event: normalizedName,
    ...safePayload,
    timestamp: Date.now(),
  };

  try {
    window.dispatchEvent(new CustomEvent('projekts:analytics', { detail }));
  } catch {
    // Ignore CustomEvent errors in restricted environments
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', detail.event, safePayload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(detail);
    }

    if (typeof window.fbq === 'function') {
      window.fbq('trackCustom', detail.event, safePayload);
    }
  } catch {
    // Never let analytics hooks break UI interactions
  }

  return true;
}

export function trackTransformationEvent(eventType, meta = {}, options = {}) {
  if (typeof eventType !== 'string' || !TRANSFORMATION_EVENT_TYPES.has(eventType)) {
    return false;
  }

  const sanitizedMeta = sanitizeAnalyticsMeta(meta);
  const dedupeKey =
    typeof options?.dedupeKey === 'string' && options.dedupeKey.trim()
      ? options.dedupeKey.trim().slice(0, 160)
      : options?.dedupe
        ? `${eventType}:${sanitizedMeta.page || ''}:${sanitizedMeta.packageId || sanitizedMeta.goalId || sanitizedMeta.serviceId || sanitizedMeta.caseId || sanitizedMeta.toolId || ''}`
        : '';

  if (dedupeKey && hasSessionDedupeKey(dedupeKey)) {
    return false;
  }

  const sent = trackEvent(eventType, sanitizedMeta);
  if (sent && dedupeKey) {
    recordSessionDedupeKey(dedupeKey);
  }
  return sent;
}

export default trackEvent;
