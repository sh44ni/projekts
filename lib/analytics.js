import { detectDeviceTier } from './device-tier.js';

export const VISITOR_STORAGE_KEY = 'pv_vid';
export const SESSION_STORAGE_KEY = 'pv_sid';
export const ATTRIBUTION_STORAGE_KEY = 'pv_attr';

const CRAWLER_UA_RE =
  /bot|crawler|spider|slurp|bingpreview|facebookexternalhit|lighthouse|chrome-lighthouse|pagespeed/i;

const CLICK_ID_PARAMS = ['gclid', 'fbclid', 'msclkid', 'ttclid', 'li_fat_id', 'wbraid', 'gbraid'];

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
  } catch {
    // Keep non-standard referrer string if parse fails
  }
  return raw.slice(0, 500);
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

  const urlUtmSource = (searchParams?.get('utm_source') || '').trim().slice(0, 120);
  const urlUtmMedium = (searchParams?.get('utm_medium') || '').trim().slice(0, 120);
  const urlUtmCampaign = (searchParams?.get('utm_campaign') || '').trim().slice(0, 160);
  const urlUtmTerm = (searchParams?.get('utm_term') || '').trim().slice(0, 160);
  const urlUtmContent = (searchParams?.get('utm_content') || '').trim().slice(0, 160);
  const urlHasClickId = Boolean(
    searchParams && CLICK_ID_PARAMS.some((key) => Boolean(searchParams.get(key)))
  );
  const extReferrer = getExternalReferrer();

  if (stored) {
    const needsEnrich =
      (!stored.utmSource && urlUtmSource) ||
      (!stored.utmMedium && urlUtmMedium) ||
      (!stored.utmCampaign && urlUtmCampaign) ||
      (!stored.referrer && extReferrer) ||
      (!stored.hasClickId && urlHasClickId);

    if (!needsEnrich) {
      memoryAttribution = stored;
      return stored;
    }

    const enriched = {
      entryPath: stored.entryPath || window.location.pathname || '/',
      referrer: stored.referrer || extReferrer,
      utmSource: stored.utmSource || urlUtmSource,
      utmMedium: stored.utmMedium || urlUtmMedium,
      utmCampaign: stored.utmCampaign || urlUtmCampaign,
      utmTerm: stored.utmTerm || urlUtmTerm,
      utmContent: stored.utmContent || urlUtmContent,
      hasClickId: Boolean(stored.hasClickId || urlHasClickId),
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
    entryPath: window.location.pathname || '/',
    referrer: extReferrer,
    utmSource: urlUtmSource,
    utmMedium: urlUtmMedium,
    utmCampaign: urlUtmCampaign,
    utmTerm: urlUtmTerm,
    utmContent: urlUtmContent,
    hasClickId: urlHasClickId,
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

// Consent-safe analytics helper: dispatches a local CustomEvent and forwards only to already-loaded first-party/owner tags.
export function trackEvent(eventName, payload = {}) {
  if (typeof window === 'undefined' || !eventName) return false;

  const safePayload = payload && typeof payload === 'object' ? payload : {};
  const detail = {
    event: String(eventName),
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

export default trackEvent;
