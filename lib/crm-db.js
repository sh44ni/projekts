import { assignIntake, reconcileIntake } from './crm/acquisition.js';
import { publicPath, referrerOrigin, validOffer, offers, campaignTag } from './lead-context.js';
import { DatabaseSync } from 'node:sqlite';
import { createHash, randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { applyCrmMigrations } from './crm/schema.js';
import { recordSmsChoice } from './crm/sms-events.js';

const GLOBAL_DB_KEY = '__pvCrmSqliteState';

export const ALLOWED_SERVICE_SLUGS = new Set([
  'custom-software-development',
  'web-application-development',
  'mobile-app-development',
  'mvp-development',
  'ai-automation',
  'product-design',
  'search-engine-optimization',
  'paid-advertising',
  'apple-google-wallet-development',
  'nextjs-seo-audit',
  'other',
]);

const SERVICE_ALIAS_MAP = new Map([
  ['custom software development', 'custom-software-development'],
  ['software', 'custom-software-development'],
  ['web application development', 'web-application-development'],
  ['web-app', 'web-application-development'],
  ['mobile app development', 'mobile-app-development'],
  ['mobile', 'mobile-app-development'],
  ['mvp development for startups', 'mvp-development'],
  ['mvp development', 'mvp-development'],
  ['mvp', 'mvp-development'],
  ['ai automation', 'ai-automation'],
  ['ai', 'ai-automation'],
  ['product design (ui/ux)', 'product-design'],
  ['product design', 'product-design'],
  ['design', 'product-design'],
  ['search engine optimization (seo)', 'search-engine-optimization'],
  ['search engine optimization', 'search-engine-optimization'],
  ['seo', 'search-engine-optimization'],
  ['paid advertising — google ads & meta ads', 'paid-advertising'],
  ['paid advertising - google ads & meta ads', 'paid-advertising'],
  ['paid advertising', 'paid-advertising'],
  ['paid-ads', 'paid-advertising'],
  ['growth-marketing', 'paid-advertising'],
  ['combined roadmap / other', 'other'],
]);

export const LEAD_SOURCES = new Set([
  'contact_form',
  'probo_chat_card',
  'probo_chat_inline',
  'manual',
]);

export const LEAD_STATUSES = new Set([
  'new',
  'contacted',
  'scoping',
  'proposal',
  'won',
  'lost',
]);

export const LEAD_PRIORITIES = new Set(['hot', 'warm', 'normal']);

export const CHAT_STATUSES = new Set([
  'browsing',
  'scoping',
  'high_intent',
  'converted',
]);

export const CANONICAL_CHANNELS = [
  'Direct',
  'Organic Search',
  'Paid Ads',
  'Social',
  'Referral',
];

const CHANNEL_SET = new Set(CANONICAL_CHANNELS);

const INTENT_EVENT_TYPES = new Set([
  'cta_click',
  'contact_focus',
  'chat_open',
  'probo_chat_lead_submit',
  'lead_submitted',
  'business_goal_selected',
  'package_cta_clicked',
  'calculator_started',
  'probo_opened',
  'probo_recommendation_clicked',
  'probo_handoff_started',
]);

const SCOPED_EVENT_TYPES = new Set([
  'chat_scoped',
  'brief_typed',
  'lead_submitted',
  'calculator_completed',
  'probo_discovery_completed',
  'probo_report_generated',
  'probo_handoff_started',
]);

const MAX_BEACON_ENGAGED_MS = 10 * 60 * 1000;
const DAY_MS = 24 * 3600 * 1000;
const HOUR_MS = 3600 * 1000;

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  company TEXT NOT NULL DEFAULT '',
  service_slug TEXT NOT NULL DEFAULT 'other',
  source TEXT NOT NULL DEFAULT 'contact_form',
  status TEXT NOT NULL DEFAULT 'new',
  priority TEXT NOT NULL DEFAULT 'warm',
  owner TEXT NOT NULL DEFAULT '',
  estimated_value REAL,
  brief TEXT NOT NULL DEFAULT '',
  requirements_json TEXT NOT NULL DEFAULT '{}',
  notes TEXT NOT NULL DEFAULT '',
  page_path TEXT NOT NULL DEFAULT '/',
  referrer TEXT NOT NULL DEFAULT '',
  channel TEXT NOT NULL DEFAULT 'Direct',
  utm_source TEXT NOT NULL DEFAULT '',
  utm_medium TEXT NOT NULL DEFAULT '',
  utm_campaign TEXT NOT NULL DEFAULT '',
  device_type TEXT NOT NULL DEFAULT 'desktop',
  device_tier TEXT NOT NULL DEFAULT 'high',
  country TEXT NOT NULL DEFAULT '',
  visitor_id TEXT NOT NULL DEFAULT '',
  session_id TEXT NOT NULL DEFAULT '',
  chat_session_id TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_source ON leads(source);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_chat_session_id ON leads(chat_session_id);

CREATE TABLE IF NOT EXISTS analytics_sessions (
  session_id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL,
  started_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  entry_path TEXT NOT NULL DEFAULT '/',
  exit_path TEXT NOT NULL DEFAULT '/',
  referrer TEXT NOT NULL DEFAULT '',
  channel TEXT NOT NULL DEFAULT 'Direct',
  utm_source TEXT NOT NULL DEFAULT '',
  utm_medium TEXT NOT NULL DEFAULT '',
  utm_campaign TEXT NOT NULL DEFAULT '',
  utm_term TEXT NOT NULL DEFAULT '',
  utm_content TEXT NOT NULL DEFAULT '',
  device_type TEXT NOT NULL DEFAULT 'desktop',
  device_tier TEXT NOT NULL DEFAULT 'high',
  os TEXT NOT NULL DEFAULT 'Other',
  browser TEXT NOT NULL DEFAULT 'Other',
  screen_w INTEGER NOT NULL DEFAULT 0,
  country TEXT NOT NULL DEFAULT 'Unknown',
  timezone TEXT NOT NULL DEFAULT '',
  pageviews INTEGER NOT NULL DEFAULT 0,
  events_count INTEGER NOT NULL DEFAULT 0,
  engaged_ms INTEGER NOT NULL DEFAULT 0,
  max_scroll_pct INTEGER NOT NULL DEFAULT 0,
  has_intent INTEGER NOT NULL DEFAULT 0,
  has_scoped INTEGER NOT NULL DEFAULT 0,
  opened_chat INTEGER NOT NULL DEFAULT 0,
  converted_lead INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_analytics_sessions_started_at ON analytics_sessions(started_at);
CREATE INDEX IF NOT EXISTS idx_analytics_sessions_visitor_id ON analytics_sessions(visitor_id);
CREATE INDEX IF NOT EXISTS idx_analytics_sessions_channel ON analytics_sessions(channel);
CREATE INDEX IF NOT EXISTS idx_analytics_sessions_entry_path ON analytics_sessions(entry_path);

-- Reviewed automation only. Keep the original session and event stream intact.
CREATE TABLE IF NOT EXISTS analytics_session_exclusions (
  session_id TEXT NOT NULL PRIMARY KEY REFERENCES analytics_sessions(session_id) ON DELETE CASCADE,
  reason TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS analytics_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  session_id TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  event_type TEXT NOT NULL,
  path TEXT NOT NULL DEFAULT '/',
  referrer TEXT NOT NULL DEFAULT '',
  scroll_pct INTEGER NOT NULL DEFAULT 0,
  duration_ms INTEGER NOT NULL DEFAULT 0,
  meta_json TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS idx_analytics_events_created_at ON analytics_events(created_at);
CREATE INDEX IF NOT EXISTS idx_analytics_events_session_id ON analytics_events(session_id);
CREATE INDEX IF NOT EXISTS idx_analytics_events_event_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_events_path ON analytics_events(path);

CREATE TABLE IF NOT EXISTS chat_sessions (
  id TEXT PRIMARY KEY,
  visitor_id TEXT NOT NULL DEFAULT '',
  analytics_session_id TEXT NOT NULL DEFAULT '',
  started_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  entry_path TEXT NOT NULL DEFAULT '/',
  last_path TEXT NOT NULL DEFAULT '/',
  user_turns INTEGER NOT NULL DEFAULT 0,
  assistant_turns INTEGER NOT NULL DEFAULT 0,
  lead_id INTEGER,
  status TEXT NOT NULL DEFAULT 'browsing',
  intent_score INTEGER NOT NULL DEFAULT 10,
  detected_service TEXT NOT NULL DEFAULT 'other',
  extracted_requirements TEXT NOT NULL DEFAULT '',
  extracted_name TEXT NOT NULL DEFAULT '',
  extracted_email TEXT NOT NULL DEFAULT '',
  extracted_phone TEXT NOT NULL DEFAULT '',
  device_type TEXT NOT NULL DEFAULT 'desktop',
  country TEXT NOT NULL DEFAULT '',
  utm_source TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_started_at ON chat_sessions(started_at);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_updated_at ON chat_sessions(updated_at);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_status ON chat_sessions(status);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_lead_id ON chat_sessions(lead_id);

CREATE TABLE IF NOT EXISTS chat_messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  chat_session_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  role TEXT NOT NULL,
  visible_content TEXT NOT NULL,
  raw_tag TEXT NOT NULL DEFAULT '',
  latency_ms INTEGER NOT NULL DEFAULT 0,
  approx_tokens INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id_id ON chat_messages(chat_session_id, id);

CREATE TABLE IF NOT EXISTS chat_profiles (
  chat_session_id TEXT PRIMARY KEY,
  session_secret_hash TEXT NOT NULL,
  profile_json TEXT NOT NULL DEFAULT '{}',
  updated_at TEXT NOT NULL,
  expires_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_chat_profiles_expires_at ON chat_profiles(expires_at);

CREATE TABLE IF NOT EXISTS business_reports (
  id TEXT PRIMARY KEY,
  chat_session_id TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  report_json TEXT NOT NULL,
  user_edits_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_business_reports_chat_session ON business_reports(chat_session_id, version);

CREATE TABLE IF NOT EXISTS lead_consents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  lead_id INTEGER NOT NULL,
  chat_session_id TEXT NOT NULL,
  submission_id TEXT UNIQUE NOT NULL,
  share_report INTEGER NOT NULL DEFAULT 0,
  share_transcript INTEGER NOT NULL DEFAULT 0,
  marketing_opt_in INTEGER NOT NULL DEFAULT 0,
  privacy_version TEXT NOT NULL,
  consented_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_lead_consents_lead_id ON lead_consents(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_consents_chat_session ON lead_consents(chat_session_id);
`;

function resolveDbPath() {
  const configured = typeof process.env.CRM_DB_PATH === 'string' ? process.env.CRM_DB_PATH.trim() : '';
  return configured
    ? path.resolve(configured)
    : path.join(process.cwd(), 'data', 'crm.sqlite');
}

// shortcut: single-node local SQLite WAL file on disk, migrate to managed Postgres when running multi-region or ephemeral serverless instances
export function getCrmDb() {
  const targetPath = resolveDbPath();
  const current = globalThis[GLOBAL_DB_KEY];

  if (current?.db && current.dbPath === targetPath && current.open) {
    return current.db;
  }

  if (current?.db && current.open) {
    try {
      current.db.close();
    } catch {
      // Ignore already-closed handle
    }
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  const db = new DatabaseSync(targetPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = FULL;
    PRAGMA busy_timeout = 5000;
    PRAGMA foreign_keys = ON;
  `);
  db.exec(SCHEMA_SQL);
  applyCrmMigrations(db);

  globalThis[GLOBAL_DB_KEY] = {
    db,
    dbPath: targetPath,
    open: true,
    txDepth: 0,
  };
  return db;
}

export function closeCrmDb() {
  const current = globalThis[GLOBAL_DB_KEY];
  if (current?.db && current.open) {
    try {
      current.db.close();
    } catch {
      // Ignore close errors
    }
    current.open = false;
  }
  globalThis[GLOBAL_DB_KEY] = null;
}

export { withTransaction as withCrmTransaction };

function withTransaction(fn) {
  const db = getCrmDb();
  const state = globalThis[GLOBAL_DB_KEY];
  const depth = state.txDepth || 0;
  const spName = `sp_crm_${depth}`;

  if (depth === 0) {
    db.exec('BEGIN IMMEDIATE');
  } else {
    db.exec(`SAVEPOINT ${spName}`);
  }
  state.txDepth = depth + 1;

  try {
    const result = fn(db);
    state.txDepth = depth;
    if (depth === 0) {
      db.exec('COMMIT');
    } else {
      db.exec(`RELEASE SAVEPOINT ${spName}`);
    }
    return result;
  } catch (err) {
    state.txDepth = depth;
    try {
      if (depth === 0) {
        db.exec('ROLLBACK');
      } else {
        db.exec(`ROLLBACK TO SAVEPOINT ${spName}`);
        db.exec(`RELEASE SAVEPOINT ${spName}`);
      }
    } catch {
      // Ignore rollback secondary errors
    }
    throw err;
  }
}

function toPlain(row) {
  return row ? { ...row } : null;
}

function toPlainAll(rows) {
  return Array.isArray(rows) ? rows.map((r) => ({ ...r })) : [];
}

function cleanStr(val, maxLen = 255, fallback = '') {
  if (typeof val !== 'string') return fallback;
  const trimmed = val.trim();
  if (!trimmed) return fallback;
  return trimmed.length > maxLen ? trimmed.slice(0, maxLen) : trimmed;
}

function clampInt(val, min, max, fallback = min) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  const rounded = Math.round(num);
  if (rounded < min) return min;
  if (rounded > max) return max;
  return rounded;
}

function normalizeIso(val, fallbackIso) {
  if (val instanceof Date && !Number.isNaN(val.getTime())) {
    return val.toISOString();
  }
  if (typeof val === 'string' && val.trim()) {
    const parsed = Date.parse(val.trim());
    if (!Number.isNaN(parsed)) {
      return new Date(parsed).toISOString();
    }
  }
  if (typeof val === 'number' && Number.isFinite(val)) {
    return new Date(val).toISOString();
  }
  return fallbackIso || new Date().toISOString();
}

function normalizePath(rawPath, fallback = '/') {
  if (typeof rawPath !== 'string') return fallback;
  const base = rawPath.trim().split(/[?#]/)[0].slice(0, 200);
  if (!base) return fallback;
  const prefixed = base.startsWith('/') ? base : `/${base}`;
  const cleaned = prefixed.replace(/[\x00-\x1f\x7f<>"]/g, '');
  return cleaned || fallback;
}

function normalizeServiceSlug(raw) {
  if (typeof raw !== 'string') return 'other';
  const lowered = raw.trim().toLowerCase();
  if (!lowered) return 'other';
  if (ALLOWED_SERVICE_SLUGS.has(lowered)) return lowered;
  if (SERVICE_ALIAS_MAP.has(lowered)) return SERVICE_ALIAS_MAP.get(lowered);
  return 'other';
}

function normalizeDeviceType(raw, fallback = 'desktop') {
  const lowered = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (lowered === 'mobile' || lowered === 'tablet' || lowered === 'desktop') {
    return lowered;
  }
  return fallback;
}

function normalizeDeviceTier(raw, fallback = 'high') {
  const lowered = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
  if (lowered === 'low' || lowered === 'mid' || lowered === 'high') {
    return lowered;
  }
  return fallback;
}

function normalizeJsonStr(val, maxLen = 4000) {
  if (!val) return '{}';
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return '{}';
    try {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === 'object') {
        const serialized = JSON.stringify(parsed);
        return serialized.length <= maxLen ? serialized : '{}';
      }
    } catch {
      const wrapped = JSON.stringify({ note: trimmed.slice(0, 1000) });
      return wrapped.length <= maxLen ? wrapped : '{}';
    }
    return '{}';
  }
  if (typeof val === 'object') {
    try {
      const serialized = JSON.stringify(val);
      return serialized.length <= maxLen ? serialized : '{}';
    } catch {
      return '{}';
    }
  }
  return '{}';
}

function parseStartDateBound(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const ts = Date.parse(`${trimmed}T00:00:00.000Z`);
    return Number.isNaN(ts) ? null : new Date(ts).toISOString();
  }
  const ts = Date.parse(trimmed);
  return Number.isNaN(ts) ? null : new Date(ts).toISOString();
}

function parseEndDateBound(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const ts = Date.parse(`${trimmed}T23:59:59.999Z`);
    return Number.isNaN(ts) ? null : new Date(ts).toISOString();
  }
  const ts = Date.parse(trimmed);
  return Number.isNaN(ts) ? null : new Date(ts).toISOString();
}

function round1(num) {
  if (!Number.isFinite(num)) return 0;
  const v = Math.round(num * 10) / 10;
  return Object.is(v, -0) ? 0 : v;
}

function round2(num) {
  if (!Number.isFinite(num)) return 0;
  const v = Math.round(num * 100) / 100;
  return Object.is(v, -0) ? 0 : v;
}

function round4(num) {
  if (!Number.isFinite(num)) return 0;
  const v = Math.round(num * 10000) / 10000;
  return Object.is(v, -0) ? 0 : v;
}

function calcDeltaPct(current, previous) {
  const cur = Number.isFinite(current) ? current : 0;
  const prev = Number.isFinite(previous) ? previous : 0;
  if (prev === 0) {
    return cur > 0 ? 100 : 0;
  }
  return round1(((cur - prev) / prev) * 100);
}

function buildCountMetric(current, previous, extra = {}) {
  return {
    current,
    previous,
    deltaPct: calcDeltaPct(current, previous),
    ...extra,
  };
}

function buildRateMetric(current, previous) {
  const cur = round2(current);
  const prev = round2(previous);
  return {
    current: cur,
    previous: prev,
    deltaPts: round2(cur - prev),
    deltaPct: calcDeltaPct(cur, prev),
  };
}

export function classifyTrafficChannel({
  referrer = '',
  utmSource = '',
  utmMedium = '',
  hasClickId = false,
  hasSocialClickId = false,
} = {}) {
  const src = String(utmSource || '').trim().toLowerCase();
  const med = String(utmMedium || '').trim().toLowerCase();
  const refRaw = String(referrer || '').trim().toLowerCase();

  let refHost = '';
  if (refRaw) {
    try {
      refHost = new URL(refRaw).hostname.toLowerCase();
    } catch {
      refHost = refRaw.replace(/^https?:\/\//, '').split(/[/?#]/)[0];
    }
    if (
      /(^|\.)projektsvision\.com$/.test(refHost) ||
      refHost === 'localhost' ||
      refHost.startsWith('localhost:') ||
      refHost === '127.0.0.1' ||
      refHost.startsWith('127.0.0.1:')
    ) {
      refHost = '';
    }
  }

  // Older clients folded fbclid into hasClickId. An external referrer's own
  // query string is never evidence of a paid click on our landing page.
  const metaLink = hasSocialClickId === true ||
    /(^|\.)(facebook\.com|fb\.com|instagram\.com)$/.test(refHost) ||
    /^(facebook|fb|instagram|ig|meta)$/.test(src);
  if (
    (hasClickId === true && !metaLink) ||
    /^(cpc|ppc|paid|paid[-_ ]?(social|search|display|video|shopping|media)|display|cpm|cpv|retargeting|remarketing|sponsored|ads)$/.test(med) ||
    /^(google[-_]?ads|meta[-_]?ads|fb[-_]?ads|linkedin[-_]?ads|tiktok[-_]?ads|bing[-_]?ads|adwords)$/.test(src)
  ) {
    return 'Paid Ads';
  }
  if (metaLink) return 'Social';

  const isSearchHost =
    /(^|\.)(google\.[a-z.]+|bing\.com|duckduckgo\.com|search\.yahoo\.com|yahoo\.com|baidu\.com|yandex\.[a-z.]+|ecosia\.org|search\.brave\.com)$/.test(
      refHost
    );
  const isSearchSource = /^(google|bing|duckduckgo|yahoo|baidu|yandex|ecosia|brave)$/.test(src);

  if (med === 'organic' || med === 'search' || isSearchHost || (isSearchSource && !med)) {
    return 'Organic Search';
  }

  const isSocialHost =
    /(^|\.)(linkedin\.com|lnkd\.in|facebook\.com|m\.facebook\.com|l\.facebook\.com|fb\.com|instagram\.com|l\.instagram\.com|twitter\.com|x\.com|t\.co|youtube\.com|youtu\.be|tiktok\.com|reddit\.com|threads\.net|pinterest\.com|wa\.me|whatsapp\.com|t\.me|telegram\.org)$/.test(
      refHost
    );
  const isSocialSource =
    /^(linkedin|facebook|fb|instagram|ig|twitter|x|youtube|tiktok|reddit|threads|pinterest|whatsapp|telegram)$/.test(
      src
    );

  if (
    med === 'social' ||
    med === 'organic-social' ||
    med === 'social-network' ||
    med === 'social-media' ||
    isSocialHost ||
    isSocialSource
  ) {
    return 'Social';
  }

  if (
    refHost ||
    med === 'referral' ||
    med === 'affiliate' ||
    med === 'partner' ||
    med === 'email' ||
    med === 'newsletter' ||
    (src && src !== 'direct' && src !== '(direct)' && src !== '(none)' && src !== 'none')
  ) {
    return 'Referral';
  }

  return 'Direct';
}

export function recordAnalyticsBatch({
  visitorId,
  sessionId,
  sessionMeta = {},
  events = [],
  nowIso,
} = {}) {
  const now = normalizeIso(nowIso);
  const cleanSessionId = cleanStr(
    sessionId ?? sessionMeta?.sessionId ?? sessionMeta?.session_id,
    128
  );
  const cleanVisitorId = cleanStr(
    visitorId ?? sessionMeta?.visitorId ?? sessionMeta?.visitor_id ?? cleanSessionId,
    128
  );

  if (!cleanSessionId || !cleanVisitorId) {
    return { ok: false, insertedEvents: 0 };
  }

  const safeEvents = Array.isArray(events) ? events.slice(0, 60) : [];
  const rawReferrer = referrerOrigin(sessionMeta?.referrer);
  const utmSource = campaignTag(sessionMeta?.utmSource ?? sessionMeta?.utm_source);
  const utmMedium = campaignTag(sessionMeta?.utmMedium ?? sessionMeta?.utm_medium);
  const utmCampaign = campaignTag(sessionMeta?.utmCampaign ?? sessionMeta?.utm_campaign);
  const utmTerm = '', utmContent = '';
  const channel = classifyTrafficChannel({
    referrer: rawReferrer,
    utmSource,
    utmMedium,
    hasClickId: sessionMeta?.hasClickId ?? sessionMeta?.has_click_id,
    hasSocialClickId: sessionMeta?.hasSocialClickId,
  });

  const deviceType = normalizeDeviceType(sessionMeta?.deviceType ?? sessionMeta?.device_type, 'desktop');
  const deviceTier = normalizeDeviceTier(sessionMeta?.deviceTier ?? sessionMeta?.device_tier, 'high');
  const os = cleanStr(sessionMeta?.os, 60, 'Other');
  const browser = cleanStr(sessionMeta?.browser, 60, 'Other');
  const screenW = clampInt(sessionMeta?.screenW ?? sessionMeta?.screen_w, 0, 16000, 0);
  const country = cleanStr(sessionMeta?.country, 80, 'Unknown');
  const timezone = cleanStr(sessionMeta?.timezone, 80, '');

  const normalizedEvents = [];
  let pageviewDelta = 0;
  let engagedDeltaMs = 0;
  let maxScrollBatch = clampInt(sessionMeta?.maxScrollPct ?? sessionMeta?.max_scroll_pct, 0, 100, 0);
  let hasIntentBatch = sessionMeta?.hasIntent || sessionMeta?.has_intent ? 1 : 0;
  let hasScopedBatch = sessionMeta?.hasScoped || sessionMeta?.has_scoped ? 1 : 0;
  let openedChatBatch = sessionMeta?.openedChat || sessionMeta?.opened_chat ? 1 : 0;
  const convertedLeadBatch = 0; // Only a committed intake counts.

  let earliestIso = normalizeIso(sessionMeta?.startedAt ?? sessionMeta?.started_at, now);
  let latestIso = now;

  for (const rawEv of safeEvents) {
    if (!rawEv || typeof rawEv !== 'object') continue;
    let evType = cleanStr(
      rawEv.event_type ?? rawEv.eventType ?? rawEv.type,
      64,
      'pageview'
    ).toLowerCase();
    if (evType === 'page_view') evType = 'pageview';

    const evCreated = normalizeIso(rawEv.created_at ?? rawEv.createdAt ?? rawEv.timestamp, now);
    if (evCreated < earliestIso) earliestIso = evCreated;
    if (evCreated > latestIso) latestIso = evCreated;

    const evPath = publicPath(rawEv.path ?? rawEv.pathname ?? sessionMeta?.entryPath ?? sessionMeta?.entry_path) || '';
    const evReferrer = referrerOrigin(rawEv.referrer ?? rawReferrer);
    const scrollPct = clampInt(rawEv.scroll_pct ?? rawEv.scrollPct ?? rawEv.scroll, 0, 100, 0);
    const durationMs = clampInt(
      rawEv.duration_ms ?? rawEv.durationMs ?? rawEv.engagedMs ?? rawEv.engaged_ms,
      0,
      MAX_BEACON_ENGAGED_MS,
      0
    );
    const view = evType === 'pageview' && Object.entries(offers).find(([,offer])=>offer.path === evPath);
    const metaJson = normalizeJsonStr(view ? {offerId:view[0]} : rawEv.meta_json ?? rawEv.meta);

    if (evType === 'pageview') pageviewDelta += 1;
    engagedDeltaMs += durationMs;
    if (scrollPct > maxScrollBatch) maxScrollBatch = scrollPct;
    if (INTENT_EVENT_TYPES.has(evType)) hasIntentBatch = 1;
    if (SCOPED_EVENT_TYPES.has(evType)) hasScopedBatch = 1;
    if (
      evType === 'chat_open' ||
      evType === 'probo_chat_lead_submit' ||
      evType === 'chat_scoped' ||
      evType === 'probo_opened' ||
      evType === 'probo_discovery_completed' ||
      evType === 'probo_report_generated' ||
      evType === 'probo_handoff_started'
    ) {
      openedChatBatch = 1;
    }


    normalizedEvents.push({
      created_at: evCreated,
      event_type: evType,
      path: evPath,
      referrer: evReferrer,
      scroll_pct: scrollPct,
      duration_ms: durationMs,
      meta_json: metaJson,
    });
  }

  engagedDeltaMs = Math.min(MAX_BEACON_ENGAGED_MS, engagedDeltaMs);

  const firstPath = publicPath(sessionMeta?.entryPath ?? sessionMeta?.entry_path ??
    normalizedEvents[0]?.path ?? sessionMeta?.path) || '';

  const lastEventPath =
    normalizedEvents.length > 0
      ? normalizedEvents[normalizedEvents.length - 1].path
      : null;

  const exitPath = publicPath(lastEventPath ?? sessionMeta?.exitPath ?? sessionMeta?.exit_path ?? firstPath) || '';
  const updateExit = Boolean(
    lastEventPath || sessionMeta?.exitPath || sessionMeta?.exit_path
  );

  return withTransaction((db) => {
    const upsertStmt = db.prepare(`
      INSERT INTO analytics_sessions (
        session_id, visitor_id, started_at, last_seen_at,
        entry_path, exit_path, referrer, channel,
        utm_source, utm_medium, utm_campaign, utm_term, utm_content,
        device_type, device_tier, os, browser, screen_w, country, timezone,
        pageviews, events_count, engaged_ms, max_scroll_pct,
        has_intent, has_scoped, opened_chat, converted_lead
      ) VALUES (
        ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?, ?,
        ?, ?, ?, ?, ?, ?, ?,
        ?, ?, ?, ?,
        ?, ?, ?, ?
      )
      ON CONFLICT(session_id) DO UPDATE SET
        started_at = MIN(analytics_sessions.started_at, excluded.started_at),
        last_seen_at = MAX(analytics_sessions.last_seen_at, excluded.last_seen_at),
        exit_path = CASE WHEN ? = 1 THEN excluded.exit_path ELSE analytics_sessions.exit_path END,
        referrer = CASE WHEN analytics_sessions.referrer != '' THEN analytics_sessions.referrer ELSE excluded.referrer END,
        channel = CASE WHEN excluded.channel='Paid Ads' THEN 'Paid Ads' WHEN analytics_sessions.channel != 'Direct' THEN analytics_sessions.channel ELSE excluded.channel END,
        utm_source = CASE WHEN analytics_sessions.utm_source != '' THEN analytics_sessions.utm_source ELSE excluded.utm_source END,
        utm_medium = CASE WHEN analytics_sessions.utm_medium != '' THEN analytics_sessions.utm_medium ELSE excluded.utm_medium END,
        utm_campaign = CASE WHEN analytics_sessions.utm_campaign != '' THEN analytics_sessions.utm_campaign ELSE excluded.utm_campaign END,
        utm_term = CASE WHEN analytics_sessions.utm_term != '' THEN analytics_sessions.utm_term ELSE excluded.utm_term END,
        utm_content = CASE WHEN analytics_sessions.utm_content != '' THEN analytics_sessions.utm_content ELSE excluded.utm_content END,
        device_type = CASE WHEN excluded.device_type != 'desktop' THEN excluded.device_type ELSE analytics_sessions.device_type END,
        device_tier = CASE WHEN excluded.device_tier != 'high' THEN excluded.device_tier ELSE analytics_sessions.device_tier END,
        os = CASE WHEN analytics_sessions.os = 'Other' AND excluded.os != 'Other' THEN excluded.os ELSE analytics_sessions.os END,
        browser = CASE WHEN analytics_sessions.browser = 'Other' AND excluded.browser != 'Other' THEN excluded.browser ELSE analytics_sessions.browser END,
        screen_w = CASE WHEN analytics_sessions.screen_w = 0 AND excluded.screen_w > 0 THEN excluded.screen_w ELSE analytics_sessions.screen_w END,
        country = CASE WHEN analytics_sessions.country = 'Unknown' AND excluded.country != 'Unknown' THEN excluded.country ELSE analytics_sessions.country END,
        timezone = CASE WHEN analytics_sessions.timezone = '' AND excluded.timezone != '' THEN excluded.timezone ELSE analytics_sessions.timezone END,
        pageviews = analytics_sessions.pageviews + excluded.pageviews,
        events_count = analytics_sessions.events_count + excluded.events_count,
        engaged_ms = analytics_sessions.engaged_ms + excluded.engaged_ms,
        max_scroll_pct = MAX(analytics_sessions.max_scroll_pct, excluded.max_scroll_pct),
        has_intent = MAX(analytics_sessions.has_intent, excluded.has_intent),
        has_scoped = MAX(analytics_sessions.has_scoped, excluded.has_scoped),
        opened_chat = MAX(analytics_sessions.opened_chat, excluded.opened_chat),
        converted_lead = MAX(analytics_sessions.converted_lead, excluded.converted_lead)
    `);

    upsertStmt.run(
      cleanSessionId,
      cleanVisitorId,
      earliestIso,
      latestIso,
      firstPath,
      exitPath,
      rawReferrer,
      channel,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      deviceType,
      deviceTier,
      os,
      browser,
      screenW,
      country,
      timezone,
      pageviewDelta,
      normalizedEvents.length,
      engagedDeltaMs,
      maxScrollBatch,
      hasIntentBatch,
      hasScopedBatch,
      openedChatBatch,
      convertedLeadBatch,
      updateExit ? 1 : 0
    );

    if (normalizedEvents.length > 0) {
      const insertEvStmt = db.prepare(`
        INSERT INTO analytics_events (
          created_at, session_id, visitor_id, event_type, path,
          referrer, scroll_pct, duration_ms, meta_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      for (const ev of normalizedEvents) {
        insertEvStmt.run(
          ev.created_at,
          cleanSessionId,
          cleanVisitorId,
          ev.event_type,
          ev.path,
          ev.referrer,
          ev.scroll_pct,
          ev.duration_ms,
          ev.meta_json
        );
      }
    }

    reconcileIntake(db, cleanSessionId);
    return {
      ok: true,
      sessionId: cleanSessionId,
      visitorId: cleanVisitorId,
      insertedEvents: normalizedEvents.length,
    };
  });
}

export function recordNotificationFailure(leadId) {
  try {
    withTransaction(db => {
      db.prepare("UPDATE leads SET notification_failed_at=? WHERE id=?").run(new Date().toISOString(),leadId);
      db.prepare("UPDATE crm_tasks SET title='Delivery failed · reply manually', version=version+1 WHERE lead_id=? AND created_by='intake' AND completed_at IS NULL").run(leadId);
    });
  } catch { console.error('[intake] Unable to mark delivery failure'); }
}

export function createContactLeadOnce(input, submissionId, fingerprint) {
  input = {...input, intake:true};
  // Only explicit choices use the fallback key. Old callers without SMS fields
  // and without a receipt ID retain their original new-inquiry behavior.
  if (!submissionId && input.sms?.present && fingerprint) submissionId = 'sms:' + fingerprint;
  if (!submissionId) return withTransaction(db => {
    const lead = createOrUpdateLead(input);
    if (input.sms) recordSmsChoice(db, lead, input, null);
    return { lead, replayed: false };
  });
  return withTransaction(db => {
    db.exec(`CREATE TABLE IF NOT EXISTS contact_submission_receipts (
      submission_id TEXT PRIMARY KEY, fingerprint TEXT NOT NULL,
      lead_id INTEGER NOT NULL, created_at TEXT NOT NULL
    )`);
    const receipt = db.prepare('SELECT fingerprint, lead_id FROM contact_submission_receipts WHERE submission_id = ?').get(submissionId);
    if (receipt) {
      if (receipt.fingerprint !== fingerprint) {
        const error = new Error('Submission ID was already used with different details.');
        error.code = 'CONTACT_SUBMISSION_CONFLICT';
        throw error;
      }
      return { lead: db.prepare('SELECT * FROM leads WHERE id = ?').get(receipt.lead_id), replayed: true };
    }
    const lead = createOrUpdateLead(input);
    if (!lead?.id) throw new Error('Lead was not saved.');
    if (input.sms) recordSmsChoice(db, lead, input, submissionId);
    db.prepare('INSERT INTO contact_submission_receipts (submission_id, fingerprint, lead_id, created_at) VALUES (?, ?, ?, ?)').run(submissionId, fingerprint, lead.id, new Date().toISOString());
    return { lead, replayed: false };
  });
}

export function createOrUpdateLead(input = {}) {
  const now = normalizeIso(input.createdAt ?? input.created_at ?? input.nowIso);

  const rawName = cleanStr(input.name, 160);
  const rawEmail = cleanStr(input.email, 254).toLowerCase();
  const rawPhone = cleanStr(input.phone, 60);
  const rawCompany = cleanStr(input.company, 160);
  let serviceSlug = normalizeServiceSlug(
    input.serviceSlug ?? input.service_slug ?? input.projectType ?? input.service ?? 'other'
  );

  const rawSource = cleanStr(input.source, 40, 'contact_form');
  const source = LEAD_SOURCES.has(rawSource) ? rawSource : 'contact_form';

  const rawStatus = cleanStr(input.status, 40, 'new');
  const status = LEAD_STATUSES.has(rawStatus) ? rawStatus : 'new';

  const rawPriority = cleanStr(input.priority, 40, 'warm');
  const priority = LEAD_PRIORITIES.has(rawPriority) ? rawPriority : 'warm';

  const owner = cleanStr(input.owner, 120);
  const rawEst = input.estimatedValue ?? input.estimated_value;
  const estimatedValue =
    rawEst === null || rawEst === undefined || rawEst === ''
      ? null
      : Number.isFinite(Number(rawEst)) && Number(rawEst) >= 0
        ? round2(Number(rawEst))
        : null;

  const brief = cleanStr(input.brief ?? input.message, 5000);
  const requirementsJson = normalizeJsonStr(
    input.requirementsJson ?? input.requirements_json ?? input.requirements
  );
  const notes = cleanStr(input.notes, 5000);

  let pagePath = normalizePath(input.pagePath ?? input.page_path ?? input.pathname ?? '/');
  if (input.intake) pagePath = publicPath(input.pagePath) || '';
  let referrer = referrerOrigin(input.referrer);
  let utmSource = campaignTag(input.utmSource ?? input.utm_source);
  let utmMedium = campaignTag(input.utmMedium ?? input.utm_medium);
  let utmCampaign = campaignTag(input.utmCampaign ?? input.utm_campaign);

  const hasExplicitDeviceType = Boolean(input.deviceType ?? input.device_type);
  const hasExplicitDeviceTier = Boolean(input.deviceTier ?? input.device_tier);
  let deviceType = normalizeDeviceType(input.deviceType ?? input.device_type, 'desktop');
  let deviceTier = normalizeDeviceTier(input.deviceTier ?? input.device_tier, 'high');
  let country = cleanStr(input.country, 80);

  let visitorId = cleanStr(input.visitorId ?? input.visitor_id, 128);
  let sessionId = cleanStr(input.sessionId ?? input.session_id, 128);
  const chatSessionId = cleanStr(input.chatSessionId ?? input.chat_session_id, 128);

  return withTransaction((db) => {
    let linkedChat = null;
    if (chatSessionId) {
      linkedChat = toPlain(
        db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(chatSessionId)
      );
      if (linkedChat) {
        if (!sessionId && linkedChat.analytics_session_id) {
          sessionId = linkedChat.analytics_session_id;
        }
        if (!visitorId && linkedChat.visitor_id) {
          visitorId = linkedChat.visitor_id;
        }
        if (!utmSource && linkedChat.utm_source) {
          utmSource = linkedChat.utm_source;
        }
        if (!country && linkedChat.country) {
          country = linkedChat.country;
        }
        if (!hasExplicitDeviceType && linkedChat.device_type) {
          deviceType = normalizeDeviceType(linkedChat.device_type, deviceType);
        }
        if (serviceSlug === 'other' && linkedChat.detected_service && linkedChat.detected_service !== 'other') {
          serviceSlug = linkedChat.detected_service;
        }
        if (!input.intake && pagePath === '/' && linkedChat.last_path && linkedChat.last_path !== '/') {
          pagePath = linkedChat.last_path;
        }
      }
    }

    let linkedSession = null;
    const inferred = !sessionId && Boolean(visitorId);
    if (sessionId) {
      linkedSession = toPlain(
        db.prepare('SELECT * FROM analytics_sessions WHERE session_id = ?').get(sessionId)
      );
    } else if (visitorId) {
      linkedSession = toPlain(
        db
          .prepare(
            'SELECT * FROM analytics_sessions WHERE visitor_id = ? ORDER BY last_seen_at DESC LIMIT 1'
          )
          .get(visitorId)
      );
      if (linkedSession) {
        sessionId = linkedSession.session_id;
      }
    }

    if (linkedSession && visitorId && linkedSession.visitor_id && visitorId !== linkedSession.visitor_id) {
      linkedSession = null;
      sessionId = '';
      input = {...input,sessionId:''};
    }
    if (linkedSession) {
      if (!visitorId && linkedSession.visitor_id) visitorId = linkedSession.visitor_id;
      if (!referrer && linkedSession.referrer) referrer = referrerOrigin(linkedSession.referrer);
      if (!utmSource && linkedSession.utm_source) utmSource = linkedSession.utm_source;
      if (!utmMedium && linkedSession.utm_medium) utmMedium = linkedSession.utm_medium;
      if (!utmCampaign && linkedSession.utm_campaign) utmCampaign = linkedSession.utm_campaign;
      if (!country && linkedSession.country && linkedSession.country !== 'Unknown') {
        country = linkedSession.country;
      }
      if (!hasExplicitDeviceType && linkedSession.device_type) {
        deviceType = normalizeDeviceType(linkedSession.device_type, deviceType);
      }
      if (!hasExplicitDeviceTier && linkedSession.device_tier) {
        deviceTier = normalizeDeviceTier(linkedSession.device_tier, deviceTier);
      }
      if (!input.intake && pagePath === '/' && linkedSession.exit_path && linkedSession.exit_path !== '/') {
        pagePath = linkedSession.exit_path;
      }
    }

    const classified = classifyTrafficChannel({
      referrer, utmSource, utmMedium,
      hasClickId: input.hasClickId ?? input.has_click_id,
      hasSocialClickId: input.hasSocialClickId,
    });
    const paid = classified === 'Paid Ads' || reportedChannel(linkedSession) === 'Paid Ads';
    const inherited = linkedSession?.channel && linkedSession.channel !== 'Direct' && !referrer && !utmSource && !utmMedium;
    const channel = paid ? 'Paid Ads'
      : CHANNEL_SET.has(input.channel) ? input.channel
      : inherited ? linkedSession.channel
      : classified;

    let leadId = null;
    const existingChatLead = chatSessionId
      ? toPlain(
          db
            .prepare('SELECT * FROM leads WHERE chat_session_id = ? ORDER BY id DESC LIMIT 1')
            .get(chatSessionId)
        )
      : null;

    if (existingChatLead) {
      const mergedName = rawName || existingChatLead.name || linkedChat?.extracted_name || '';
      const mergedEmail = rawEmail || existingChatLead.email || linkedChat?.extracted_email || '';
      const mergedPhone = rawPhone || existingChatLead.phone || linkedChat?.extracted_phone || '';
      const mergedCompany = rawCompany || existingChatLead.company || '';
      const mergedService =
        serviceSlug !== 'other' ? serviceSlug : existingChatLead.service_slug || 'other';
      const mergedSource =
        existingChatLead.source === 'probo_chat_inline' && source === 'probo_chat_card'
          ? 'probo_chat_card'
          : existingChatLead.source || source;

      let mergedBrief = existingChatLead.brief || '';
      if (brief) {
        if (!mergedBrief || source === 'probo_chat_card') {
          mergedBrief = brief;
        } else if (!mergedBrief.includes(brief)) {
          mergedBrief = `${mergedBrief}\n${brief}`.slice(0, 5000);
        }
      }

      const mergedReq =
        requirementsJson !== '{}' ? requirementsJson : existingChatLead.requirements_json || '{}';
      const mergedNotes = notes || existingChatLead.notes || '';
      const mergedOwner = owner || existingChatLead.owner || '';
      const mergedEst =
        estimatedValue !== null ? estimatedValue : existingChatLead.estimated_value;
      const mergedPriority =
        input.priority && LEAD_PRIORITIES.has(input.priority)
          ? input.priority
          : existingChatLead.priority;

      db.prepare(`
        UPDATE leads SET
          updated_at = ?,
          name = ?,
          email = ?,
          phone = ?,
          company = ?,
          service_slug = ?,
          source = ?,
          priority = ?,
          owner = ?,
          estimated_value = ?,
          brief = ?,
          requirements_json = ?,
          notes = ?,
          page_path = CASE WHEN page_path = '/' AND ? != '/' THEN ? ELSE page_path END,
          referrer = CASE WHEN referrer = '' THEN ? ELSE referrer END,
          channel = CASE WHEN channel = 'Direct' AND ? != 'Direct' THEN ? ELSE channel END,
          utm_source = CASE WHEN utm_source = '' THEN ? ELSE utm_source END,
          utm_medium = CASE WHEN utm_medium = '' THEN ? ELSE utm_medium END,
          utm_campaign = CASE WHEN utm_campaign = '' THEN ? ELSE utm_campaign END,
          country = CASE WHEN country = '' THEN ? ELSE country END,
          visitor_id = CASE WHEN visitor_id = '' THEN ? ELSE visitor_id END,
          session_id = CASE WHEN session_id = '' THEN ? ELSE session_id END
        WHERE id = ?
      `).run(
        now,
        mergedName,
        mergedEmail,
        mergedPhone,
        mergedCompany,
        mergedService,
        mergedSource,
        mergedPriority,
        mergedOwner,
        mergedEst,
        mergedBrief,
        mergedReq,
        mergedNotes,
        pagePath,
        pagePath,
        referrer,
        channel,
        channel,
        utmSource,
        utmMedium,
        utmCampaign,
        country,
        visitorId,
        sessionId,
        existingChatLead.id
      );
      leadId = existingChatLead.id;
    } else {
      const finalName = rawName || linkedChat?.extracted_name || '';
      const finalEmail = rawEmail || linkedChat?.extracted_email || '';
      const finalPhone = rawPhone || linkedChat?.extracted_phone || '';
      const finalBrief = brief || linkedChat?.extracted_requirements || '';

      const info = db
        .prepare(`
          INSERT INTO leads (
            created_at, updated_at,
            name, email, phone, company,
            service_slug, source, status, priority,
            owner, estimated_value, brief, requirements_json, notes,
            page_path, referrer, channel,
            utm_source, utm_medium, utm_campaign,
            device_type, device_tier, country,
            visitor_id, session_id, chat_session_id
          ) VALUES (
            ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?,
            ?, ?, ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?,
            ?, ?, ?
          )
        `)
        .run(
          now,
          now,
          finalName,
          finalEmail,
          finalPhone,
          rawCompany,
          serviceSlug,
          source,
          status,
          priority,
          owner,
          estimatedValue,
          finalBrief,
          requirementsJson,
          notes,
          pagePath,
          referrer,
          channel,
          utmSource,
          utmMedium,
          utmCampaign,
          deviceType,
          deviceTier,
          country,
          visitorId,
          sessionId,
          chatSessionId
        );
      leadId = Number(info.lastInsertRowid);
      if (input.intake) assignIntake(db,leadId,input,serviceSlug,linkedSession,inferred && !!linkedSession,now);
    }

    if (sessionId && !inferred) {
      db.prepare(`
        UPDATE analytics_sessions SET
          converted_lead = 1,
          has_intent = 1,
          has_scoped = 1,
          opened_chat = CASE WHEN ? != '' THEN 1 ELSE opened_chat END,
          last_seen_at = MAX(last_seen_at, ?)
        WHERE session_id = ?
      `).run(chatSessionId, now, sessionId);
    }

    if (chatSessionId) {
      if (linkedChat) {
        db.prepare(`
          UPDATE chat_sessions SET
            lead_id = ?,
            status = 'converted',
            intent_score = 100,
            updated_at = MAX(updated_at, ?),
            visitor_id = CASE WHEN visitor_id = '' THEN ? ELSE visitor_id END,
            analytics_session_id = CASE WHEN analytics_session_id = '' THEN ? ELSE analytics_session_id END,
            detected_service = CASE WHEN ? != 'other' THEN ? ELSE detected_service END,
            extracted_name = CASE WHEN ? != '' THEN ? ELSE extracted_name END,
            extracted_email = CASE WHEN ? != '' THEN ? ELSE extracted_email END,
            extracted_phone = CASE WHEN ? != '' THEN ? ELSE extracted_phone END
          WHERE id = ?
        `).run(
          leadId,
          now,
          visitorId,
          sessionId,
          serviceSlug,
          serviceSlug,
          rawName,
          rawName,
          rawEmail,
          rawEmail,
          rawPhone,
          rawPhone,
          chatSessionId
        );

        if (linkedChat.analytics_session_id && linkedChat.analytics_session_id !== sessionId) {
          db.prepare(`
            UPDATE analytics_sessions SET
              converted_lead = 1,
              has_intent = 1,
              has_scoped = 1,
              opened_chat = 1,
              last_seen_at = MAX(last_seen_at, ?)
            WHERE session_id = ?
          `).run(now, linkedChat.analytics_session_id);
        }
      } else {
        db.prepare(`
          INSERT INTO chat_sessions (
            id, visitor_id, analytics_session_id,
            started_at, updated_at, entry_path, last_path,
            user_turns, assistant_turns, lead_id, status, intent_score,
            detected_service, extracted_requirements,
            extracted_name, extracted_email, extracted_phone,
            device_type, country, utm_source
          ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, 0, ?, 'converted', 100, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
          chatSessionId,
          visitorId,
          sessionId,
          now,
          now,
          pagePath,
          pagePath,
          leadId,
          serviceSlug,
          brief,
          rawName,
          rawEmail,
          rawPhone,
          deviceType,
          country,
          utmSource
        );
      }
    }

    return toPlain(db.prepare('SELECT * FROM leads WHERE id = ?').get(leadId));
  });
}

function buildLeadWhereClauses(filters = {}, includeStatus = true) {
  const clauses = [];
  const params = [];

  if (includeStatus && filters.status && filters.status !== 'all') {
    clauses.push('status = ?');
    params.push(String(filters.status).trim());
  }

  if (filters.source && filters.source !== 'all') {
    const src = String(filters.source).trim();
    if (src === 'chat' || src === 'probo_chat') {
      clauses.push("source IN ('probo_chat_card', 'probo_chat_inline')");
    } else if (src === 'form') {
      clauses.push("source = 'contact_form'");
    } else {
      clauses.push('source = ?');
      params.push(src);
    }
  }

  const serviceVal = filters.service ?? filters.service_slug ?? filters.serviceSlug;
  if (serviceVal && serviceVal !== 'all') {
    clauses.push('service_slug = ?');
    params.push(normalizeServiceSlug(String(serviceVal)));
  }

  if (filters.owner && filters.owner !== 'all') {
    clauses.push('owner = ?');
    params.push(String(filters.owner).trim());
  }

  const searchVal = cleanStr(filters.search ?? filters.q, 200);
  if (searchVal) {
    const pattern = `%${searchVal.replace(/[%_]/g, '\\$&')}%`;
    clauses.push(
      `(name LIKE ? ESCAPE '\\' OR email LIKE ? ESCAPE '\\' OR phone LIKE ? ESCAPE '\\' OR company LIKE ? ESCAPE '\\' OR brief LIKE ? ESCAPE '\\' OR notes LIKE ? ESCAPE '\\' OR service_slug LIKE ? ESCAPE '\\')`
    );
    params.push(pattern, pattern, pattern, pattern, pattern, pattern, pattern);
  }

  const fromIso = parseStartDateBound(filters.from);
  if (fromIso) {
    clauses.push('created_at >= ?');
    params.push(fromIso);
  }

  const toIso = parseEndDateBound(filters.to);
  if (toIso) {
    clauses.push('created_at <= ?');
    params.push(toIso);
  }

  return {
    whereSql: clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '',
    params,
  };
}

export function listLeads(filters = {}) {
  const db = getCrmDb();
  const limit = clampInt(filters.limit ?? 100, 1, 500, 100);
  const offset = clampInt(filters.offset ?? 0, 0, 1000000, 0);

  const { whereSql, params } = buildLeadWhereClauses(filters, true);
  const items = toPlainAll(
    db
      .prepare(`SELECT * FROM leads ${whereSql} ORDER BY created_at DESC, id DESC LIMIT ? OFFSET ?`)
      .all(...params, limit, offset)
  );

  const totalRow = db
    .prepare(`SELECT COUNT(*) AS cnt FROM leads ${whereSql}`)
    .get(...params);
  const total = Number(totalRow?.cnt || 0);

  const baseFilter = buildLeadWhereClauses(filters, false);
  const statusRows = db
    .prepare(`SELECT status, COUNT(*) AS cnt FROM leads ${baseFilter.whereSql} GROUP BY status`)
    .all(...baseFilter.params);

  const countsByStatus = {
    new: 0,
    contacted: 0,
    scoping: 0,
    proposal: 0,
    won: 0,
    lost: 0,
    all: 0,
  };

  for (const row of statusRows) {
    const c = Number(row.cnt || 0);
    countsByStatus.all += c;
    if (Object.prototype.hasOwnProperty.call(countsByStatus, row.status)) {
      countsByStatus[row.status] = c;
    }
  }

  return { items, total, countsByStatus };
}

export function getLeadById(id) {
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0) return null;

  const db = getCrmDb();
  const lead = toPlain(db.prepare('SELECT * FROM leads WHERE id = ?').get(leadId));
  if (!lead) return null;

  let chatSession = null;
  let chatMessages = [];
  if (lead.chat_session_id) {
    chatSession = toPlain(
      db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(lead.chat_session_id)
    );
    chatMessages = toPlainAll(
      db
        .prepare('SELECT * FROM chat_messages WHERE chat_session_id = ? ORDER BY id ASC')
        .all(lead.chat_session_id)
    );
  } else {
    chatSession = toPlain(
      db
        .prepare('SELECT * FROM chat_sessions WHERE lead_id = ? ORDER BY updated_at DESC LIMIT 1')
        .get(leadId)
    );
    if (chatSession) {
      chatMessages = toPlainAll(
        db
          .prepare('SELECT * FROM chat_messages WHERE chat_session_id = ? ORDER BY id ASC')
          .all(chatSession.id)
      );
    }
  }

  let sessionEvents = [];
  let analyticsSession = null;
  const targetSessionId = lead.session_id || chatSession?.analytics_session_id || '';
  if (targetSessionId) {
    analyticsSession = toPlain(
      db.prepare('SELECT * FROM analytics_sessions WHERE session_id = ?').get(targetSessionId)
    );
    sessionEvents = toPlainAll(
      db
        .prepare(
          'SELECT * FROM analytics_events WHERE session_id = ? ORDER BY created_at ASC, id ASC LIMIT 120'
        )
        .all(targetSessionId)
    );
  }

  return {
    ...lead,
    chatSession,
    chatMessages,
    sessionEvents,
    analyticsSession,
  };
}

export function updateLead(id, patch = {}) {
  const leadId = Number(id);
  if (!Number.isInteger(leadId) || leadId <= 0 || !patch || typeof patch !== 'object') {
    return null;
  }

  return withTransaction((db) => {
    const existing = toPlain(db.prepare('SELECT * FROM leads WHERE id = ?').get(leadId));
    if (!existing) return null;

    const updates = [];
    const params = [];

    if (patch.status !== undefined) {
      const nextStatus = String(patch.status).trim();
      if (LEAD_STATUSES.has(nextStatus)) {
        updates.push('status = ?');
        params.push(nextStatus);
      }
    }

    if (patch.priority !== undefined) {
      const nextPriority = String(patch.priority).trim();
      if (LEAD_PRIORITIES.has(nextPriority)) {
        updates.push('priority = ?');
        params.push(nextPriority);
      }
    }

    if (patch.owner !== undefined) {
      updates.push('owner = ?');
      params.push(cleanStr(String(patch.owner ?? ''), 120));
    }

    const estInput = patch.estimated_value !== undefined ? patch.estimated_value : patch.estimatedValue;
    if (estInput !== undefined) {
      const parsedEst =
        estInput === null || estInput === ''
          ? null
          : Number.isFinite(Number(estInput)) && Number(estInput) >= 0
            ? round2(Number(estInput))
            : existing.estimated_value;
      updates.push('estimated_value = ?');
      params.push(parsedEst);
    }

    if (patch.notes !== undefined) {
      updates.push('notes = ?');
      params.push(cleanStr(String(patch.notes ?? ''), 5000));
    }

    if (patch.name !== undefined) {
      updates.push('name = ?');
      params.push(cleanStr(String(patch.name ?? ''), 160));
    }

    if (patch.email !== undefined) {
      updates.push('email = ?');
      params.push(cleanStr(String(patch.email ?? ''), 254).toLowerCase());
    }

    if (patch.phone !== undefined) {
      updates.push('phone = ?');
      params.push(cleanStr(String(patch.phone ?? ''), 60));
    }

    if (patch.company !== undefined) {
      updates.push('company = ?');
      params.push(cleanStr(String(patch.company ?? ''), 160));
    }

    const svcInput = patch.service_slug !== undefined ? patch.service_slug : patch.serviceSlug;
    if (svcInput !== undefined) {
      updates.push('service_slug = ?');
      params.push(normalizeServiceSlug(String(svcInput ?? 'other')));
    }

    if (patch.brief !== undefined) {
      updates.push('brief = ?');
      params.push(cleanStr(String(patch.brief ?? ''), 5000));
    }

    const updatedAt = normalizeIso(patch.updated_at ?? patch.updatedAt);
    updates.push('updated_at = ?');
    params.push(updatedAt);

    db.prepare(`UPDATE leads SET ${updates.join(', ')} WHERE id = ?`).run(...params, leadId);
    return getLeadById(leadId);
  });
}

function escapeCsvCell(value, isNumericColumn = false) {
  if (value === null || value === undefined) return '';
  if (isNumericColumn && typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }
  let str = String(value);
  if (!str) return '';

  const trimmedStart = str.replace(/^\s+/, '');
  if (/^[=+\-@]/.test(str) || /^[\t\r]/.test(str) || /^[=+\-@]/.test(trimmedStart)) {
    str = `'${str}`;
  }

  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function exportLeadsCsv(filters = {}) {
  const db = getCrmDb();
  const { whereSql, params } = buildLeadWhereClauses(filters, true);
  const rows = db
    .prepare(`SELECT * FROM leads ${whereSql} ORDER BY created_at DESC, id DESC LIMIT 10000`)
    .all(...params);

  const columns = [
    { key: 'id', numeric: true },
    { key: 'created_at', numeric: false },
    { key: 'updated_at', numeric: false },
    { key: 'status', numeric: false },
    { key: 'priority', numeric: false },
    { key: 'source', numeric: false },
    { key: 'name', numeric: false },
    { key: 'email', numeric: false },
    { key: 'phone', numeric: false },
    { key: 'company', numeric: false },
    { key: 'service_slug', numeric: false },
    { key: 'owner', numeric: false },
    { key: 'estimated_value', numeric: true },
    { key: 'channel', numeric: false },
    { key: 'utm_source', numeric: false },
    { key: 'utm_medium', numeric: false },
    { key: 'utm_campaign', numeric: false },
    { key: 'page_path', numeric: false },
    { key: 'device_type', numeric: false },
    { key: 'device_tier', numeric: false },
    { key: 'country', numeric: false },
    { key: 'brief', numeric: false },
    { key: 'notes', numeric: false },
  ];

  const lines = [columns.map((c) => c.key).join(',')];
  for (const row of rows) {
    lines.push(columns.map((c) => escapeCsvCell(row[c.key], c.numeric)).join(','));
  }
  return `${lines.join('\r\n')}\r\n`;
}

function inferServiceFromText(text) {
  const t = String(text || '').toLowerCase();
  if (!t) return 'other';
  if (/\b(ios|android|react native|flutter|expo|apple wallet|google wallet|mobile app)\b/.test(t)) {
    return 'mobile-app-development';
  }
  if (/\b(mvp|6[- ]week|startup|pitch deck|prototype to launch)\b/.test(t)) {
    return 'mvp-development';
  }
  if (/\b(ai|llm|openai|rag|agent|automate|automation|human-in-the-loop|document extraction)\b/.test(t)) {
    return 'ai-automation';
  }
  if (/\b(seo|search console|organic|indexing|json-ld|core web vitals|rankings)\b/.test(t)) {
    return 'search-engine-optimization';
  }
  if (/\b(google ads|meta ads|paid ads|ppc|roas|capi|ad spend)\b/.test(t)) {
    return 'paid-advertising';
  }
  if (/\b(figma|ui\/ux|ux audit|design system|wireframe|product design)\b/.test(t)) {
    return 'product-design';
  }
  if (/\b(customer portal|web app|next\.js|dashboard|booking platform|saas portal)\b/.test(t)) {
    return 'web-application-development';
  }
  if (/\b(erp|internal portal|ops portal|custom software|two-way|webhook|legacy|spreadsheet)\b/.test(t)) {
    return 'custom-software-development';
  }
  return 'other';
}

function parseLeadTag(rawText = '') {
  const match = String(rawText || '').match(/\[\[LEAD:\s*([a-zA-Z0-9_-]+)\s*\|\s*([^\]]*?)\s*\]\]/i);
  if (!match) return null;
  return {
    raw: match[0],
    serviceSlug: normalizeServiceSlug(match[1]),
    summary: cleanStr(match[2], 1000),
  };
}

function extractUserSignals(text) {
  const raw = String(text || '');
  let email = '';
  const emailMatch = raw.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  if (emailMatch) {
    const candidate = emailMatch[0].toLowerCase();
    if (candidate !== 'info@projektsvision.com') {
      email = candidate.slice(0, 254);
    }
  }

  let phone = '';
  const withoutEmails = raw.replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, ' ');
  const phoneMatch = withoutEmails.match(/(?:\+?\d[\d\s().-]{7,18}\d)/);
  if (phoneMatch) {
    const digits = phoneMatch[0].replace(/\D/g, '');
    if (digits.length >= 8 && digits.length <= 15) {
      phone = phoneMatch[0].trim().slice(0, 60);
    }
  }

  let name = '';
  const nameMatch = raw.match(
    /\b(?:[Mm]y name is|[Ii] am|[Ii]'m|[Tt]his is)\s+([A-Z][a-z]{1,25}(?:\s+(?!and\b|my\b|at\b|from\b|email\b|phone\b|reach\b)[A-Z][a-z]{1,25}){0,2})\b/
  );
  if (nameMatch) {
    name = nameMatch[1].trim().slice(0, 120);
  }

  return {
    email,
    phone,
    name,
    inferredService: inferServiceFromText(raw),
  };
}

function computeChatScoreAndStatus({
  userTurns,
  hasLeadTag,
  hasContactInfo,
  leadId,
  prevScore = 10,
  prevStatus = 'browsing',
}) {
  if (leadId || prevStatus === 'converted') {
    return { status: 'converted', intentScore: 100 };
  }

  if (hasLeadTag || hasContactInfo || userTurns >= 2 || prevStatus === 'high_intent') {
    const calc = Math.min(
      95,
      Math.max(
        65,
        prevScore,
        50 + userTurns * 10 + (hasLeadTag ? 15 : 0) + (hasContactInfo ? 15 : 0)
      )
    );
    return { status: 'high_intent', intentScore: calc };
  }

  if (userTurns >= 1 || prevStatus === 'scoping') {
    return { status: 'scoping', intentScore: Math.max(25, prevScore) };
  }

  return { status: 'browsing', intentScore: Math.max(10, prevScore) };
}

export function upsertChatSession(data = {}) {
  const id = cleanStr(data.id ?? data.chatSessionId ?? data.chat_session_id, 128);
  if (!id) {
    throw new Error('upsertChatSession requires a valid session id');
  }

  const now = normalizeIso(
    data.updatedAt ?? data.updated_at ?? data.startedAt ?? data.started_at
  );
  const startedAt = normalizeIso(data.startedAt ?? data.started_at, now);

  let visitorId = cleanStr(data.visitorId ?? data.visitor_id, 128);
  const analyticsSessionId = cleanStr(
    data.analyticsSessionId ?? data.analytics_session_id ?? data.sessionId ?? data.session_id,
    128
  );

  const entryPath = normalizePath(
    data.entryPath ?? data.entry_path ?? data.pathname ?? data.path ?? '/'
  );
  const lastPath = normalizePath(
    data.lastPath ?? data.last_path ?? data.pathname ?? data.path ?? entryPath
  );
  const hasExplicitLastPath = Boolean(
    data.lastPath ?? data.last_path ?? data.pathname ?? data.path
  );

  let deviceType = normalizeDeviceType(data.deviceType ?? data.device_type, 'desktop');
  let country = cleanStr(data.country, 80);
  let utmSource = cleanStr(data.utmSource ?? data.utm_source, 120);

  const detectedService = normalizeServiceSlug(
    data.detectedService ?? data.detected_service ?? 'other'
  );
  const extractedRequirements = cleanStr(
    data.extractedRequirements ?? data.extracted_requirements,
    3000
  );
  const extractedName = cleanStr(data.extractedName ?? data.extracted_name, 160);
  const extractedEmail = cleanStr(data.extractedEmail ?? data.extracted_email, 254).toLowerCase();
  const extractedPhone = cleanStr(data.extractedPhone ?? data.extracted_phone, 60);
  const leadId =
    Number.isInteger(Number(data.leadId ?? data.lead_id)) && Number(data.leadId ?? data.lead_id) > 0
      ? Number(data.leadId ?? data.lead_id)
      : null;

  return withTransaction((db) => {
    if (analyticsSessionId) {
      const sess = toPlain(
        db
          .prepare('SELECT * FROM analytics_sessions WHERE session_id = ?')
          .get(analyticsSessionId)
      );
      if (sess) {
        if (!visitorId && sess.visitor_id) visitorId = sess.visitor_id;
        if (!(data.deviceType ?? data.device_type) && sess.device_type) {
          deviceType = normalizeDeviceType(sess.device_type, deviceType);
        }
        if (!country && sess.country && sess.country !== 'Unknown') country = sess.country;
        if (!utmSource && sess.utm_source) utmSource = sess.utm_source;
      }
    }

    const existing = toPlain(db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(id));

    if (!existing) {
      const initialUserTurns = clampInt(data.userTurns ?? data.user_turns, 0, 10000, 0);
      const initialAssistantTurns = clampInt(
        data.assistantTurns ?? data.assistant_turns,
        0,
        10000,
        0
      );
      const explicitStatus = CHAT_STATUSES.has(data.status) ? data.status : 'browsing';
      const explicitScore = clampInt(data.intentScore ?? data.intent_score, 0, 100, 10);
      const computed = computeChatScoreAndStatus({
        userTurns: initialUserTurns,
        hasLeadTag: Boolean(extractedRequirements),
        hasContactInfo: Boolean(extractedEmail || extractedPhone),
        leadId,
        prevScore: explicitScore,
        prevStatus: explicitStatus,
      });

      db.prepare(`
        INSERT INTO chat_sessions (
          id, visitor_id, analytics_session_id,
          started_at, updated_at, entry_path, last_path,
          user_turns, assistant_turns, lead_id, status, intent_score,
          detected_service, extracted_requirements,
          extracted_name, extracted_email, extracted_phone,
          device_type, country, utm_source
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        visitorId,
        analyticsSessionId,
        startedAt,
        now,
        entryPath,
        lastPath,
        initialUserTurns,
        initialAssistantTurns,
        leadId,
        computed.status,
        computed.intentScore,
        detectedService,
        extractedRequirements,
        extractedName,
        extractedEmail,
        extractedPhone,
        deviceType,
        country,
        utmSource
      );
    } else {
      const nextLeadId = leadId ?? existing.lead_id ?? null;
      const nextEmail = extractedEmail || existing.extracted_email;
      const nextPhone = extractedPhone || existing.extracted_phone;
      const nextReq = extractedRequirements || existing.extracted_requirements;
      const explicitStatus = CHAT_STATUSES.has(data.status) ? data.status : existing.status;
      const explicitScore = clampInt(
        data.intentScore ?? data.intent_score,
        0,
        100,
        existing.intent_score
      );
      const computed = computeChatScoreAndStatus({
        userTurns: existing.user_turns,
        hasLeadTag: Boolean(nextReq),
        hasContactInfo: Boolean(nextEmail || nextPhone),
        leadId: nextLeadId,
        prevScore: Math.max(existing.intent_score, explicitScore),
        prevStatus: existing.status === 'converted' ? 'converted' : explicitStatus,
      });

      db.prepare(`
        UPDATE chat_sessions SET
          visitor_id = CASE WHEN visitor_id = '' THEN ? ELSE visitor_id END,
          analytics_session_id = CASE WHEN analytics_session_id = '' THEN ? ELSE analytics_session_id END,
          updated_at = MAX(updated_at, ?),
          last_path = CASE WHEN ? = 1 THEN ? ELSE last_path END,
          lead_id = COALESCE(?, lead_id),
          status = ?,
          intent_score = ?,
          detected_service = CASE WHEN ? != 'other' THEN ? ELSE detected_service END,
          extracted_requirements = CASE WHEN ? != '' THEN ? ELSE extracted_requirements END,
          extracted_name = CASE WHEN ? != '' THEN ? ELSE extracted_name END,
          extracted_email = CASE WHEN ? != '' THEN ? ELSE extracted_email END,
          extracted_phone = CASE WHEN ? != '' THEN ? ELSE extracted_phone END,
          device_type = CASE WHEN ? != 'desktop' THEN ? ELSE device_type END,
          country = CASE WHEN country = '' THEN ? ELSE country END,
          utm_source = CASE WHEN utm_source = '' THEN ? ELSE utm_source END
        WHERE id = ?
      `).run(
        visitorId,
        analyticsSessionId,
        now,
        hasExplicitLastPath ? 1 : 0,
        lastPath,
        nextLeadId,
        computed.status,
        computed.intentScore,
        detectedService,
        detectedService,
        extractedRequirements,
        extractedRequirements,
        extractedName,
        extractedName,
        extractedEmail,
        extractedEmail,
        extractedPhone,
        extractedPhone,
        deviceType,
        deviceType,
        country,
        utmSource,
        id
      );
    }

    const updated = toPlain(db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(id));
    if (updated?.analytics_session_id) {
      const isScoped = updated.status !== 'browsing' ? 1 : 0;
      db.prepare(`
        UPDATE analytics_sessions SET
          opened_chat = 1,
          has_intent = 1,
          has_scoped = MAX(has_scoped, ?),
          last_seen_at = MAX(last_seen_at, ?)
        WHERE session_id = ?
      `).run(isScoped, now, updated.analytics_session_id);
    }
    return updated;
  });
}

export function appendChatMessage({
  chatSessionId,
  chat_session_id,
  role,
  visibleContent,
  visible_content,
  rawTag = '',
  raw_tag,
  latencyMs = 0,
  latency_ms,
  approxTokens = 0,
  approx_tokens,
  createdAt,
  created_at,
} = {}) {
  const sessionId = cleanStr(chatSessionId ?? chat_session_id, 128);
  if (!sessionId) {
    throw new Error('appendChatMessage requires chatSessionId');
  }

  const normalizedRole = role === 'assistant' ? 'assistant' : 'user';
  const now = normalizeIso(createdAt ?? created_at);
  let text = typeof (visibleContent ?? visible_content) === 'string'
    ? (visibleContent ?? visible_content).trim()
    : '';
  let tagText = cleanStr(rawTag ?? raw_tag, 1200);

  const embeddedTag = parseLeadTag(text);
  if (embeddedTag) {
    if (!tagText) tagText = embeddedTag.raw;
    text = text.replace(/\[\[LEAD:[^\]]*\]\]/gi, '').trim();
  }
  const parsedTag = parseLeadTag(tagText);

  const safeContent = text.slice(0, 8000);
  const safeLatency = clampInt(latencyMs ?? latency_ms, 0, 600000, 0);
  const rawApprox = Number(approxTokens ?? approx_tokens);
  const safeTokens =
    Number.isFinite(rawApprox) && rawApprox > 0
      ? Math.round(rawApprox)
      : Math.max(1, Math.ceil(safeContent.length / 4));

  return withTransaction((db) => {
    let session = toPlain(db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(sessionId));
    if (!session) {
      session = upsertChatSession({ id: sessionId, startedAt: now, updatedAt: now });
    }

    const insertInfo = db
      .prepare(`
        INSERT INTO chat_messages (
          chat_session_id, created_at, role, visible_content, raw_tag, latency_ms, approx_tokens
        ) VALUES (?, ?, ?, ?, ?, ?, ?)
      `)
      .run(sessionId, now, normalizedRole, safeContent, tagText, safeLatency, safeTokens);

    const msgId = Number(insertInfo.lastInsertRowid);

    const nextUserTurns = session.user_turns + (normalizedRole === 'user' ? 1 : 0);
    const nextAssistantTurns = session.assistant_turns + (normalizedRole === 'assistant' ? 1 : 0);

    const userSignals =
      normalizedRole === 'user'
        ? extractUserSignals(safeContent)
        : { email: '', phone: '', name: '', inferredService: 'other' };

    let nextService = session.detected_service || 'other';
    if (parsedTag && parsedTag.serviceSlug !== 'other') {
      nextService = parsedTag.serviceSlug;
    } else if (nextService === 'other' && userSignals.inferredService !== 'other') {
      nextService = userSignals.inferredService;
    }

    let nextRequirements = session.extracted_requirements || '';
    if (parsedTag?.summary) {
      nextRequirements = parsedTag.summary;
    } else if (normalizedRole === 'user' && safeContent.length >= 16 && !nextRequirements) {
      nextRequirements = safeContent.slice(0, 600);
    }

    const nextName = userSignals.name || session.extracted_name || '';
    const nextEmail = userSignals.email || session.extracted_email || '';
    const nextPhone = userSignals.phone || session.extracted_phone || '';

    const computed = computeChatScoreAndStatus({
      userTurns: nextUserTurns,
      hasLeadTag: Boolean(parsedTag || tagText),
      hasContactInfo: Boolean(nextEmail || nextPhone),
      leadId: session.lead_id,
      prevScore: session.intent_score,
      prevStatus: session.status,
    });

    db.prepare(`
      UPDATE chat_sessions SET
        updated_at = MAX(updated_at, ?),
        user_turns = ?,
        assistant_turns = ?,
        status = ?,
        intent_score = ?,
        detected_service = ?,
        extracted_requirements = ?,
        extracted_name = ?,
        extracted_email = ?,
        extracted_phone = ?
      WHERE id = ?
    `).run(
      now,
      nextUserTurns,
      nextAssistantTurns,
      computed.status,
      computed.intentScore,
      nextService,
      nextRequirements,
      nextName,
      nextEmail,
      nextPhone,
      sessionId
    );

    const updatedSession = toPlain(
      db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(sessionId)
    );

    if (updatedSession?.analytics_session_id) {
      const hasScoped = nextUserTurns >= 1 || Boolean(parsedTag || tagText) ? 1 : 0;
      db.prepare(`
        UPDATE analytics_sessions SET
          opened_chat = 1,
          has_intent = 1,
          has_scoped = MAX(has_scoped, ?),
          last_seen_at = MAX(last_seen_at, ?)
        WHERE session_id = ?
      `).run(hasScoped, now, updatedSession.analytics_session_id);
    }

    const insertedMsg = toPlain(db.prepare('SELECT * FROM chat_messages WHERE id = ?').get(msgId));
    return {
      ...insertedMsg,
      session: updatedSession,
    };
  });
}

function buildChatWhereClauses(filters = {}, includeStatus = true) {
  const clauses = [];
  const params = [];

  if (includeStatus && filters.status && filters.status !== 'all') {
    clauses.push('cs.status = ?');
    params.push(String(filters.status).trim());
  }

  const svc = filters.service ?? filters.detected_service ?? filters.serviceSlug;
  if (svc && svc !== 'all') {
    clauses.push('cs.detected_service = ?');
    params.push(normalizeServiceSlug(String(svc)));
  }

  const searchVal = cleanStr(filters.search ?? filters.q, 200);
  if (searchVal) {
    const pattern = `%${searchVal.replace(/[%_]/g, '\\$&')}%`;
    clauses.push(
      `(cs.id LIKE ? ESCAPE '\\' OR cs.extracted_name LIKE ? ESCAPE '\\' OR cs.extracted_email LIKE ? ESCAPE '\\' OR cs.extracted_phone LIKE ? ESCAPE '\\' OR cs.extracted_requirements LIKE ? ESCAPE '\\' OR cs.entry_path LIKE ? ESCAPE '\\' OR EXISTS (SELECT 1 FROM chat_messages cm WHERE cm.chat_session_id = cs.id AND cm.visible_content LIKE ? ESCAPE '\\'))`
    );
    params.push(pattern, pattern, pattern, pattern, pattern, pattern, pattern);
  }

  const fromIso = parseStartDateBound(filters.from);
  if (fromIso) {
    clauses.push('cs.started_at >= ?');
    params.push(fromIso);
  }

  const toIso = parseEndDateBound(filters.to);
  if (toIso) {
    clauses.push('cs.started_at <= ?');
    params.push(toIso);
  }

  return {
    whereSql: clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '',
    params,
  };
}

export function listChatSessions(filters = {}) {
  const db = getCrmDb();
  const limit = clampInt(filters.limit ?? 80, 1, 500, 80);
  const offset = clampInt(filters.offset ?? 0, 0, 1000000, 0);

  const { whereSql, params } = buildChatWhereClauses(filters, true);
  const items = toPlainAll(
    db
      .prepare(`
        SELECT
          cs.*,
          (
            SELECT cm.visible_content
            FROM chat_messages cm
            WHERE cm.chat_session_id = cs.id
            ORDER BY cm.id DESC
            LIMIT 1
          ) AS last_message_preview
        FROM chat_sessions cs
        ${whereSql}
        ORDER BY cs.updated_at DESC, cs.started_at DESC
        LIMIT ? OFFSET ?
      `)
      .all(...params, limit, offset)
  );

  const totalRow = db
    .prepare(`SELECT COUNT(*) AS cnt FROM chat_sessions cs ${whereSql}`)
    .get(...params);
  const total = Number(totalRow?.cnt || 0);

  const baseFilter = buildChatWhereClauses(filters, false);
  const statusRows = db
    .prepare(
      `SELECT cs.status, COUNT(*) AS cnt FROM chat_sessions cs ${baseFilter.whereSql} GROUP BY cs.status`
    )
    .all(...baseFilter.params);

  const countsByStatus = {
    browsing: 0,
    scoping: 0,
    high_intent: 0,
    converted: 0,
    all: 0,
  };

  for (const row of statusRows) {
    const c = Number(row.cnt || 0);
    countsByStatus.all += c;
    if (Object.prototype.hasOwnProperty.call(countsByStatus, row.status)) {
      countsByStatus[row.status] = c;
    }
  }

  return { items, total, countsByStatus };
}

export function getChatSessionById(id) {
  const cleanId = cleanStr(id, 128);
  if (!cleanId) return null;

  const db = getCrmDb();
  const session = toPlain(db.prepare('SELECT * FROM chat_sessions WHERE id = ?').get(cleanId));
  if (!session) return null;

  const messages = toPlainAll(
    db
      .prepare('SELECT * FROM chat_messages WHERE chat_session_id = ? ORDER BY id ASC')
      .all(cleanId)
  );

  let lead = null;
  if (session.lead_id) {
    lead = toPlain(db.prepare('SELECT * FROM leads WHERE id = ?').get(session.lead_id));
  }
  if (!lead) {
    lead = toPlain(
      db
        .prepare('SELECT * FROM leads WHERE chat_session_id = ? ORDER BY id DESC LIMIT 1')
        .get(cleanId)
    );
  }

  return { session, messages, lead };
}

function safeParseJsonObject(raw) {
  if (typeof raw !== 'string' || !raw.trim()) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function getChatProfile(chatSessionId, opts = {}) {
  const cleanId = cleanStr(chatSessionId, 128);
  if (!cleanId) return null;

  const includeExpired = Boolean(opts?.includeExpired);
  const nowMs = Date.parse(normalizeIso(opts?.nowIso));
  const db = getCrmDb();
  const row = toPlain(
    db.prepare('SELECT * FROM chat_profiles WHERE chat_session_id = ?').get(cleanId)
  );
  if (!row) return null;

  if (!includeExpired && row.expires_at) {
    const expMs = Date.parse(row.expires_at);
    if (!Number.isNaN(expMs) && expMs <= nowMs) {
      return null;
    }
  }

  return {
    ...row,
    profile: safeParseJsonObject(row.profile_json),
  };
}

export function upsertChatProfile(data = {}) {
  const chatSessionId = cleanStr(data.chatSessionId ?? data.chat_session_id, 128);
  if (!chatSessionId) {
    throw new Error('upsertChatProfile requires chatSessionId');
  }

  const secretHash = cleanStr(data.sessionSecretHash ?? data.session_secret_hash, 256);
  const profileJson = normalizeJsonStr(
    data.profile ?? data.profileJson ?? data.profile_json ?? {},
    32000
  );
  const updatedAt = normalizeIso(data.updatedAt ?? data.updated_at);
  const rawExpires = data.expiresAt ?? data.expires_at;
  const expiresAt =
    rawExpires === null
      ? null
      : rawExpires !== undefined && rawExpires !== ''
        ? normalizeIso(rawExpires)
        : undefined;

  return withTransaction((db) => {
    const existing = toPlain(
      db.prepare('SELECT * FROM chat_profiles WHERE chat_session_id = ?').get(chatSessionId)
    );
    if (!existing && !secretHash) {
      throw new Error('upsertChatProfile requires sessionSecretHash for a new profile');
    }

    const nextExpires = expiresAt === undefined ? existing?.expires_at ?? null : expiresAt;
    db.prepare(`
      INSERT INTO chat_profiles (
        chat_session_id, session_secret_hash, profile_json, updated_at, expires_at
      ) VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(chat_session_id) DO UPDATE SET
        session_secret_hash = CASE
          WHEN excluded.session_secret_hash != '' THEN excluded.session_secret_hash
          ELSE chat_profiles.session_secret_hash
        END,
        profile_json = excluded.profile_json,
        updated_at = excluded.updated_at,
        expires_at = excluded.expires_at
    `).run(chatSessionId, secretHash, profileJson, updatedAt, nextExpires);

    const row = toPlain(
      db.prepare('SELECT * FROM chat_profiles WHERE chat_session_id = ?').get(chatSessionId)
    );
    return {
      ...row,
      profile: safeParseJsonObject(row.profile_json),
    };
  });
}

export function getBusinessReport(id, chatSessionId = null) {
  const cleanId = cleanStr(id, 128);
  if (!cleanId) return null;

  const cleanChatId = cleanStr(chatSessionId, 128);
  const db = getCrmDb();
  const row = cleanChatId
    ? toPlain(
        db
          .prepare('SELECT * FROM business_reports WHERE id = ? AND chat_session_id = ?')
          .get(cleanId, cleanChatId)
      )
    : toPlain(db.prepare('SELECT * FROM business_reports WHERE id = ?').get(cleanId));

  if (!row) return null;
  return {
    ...row,
    report: safeParseJsonObject(row.report_json),
    userEdits: safeParseJsonObject(row.user_edits_json),
  };
}

export function saveBusinessReport(data = {}) {
  const chatSessionId = cleanStr(data.chatSessionId ?? data.chat_session_id, 128);
  if (!chatSessionId) {
    throw new Error('saveBusinessReport requires chatSessionId');
  }

  const reportId =
    cleanStr(data.id, 128) || `rep_${randomUUID().replace(/-/g, '').slice(0, 16)}`;
  const reportJson = normalizeJsonStr(
    data.report ?? data.reportJson ?? data.report_json ?? {},
    64000
  );
  const userEditsJson = normalizeJsonStr(
    data.userEdits ?? data.userEditsJson ?? data.user_edits_json ?? {},
    32000
  );
  const createdAt = normalizeIso(data.createdAt ?? data.created_at);
  const updatedAt = normalizeIso(data.updatedAt ?? data.updated_at, createdAt);
  const explicitVersion = Number(data.version);

  return withTransaction((db) => {
    const existing = toPlain(
      db.prepare('SELECT * FROM business_reports WHERE id = ?').get(reportId)
    );
    let version;
    if (Number.isInteger(explicitVersion) && explicitVersion >= 1) {
      version = explicitVersion;
    } else if (existing) {
      version = Number(existing.version || 1) + 1;
    } else {
      const maxRow = db
        .prepare('SELECT MAX(version) AS max_ver FROM business_reports WHERE chat_session_id = ?')
        .get(chatSessionId);
      version = Number(maxRow?.max_ver || 0) + 1;
    }

    db.prepare(`
      INSERT INTO business_reports (
        id, chat_session_id, version, report_json, user_edits_json, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        version = excluded.version,
        report_json = excluded.report_json,
        user_edits_json = CASE
          WHEN excluded.user_edits_json != '{}' THEN excluded.user_edits_json
          ELSE business_reports.user_edits_json
        END,
        updated_at = excluded.updated_at
    `).run(reportId, chatSessionId, version, reportJson, userEditsJson, createdAt, updatedAt);

    return getBusinessReport(reportId);
  });
}

export function updateBusinessReportEdits(id, userEdits = {}, opts = {}) {
  const cleanId = cleanStr(id, 128);
  if (!cleanId) return null;

  const cleanChatId = cleanStr(opts?.chatSessionId ?? opts?.chat_session_id, 128);
  const updatedAt = normalizeIso(opts?.updatedAt ?? opts?.updated_at);

  return withTransaction((db) => {
    const existing = cleanChatId
      ? toPlain(
          db
            .prepare('SELECT * FROM business_reports WHERE id = ? AND chat_session_id = ?')
            .get(cleanId, cleanChatId)
        )
      : toPlain(db.prepare('SELECT * FROM business_reports WHERE id = ?').get(cleanId));

    if (!existing) return null;

    let nextEditsJson;
    if (userEdits && typeof userEdits === 'object' && !Array.isArray(userEdits)) {
      const merged = {
        ...safeParseJsonObject(existing.user_edits_json),
        ...userEdits,
      };
      nextEditsJson = normalizeJsonStr(merged, 32000);
    } else {
      nextEditsJson = normalizeJsonStr(userEdits, 32000);
    }

    db.prepare('UPDATE business_reports SET user_edits_json = ?, updated_at = ? WHERE id = ?').run(
      nextEditsJson,
      updatedAt,
      cleanId
    );

    return getBusinessReport(cleanId, cleanChatId || null);
  });
}

export function createConsentedAdvisorLead(input = {}, maybeConsent = null) {
  const sourceObj = maybeConsent && typeof maybeConsent === 'object' ? maybeConsent : input;
  const leadInput =
    maybeConsent && typeof maybeConsent === 'object'
      ? { ...input }
      : input.lead && typeof input.lead === 'object'
        ? { ...input.lead }
        : { ...input };

  const submissionId = cleanStr(
    sourceObj.submissionId ?? sourceObj.submission_id ?? input.submissionId ?? input.submission_id,
    128
  );
  if (!submissionId) {
    throw new Error('createConsentedAdvisorLead requires submissionId');
  }

  const chatSessionId = cleanStr(
    sourceObj.chatSessionId ??
      sourceObj.chat_session_id ??
      leadInput.chatSessionId ??
      leadInput.chat_session_id,
    128
  );
  if (!chatSessionId) {
    throw new Error('createConsentedAdvisorLead requires chatSessionId');
  }

  const shareReport = Boolean(sourceObj.shareReport ?? sourceObj.share_report) ? 1 : 0;
  const shareTranscript = Boolean(sourceObj.shareTranscript ?? sourceObj.share_transcript) ? 1 : 0;
  const marketingOptIn = Boolean(sourceObj.marketingOptIn ?? sourceObj.marketing_opt_in) ? 1 : 0;
  const privacyVersion = cleanStr(
    sourceObj.privacyVersion ?? sourceObj.privacy_version,
    64,
    'v1'
  );
  const consentedAt = normalizeIso(sourceObj.consentedAt ?? sourceObj.consented_at);

  const normalizedLeadInput = {
    ...leadInput,
    chatSessionId,
    source: leadInput.source || 'probo_chat_card',
  };

  const fingerprint =
    cleanStr(sourceObj.fingerprint ?? input.fingerprint, 256) ||
    createHash('sha256')
      .update(
        JSON.stringify([
          cleanStr(normalizedLeadInput.name, 160),
          cleanStr(normalizedLeadInput.email, 254).toLowerCase(),
          cleanStr(normalizedLeadInput.phone, 60),
          cleanStr(normalizedLeadInput.company, 160),
          normalizeServiceSlug(
            normalizedLeadInput.serviceSlug ??
              normalizedLeadInput.service_slug ??
              normalizedLeadInput.projectType ??
              'other'
          ),
          cleanStr(normalizedLeadInput.brief ?? normalizedLeadInput.message, 5000),
          ...(validOffer(normalizedLeadInput.offerId,normalizedLeadInput.projectType) ? [normalizedLeadInput.offerId] : []),
          chatSessionId,
          shareReport,
          shareTranscript,
          marketingOptIn,
          privacyVersion,
          ...(normalizedLeadInput.sms?.granted ? ['sms:true'] : []),
        ])
      )
      .digest('hex');

  return withTransaction((db) => {
    const existingConsent = toPlain(
      db.prepare('SELECT * FROM lead_consents WHERE submission_id = ?').get(submissionId)
    );
    if (existingConsent) {
      const receipt = db
        .prepare('SELECT fingerprint FROM contact_submission_receipts WHERE submission_id = ?')
        .get(submissionId);
      if (receipt && receipt.fingerprint !== fingerprint) {
        const error = new Error('Submission ID was already used with different details.');
        error.code = 'CONTACT_SUBMISSION_CONFLICT';
        throw error;
      }
      const lead = toPlain(
        db.prepare('SELECT * FROM leads WHERE id = ?').get(existingConsent.lead_id)
      );
      return { lead, consent: existingConsent, replayed: true };
    }

    const accepted = createContactLeadOnce(normalizedLeadInput, submissionId, fingerprint);
    if (!accepted?.lead?.id) {
      throw new Error('Lead was not saved.');
    }

    db.prepare(`
      INSERT INTO lead_consents (
        lead_id, chat_session_id, submission_id,
        share_report, share_transcript, marketing_opt_in,
        privacy_version, consented_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      accepted.lead.id,
      chatSessionId,
      submissionId,
      shareReport,
      shareTranscript,
      marketingOptIn,
      privacyVersion,
      consentedAt
    );

    const consent = toPlain(
      db.prepare('SELECT * FROM lead_consents WHERE submission_id = ?').get(submissionId)
    );
    return { lead: accepted.lead, consent, replayed: Boolean(accepted.replayed) };
  });
}

const VALID_PRESETS = new Set(['24h', '7d', '30d', '90d', 'mtd', 'custom']);
const VALID_COMPARES = new Set(['prev_period', 'prev_year']);
const VALID_BUCKETS = new Set(['hour', 'day', 'week']);

export function resolvePeriodRange({
  preset = '7d',
  compare = 'prev_period',
  from,
  to,
  bucket,
  now,
} = {}) {
  const nowMs =
    now !== undefined && !Number.isNaN(Date.parse(String(now)))
      ? Date.parse(String(now))
      : Date.now();

  let resolvedPreset = VALID_PRESETS.has(preset) ? preset : '7d';
  if (from && to && preset !== 'custom') {
    resolvedPreset = 'custom';
  }

  const resolvedCompare = VALID_COMPARES.has(compare) ? compare : 'prev_period';

  let fromMs;
  let toMs = nowMs;

  if (resolvedPreset === 'custom') {
    const parsedFrom = parseStartDateBound(from);
    const parsedTo = parseEndDateBound(to);
    fromMs = parsedFrom ? Date.parse(parsedFrom) : nowMs - 7 * DAY_MS;
    toMs = parsedTo ? Date.parse(parsedTo) : nowMs;
    if (fromMs > toMs) {
      const tmp = fromMs;
      fromMs = toMs;
      toMs = tmp;
    }
    if (toMs - fromMs < 60 * 1000) {
      toMs = fromMs + DAY_MS;
    }
  } else if (resolvedPreset === '24h') {
    fromMs = toMs - 24 * HOUR_MS;
  } else if (resolvedPreset === '30d') {
    fromMs = toMs - 30 * DAY_MS;
  } else if (resolvedPreset === '90d') {
    fromMs = toMs - 90 * DAY_MS;
  } else if (resolvedPreset === 'mtd') {
    const d = new Date(toMs);
    fromMs = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1, 0, 0, 0, 0);
    if (toMs - fromMs < HOUR_MS) {
      fromMs = toMs - 24 * HOUR_MS;
    }
  } else {
    resolvedPreset = '7d';
    fromMs = toMs - 7 * DAY_MS;
  }

  const durationMs = Math.max(60 * 1000, toMs - fromMs);
  let compareFromMs;
  let compareToMs;

  if (resolvedCompare === 'prev_year') {
    compareFromMs = fromMs - 365 * DAY_MS;
    compareToMs = toMs - 365 * DAY_MS;
  } else {
    compareToMs = fromMs;
    compareFromMs = fromMs - durationMs;
  }

  let resolvedBucket;
  if (VALID_BUCKETS.has(bucket)) {
    resolvedBucket = bucket;
  } else {
    const totalHours = durationMs / HOUR_MS;
    const totalDays = durationMs / DAY_MS;
    if (totalHours <= 48) {
      resolvedBucket = 'hour';
    } else if (totalDays <= 90) {
      resolvedBucket = 'day';
    } else {
      resolvedBucket = 'week';
    }
  }

  const days = Math.max(1, round1(durationMs / DAY_MS));

  return {
    preset: resolvedPreset,
    compare: resolvedCompare,
    bucket: resolvedBucket,
    from: new Date(fromMs).toISOString(),
    to: new Date(toMs).toISOString(),
    compareFrom: new Date(compareFromMs).toISOString(),
    compareTo: new Date(compareToMs).toISOString(),
    days,
  };
}

const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatBucketLabel(tsMs, bucket) {
  const d = new Date(tsMs);
  const mon = SHORT_MONTHS[d.getUTCMonth()];
  const day = d.getUTCDate();
  if (bucket === 'hour') {
    const hh = String(d.getUTCHours()).padStart(2, '0');
    return `${hh}:00`;
  }
  return `${mon} ${day}`;
}

// Correct ambiguous legacy Facebook referrals at read time, preserving raw attribution.
function reportedChannel(row) {
  if (row?.channel !== 'Paid Ads') return row?.channel;
  return classifyTrafficChannel({
    referrer: row.referrer, utmSource: row.utm_source, utmMedium: row.utm_medium,
    hasClickId: true,
  });
}

export function getAnalyticsOverview(queryOpts = {}) {
  const db = getCrmDb();
  const range = resolvePeriodRange(queryOpts);
  const tzOffsetMin = clampInt(queryOpts.tzOffsetMin ?? 0, -840, 840, 0);

  const curFrom = range.from;
  const curTo = range.to;
  const prevFrom = range.compareFrom;
  const prevTo = range.compareTo;
  const prevUpperOp = range.compare === 'prev_year' ? '<=' : '<';

  const sessionsFor = (from, to, upperOp) => {
    const rows = db.prepare(`
      SELECT s.*, x.reason AS excluded FROM analytics_sessions s
      LEFT JOIN analytics_session_exclusions x USING (session_id)
      WHERE started_at >= ? AND started_at ${upperOp} ? ORDER BY started_at ASC
    `).all(from, to);
    const sessions = rows.filter(s => !s.excluded);
    for (const s of sessions) s.channel = reportedChannel(s);
    return { sessions, excluded: rows.length - sessions.length };
  };
  const { sessions: curSessions, excluded: excludedSessions } = sessionsFor(curFrom, curTo, '<=');
  const { sessions: prevSessions } = sessionsFor(prevFrom, prevTo, prevUpperOp);

  const curLeads = db
    .prepare(
      'SELECT * FROM leads WHERE created_at >= ? AND created_at <= ? ORDER BY created_at ASC'
    )
    .all(curFrom, curTo);

  const prevLeads = db
    .prepare(
      `SELECT * FROM leads WHERE created_at >= ? AND created_at ${prevUpperOp} ? ORDER BY created_at ASC`
    )
    .all(prevFrom, prevTo);

  const curChats = db
    .prepare(
      'SELECT * FROM chat_sessions WHERE started_at >= ? AND started_at <= ? ORDER BY started_at ASC'
    )
    .all(curFrom, curTo);

  const prevChats = db
    .prepare(
      `SELECT * FROM chat_sessions WHERE started_at >= ? AND started_at ${prevUpperOp} ? ORDER BY started_at ASC`
    )
    .all(prevFrom, prevTo);

  const summarizeSessions = (rows) => {
    const visitorSet = new Set();
    const engagedVisitorSet = new Set();
    const intentVisitorSet = new Set();
    const scopedVisitorSet = new Set();
    const convertedVisitorSet = new Set();

    let sessionsCount = 0;
    let pageviewsSum = 0;
    let engagedMsSum = 0;
    let scrollPctSum = 0;
    let bounceCount = 0;

    for (const s of rows) {
      sessionsCount += 1;
      visitorSet.add(s.visitor_id);
      pageviewsSum += Number(s.pageviews || 0);
      engagedMsSum += Number(s.engaged_ms || 0);
      scrollPctSum += Number(s.max_scroll_pct || 0);

      const isBounce =
        Number(s.pageviews || 0) <= 1 &&
        Number(s.engaged_ms || 0) < 10000 &&
        Number(s.opened_chat || 0) === 0 &&
        Number(s.converted_lead || 0) === 0;
      if (isBounce) bounceCount += 1;

      const isEngaged =
        Number(s.engaged_ms || 0) >= 15000 ||
        Number(s.max_scroll_pct || 0) >= 50 ||
        Number(s.pageviews || 0) >= 2;
      if (isEngaged) engagedVisitorSet.add(s.visitor_id);

      const isIntent =
        Number(s.has_intent || 0) === 1 ||
        Number(s.opened_chat || 0) === 1 ||
        Number(s.converted_lead || 0) === 1;
      if (isIntent) intentVisitorSet.add(s.visitor_id);

      const isScoped =
        Number(s.has_scoped || 0) === 1 || Number(s.converted_lead || 0) === 1;
      if (isScoped) scopedVisitorSet.add(s.visitor_id);

      // Keep the raw session and engagement metrics intact. A marked QA visit isn't a sales lead.
      if (Number(s.converted_lead || 0) === 1 && s.utm_source !== 'projekts_qa') {
        convertedVisitorSet.add(s.visitor_id);
      }
    }

    return {
      visitors: visitorSet.size,
      sessions: sessionsCount,
      pageviews: pageviewsSum,
      pagesPerSession: sessionsCount > 0 ? round2(pageviewsSum / sessionsCount) : 0,
      avgEngagedSec: sessionsCount > 0 ? round1(engagedMsSum / sessionsCount / 1000) : 0,
      avgScrollPct: sessionsCount > 0 ? round1(scrollPctSum / sessionsCount) : 0,
      bounceRatePct: sessionsCount > 0 ? round2((bounceCount / sessionsCount) * 100) : 0,
      funnelCounts: {
        visitors: visitorSet.size,
        engaged: engagedVisitorSet.size,
        intent: intentVisitorSet.size,
        scoped: scopedVisitorSet.size,
        leads: convertedVisitorSet.size,
      },
    };
  };

  const curStat = summarizeSessions(curSessions);
  const prevStat = summarizeSessions(prevSessions);

  let curFormLeads = 0;
  let curChatLeads = 0;
  let curContactFormLeads = 0;
  for (const l of curLeads) {
    if (l.source === 'probo_chat_card' || l.source === 'probo_chat_inline') {
      curChatLeads += 1;
    } else {
      curFormLeads += 1;
      if (l.source === 'contact_form') curContactFormLeads += 1;
    }
  }

  const curLeadsCount = curLeads.length;
  const prevLeadsCount = prevLeads.length;

  const curConvRate =
    curStat.visitors > 0 ? round2((curLeadsCount / curStat.visitors) * 100) : 0;
  const prevConvRate =
    prevStat.visitors > 0 ? round2((prevLeadsCount / prevStat.visitors) * 100) : 0;

  const curChatSessionsCount = curChats.length;
  const prevChatSessionsCount = prevChats.length;
  const curConvertedChats = curChats.filter(
    (c) => c.status === 'converted' || c.lead_id !== null
  ).length;
  const prevConvertedChats = prevChats.filter(
    (c) => c.status === 'converted' || c.lead_id !== null
  ).length;

  const curChatConvRate =
    curChatSessionsCount > 0 ? round2((curConvertedChats / curChatSessionsCount) * 100) : 0;
  const prevChatConvRate =
    prevChatSessionsCount > 0 ? round2((prevConvertedChats / prevChatSessionsCount) * 100) : 0;

  const kpis = {
    visitors: buildCountMetric(curStat.visitors, prevStat.visitors),
    sessions: buildCountMetric(curStat.sessions, prevStat.sessions),
    pageviews: buildCountMetric(curStat.pageviews, prevStat.pageviews),
    pagesPerSession: buildCountMetric(curStat.pagesPerSession, prevStat.pagesPerSession),
    leads: buildCountMetric(curLeadsCount, prevLeadsCount, {
      formLeads: curFormLeads,
      chatLeads: curChatLeads,
    }),
    conversionRatePct: buildRateMetric(curConvRate, prevConvRate),
    chatSessions: buildCountMetric(curChatSessionsCount, prevChatSessionsCount),
    chatConversionRatePct: buildRateMetric(curChatConvRate, prevChatConvRate),
    avgEngagedSec: buildCountMetric(curStat.avgEngagedSec, prevStat.avgEngagedSec),
    avgScrollPct: buildRateMetric(curStat.avgScrollPct, prevStat.avgScrollPct),
    bounceRatePct: buildRateMetric(curStat.bounceRatePct, prevStat.bounceRatePct),
  };

  // Aligned time-series buckets
  const fromMs = Date.parse(curFrom);
  const toMs = Date.parse(curTo);
  const compareFromMs = Date.parse(prevFrom);
  const durationMs = Math.max(60 * 1000, toMs - fromMs);
  const stepMs =
    range.bucket === 'hour' ? HOUR_MS : range.bucket === 'week' ? 7 * DAY_MS : DAY_MS;
  const bucketCount = Math.min(180, Math.max(1, Math.ceil(durationMs / stepMs)));

  const buckets = Array.from({ length: bucketCount }, (_, i) => {
    const startMs = fromMs + i * stepMs;
    const prevStartMs = compareFromMs + i * stepMs;
    return {
      index: i,
      label: formatBucketLabel(startMs, range.bucket),
      currentBucketStart: new Date(startMs).toISOString(),
      compareLabel: formatBucketLabel(prevStartMs, range.bucket),
      visitorSet: new Set(),
      prevVisitorSet: new Set(),
      sessions: 0,
      prevSessions: 0,
      pageviews: 0,
      prevPageviews: 0,
      leads: 0,
      prevLeads: 0,
      chatSessions: 0,
      prevChatSessions: 0,
    };
  });

  const bucketIdx = (iso, originMs) => {
    const ts = Date.parse(iso);
    if (Number.isNaN(ts)) return 0;
    return Math.min(bucketCount - 1, Math.max(0, Math.floor((ts - originMs) / stepMs)));
  };

  for (const s of curSessions) {
    const b = buckets[bucketIdx(s.started_at, fromMs)];
    b.visitorSet.add(s.visitor_id);
    b.sessions += 1;
    b.pageviews += Number(s.pageviews || 0);
  }
  for (const s of prevSessions) {
    const b = buckets[bucketIdx(s.started_at, compareFromMs)];
    b.prevVisitorSet.add(s.visitor_id);
    b.prevSessions += 1;
    b.prevPageviews += Number(s.pageviews || 0);
  }
  for (const l of curLeads) {
    buckets[bucketIdx(l.created_at, fromMs)].leads += 1;
  }
  for (const l of prevLeads) {
    buckets[bucketIdx(l.created_at, compareFromMs)].prevLeads += 1;
  }
  for (const c of curChats) {
    buckets[bucketIdx(c.started_at, fromMs)].chatSessions += 1;
  }
  for (const c of prevChats) {
    buckets[bucketIdx(c.started_at, compareFromMs)].prevChatSessions += 1;
  }

  const series = buckets.map((b) => {
    const visitors = b.visitorSet.size;
    const prevVisitors = b.prevVisitorSet.size;
    return {
      index: b.index,
      label: b.label,
      currentBucketStart: b.currentBucketStart,
      compareLabel: b.compareLabel,
      visitors,
      prevVisitors,
      sessions: b.sessions,
      prevSessions: b.prevSessions,
      pageviews: b.pageviews,
      prevPageviews: b.prevPageviews,
      leads: b.leads,
      prevLeads: b.prevLeads,
      chatSessions: b.chatSessions,
      prevChatSessions: b.prevChatSessions,
      conversionRatePct: visitors > 0 ? round2((b.leads / visitors) * 100) : 0,
      prevConversionRatePct: prevVisitors > 0 ? round2((b.prevLeads / prevVisitors) * 100) : 0,
    };
  });

  if (queryOpts.snapshot) {
    const sessionsByChannel = new Map();
    for (const session of curSessions) {
      const channel = CHANNEL_SET.has(session.channel) ? session.channel : 'Direct';
      sessionsByChannel.set(channel, (sessionsByChannel.get(channel) || 0) + 1);
    }
    return {
      range: { preset: range.preset, from: range.from, to: range.to },
      visitors: curStat.visitors,
      excludedSessions,
      formLeads: curContactFormLeads,
      proboLeads: curChatLeads,
      proboChats: curChatSessionsCount,
      trend: series.map((bucket) => bucket.visitors),
      channels: [...sessionsByChannel]
        .map(([name, sessions]) => ({ name, sessions }))
        .sort((a, b) => b.sessions - a.sessions || a.name.localeCompare(b.name)),
    };
  }

  // 5-stage conversion funnel
  const funnelDefs = [
    { key: 'visitors', label: 'Visitors' },
    { key: 'engaged', label: 'Engaged' },
    { key: 'intent', label: 'Intent' },
    { key: 'scoped', label: 'Scoped' },
    { key: 'leads', label: 'Converted Leads' },
  ];

  const topCur = curStat.funnelCounts.visitors;
  const topPrev = prevStat.funnelCounts.visitors;

  const funnel = funnelDefs.map((step, idx) => {
    const current = curStat.funnelCounts[step.key];
    const previous = prevStat.funnelCounts[step.key];
    const prevStepCurrent =
      idx === 0 ? current : curStat.funnelCounts[funnelDefs[idx - 1].key];

    const rateFromTopPct =
      topCur > 0 ? (idx === 0 ? 100 : round1((current / topCur) * 100)) : 0;
    const prevRateFromTopPct =
      topPrev > 0 ? (idx === 0 ? 100 : round1((previous / topPrev) * 100)) : 0;
    const stepRatePct =
      idx === 0
        ? topCur > 0
          ? 100
          : 0
        : prevStepCurrent > 0
          ? round1(Math.min(100, (current / prevStepCurrent) * 100))
          : 0;

    return {
      key: step.key,
      label: step.label,
      current,
      previous,
      rateFromTopPct,
      prevRateFromTopPct,
      stepRatePct,
      deltaPct: calcDeltaPct(current, previous),
    };
  });

  // Channels breakdown
  const channelMap = new Map();
  for (const ch of CANONICAL_CHANNELS) {
    channelMap.set(ch, {
      channel: ch,
      visitorSet: new Set(),
      prevVisitorSet: new Set(),
      sessions: 0,
      leads: 0,
      prevLeads: 0,
    });
  }

  const ensureChannelBucket = (rawCh) => {
    const ch = CHANNEL_SET.has(rawCh) ? rawCh : 'Direct';
    return channelMap.get(ch);
  };

  for (const s of curSessions) {
    const entry = ensureChannelBucket(s.channel);
    entry.visitorSet.add(s.visitor_id);
    entry.sessions += 1;
  }
  for (const s of prevSessions) {
    const entry = ensureChannelBucket(s.channel);
    entry.prevVisitorSet.add(s.visitor_id);
  }
  for (const l of curLeads) {
    ensureChannelBucket(reportedChannel(l)).leads += 1;
  }
  for (const l of prevLeads) {
    ensureChannelBucket(reportedChannel(l)).prevLeads += 1;
  }

  const channels = Array.from(channelMap.values())
    .map((entry) => {
      const visitors = entry.visitorSet.size;
      const prevVisitors = entry.prevVisitorSet.size;
      return {
        channel: entry.channel,
        visitors,
        prevVisitors,
        deltaPct: calcDeltaPct(visitors, prevVisitors),
        sessions: entry.sessions,
        leads: entry.leads,
        prevLeads: entry.prevLeads,
        conversionRatePct: visitors > 0 ? round2((entry.leads / visitors) * 100) : 0,
      };
    })
    .sort((a, b) => b.visitors - a.visitors || b.sessions - a.sessions || b.leads - a.leads);

  // Top 15 UTM campaigns
  const campaignMap = new Map();
  const ensureCampaign = (srcRaw, medRaw, campRaw) => {
    const source = srcRaw || '(not set)';
    const medium = medRaw || '(not set)';
    const campaign = campRaw || '(not set)';
    const k = `${source}\u0000${medium}\u0000${campaign}`;
    let item = campaignMap.get(k);
    if (!item) {
      item = { source, medium, campaign, visitorSet: new Set(), sessions: 0, leads: 0 };
      campaignMap.set(k, item);
    }
    return item;
  };

  for (const s of curSessions) {
    if (s.utm_source || s.utm_medium || s.utm_campaign) {
      const item = ensureCampaign(s.utm_source, s.utm_medium, s.utm_campaign);
      item.visitorSet.add(s.visitor_id);
      item.sessions += 1;
    }
  }
  for (const l of curLeads) {
    if (l.utm_source || l.utm_medium || l.utm_campaign) {
      const item = ensureCampaign(l.utm_source, l.utm_medium, l.utm_campaign);
      item.leads += 1;
    }
  }

  const campaigns = Array.from(campaignMap.values())
    .map((item) => {
      const visitors = item.visitorSet.size;
      return {
        source: item.source,
        medium: item.medium,
        campaign: item.campaign,
        visitors,
        sessions: item.sessions,
        leads: item.leads,
        conversionRatePct: visitors > 0 ? round2((item.leads / visitors) * 100) : 0,
      };
    })
    .sort((a, b) => b.leads - a.leads || b.visitors - a.visitors || b.sessions - a.sessions)
    .slice(0, 15);

  // Top 20 pages
  const curEvents = db
    .prepare(
      `SELECT session_id, visitor_id, event_type, path, scroll_pct, duration_ms FROM analytics_events
       WHERE created_at >= ? AND created_at <= ? AND session_id NOT IN (SELECT session_id FROM analytics_session_exclusions)`
    )
    .all(curFrom, curTo);

  const prevPageviewRows = db
    .prepare(
      `SELECT path, COUNT(*) AS cnt FROM analytics_events WHERE event_type = 'pageview' AND created_at >= ? AND created_at ${prevUpperOp} ?
       AND session_id NOT IN (SELECT session_id FROM analytics_session_exclusions) GROUP BY path`
    )
    .all(prevFrom, prevTo);

  const prevViewsByPath = new Map();
  for (const r of prevPageviewRows) {
    prevViewsByPath.set(r.path, Number(r.cnt || 0));
  }

  const pageMap = new Map();
  const ensurePage = (p) => {
    const cleanP = p || '/';
    let rec = pageMap.get(cleanP);
    if (!rec) {
      rec = {
        path: cleanP,
        views: 0,
        visitorSet: new Set(),
        sessionSet: new Set(),
        maxScrollBySession: new Map(),
        durationMsSum: 0,
        chatOpenSessions: new Set(),
        entries: 0,
        exits: 0,
        leads: 0,
      };
      pageMap.set(cleanP, rec);
    }
    return rec;
  };

  for (const ev of curEvents) {
    const rec = ensurePage(ev.path);
    rec.visitorSet.add(ev.visitor_id);
    rec.sessionSet.add(ev.session_id);
    rec.durationMsSum += Number(ev.duration_ms || 0);

    const prevMax = rec.maxScrollBySession.get(ev.session_id) || 0;
    const sc = Number(ev.scroll_pct || 0);
    if (sc > prevMax) rec.maxScrollBySession.set(ev.session_id, sc);

    if (ev.event_type === 'pageview') rec.views += 1;
    if (ev.event_type === 'chat_open') rec.chatOpenSessions.add(ev.session_id);
  }

  for (const s of curSessions) {
    const entryRec = ensurePage(s.entry_path);
    entryRec.entries += 1;
    entryRec.visitorSet.add(s.visitor_id);

    const exitRec = ensurePage(s.exit_path);
    exitRec.exits += 1;
  }

  for (const c of curChats) {
    const p = c.entry_path || '/';
    const rec = ensurePage(p);
    rec.chatOpenSessions.add(c.analytics_session_id || `chat:${c.id}`);
  }

  for (const l of curLeads) {
    ensurePage(l.page_path || '/').leads += 1;
  }

  const topPages = Array.from(pageMap.values())
    .map((rec) => {
      const views = Math.max(rec.views, rec.entries > 0 && rec.views === 0 ? rec.entries : rec.views);
      const prevViews = prevViewsByPath.get(rec.path) || 0;
      const denomSessions = Math.max(1, rec.sessionSet.size || rec.entries || 1);
      let scrollTotal = 0;
      for (const sc of rec.maxScrollBySession.values()) scrollTotal += sc;
      const scrollSessions = rec.maxScrollBySession.size;

      return {
        path: rec.path,
        views,
        prevViews,
        deltaPct: calcDeltaPct(views, prevViews),
        visitors: rec.visitorSet.size,
        entries: rec.entries,
        exits: rec.exits,
        avgEngagedSec: rec.durationMsSum > 0 ? round1(rec.durationMsSum / denomSessions / 1000) : 0,
        avgScrollPct: scrollSessions > 0 ? round1(scrollTotal / scrollSessions) : 0,
        chatOpens: rec.chatOpenSessions.size,
        leads: rec.leads,
      };
    })
    .filter((p) => p.views > 0 || p.entries > 0 || p.leads > 0 || p.chatOpens > 0)
    .sort((a, b) => b.views - a.views || b.leads - a.leads || b.entries - a.entries)
    .slice(0, 20);

  // Devices, Tiers, OS, Browsers, Countries
  const curSessionById = new Map(curSessions.map((s) => [s.session_id, s]));

  const buildDimArray = ({ fixedKeys = null, curGetKey, leadGetKey, limit = 10 }) => {
    const map = new Map();
    if (fixedKeys) {
      for (const fk of fixedKeys) {
        map.set(fk, { key: fk, count: 0, prevCount: 0, leads: 0 });
      }
    }
    const ensure = (k) => {
      const cleanK = k || 'Other';
      let item = map.get(cleanK);
      if (!item) {
        item = { key: cleanK, count: 0, prevCount: 0, leads: 0 };
        map.set(cleanK, item);
      }
      return item;
    };

    for (const s of curSessions) {
      ensure(curGetKey(s)).count += 1;
    }
    for (const s of prevSessions) {
      const k = curGetKey(s);
      if (!fixedKeys || map.has(k)) {
        ensure(k).prevCount += 1;
      }
    }
    for (const l of curLeads) {
      const k = leadGetKey(l);
      if (k && (!fixedKeys || map.has(k))) {
        ensure(k).leads += 1;
      }
    }

    const list = Array.from(map.values());
    if (fixedKeys) {
      return list.sort((a, b) => b.count - a.count || fixedKeys.indexOf(a.key) - fixedKeys.indexOf(b.key));
    }
    return list
      .filter((x) => x.count > 0 || x.leads > 0)
      .sort((a, b) => b.count - a.count || b.leads - a.leads)
      .slice(0, limit);
  };

  const devices = {
    types: buildDimArray({
      fixedKeys: ['desktop', 'mobile', 'tablet'],
      curGetKey: (s) => normalizeDeviceType(s.device_type, 'desktop'),
      leadGetKey: (l) => normalizeDeviceType(l.device_type, 'desktop'),
    }),
    tiers: buildDimArray({
      fixedKeys: ['high', 'mid', 'low'],
      curGetKey: (s) => normalizeDeviceTier(s.device_tier, 'high'),
      leadGetKey: (l) => normalizeDeviceTier(l.device_tier, 'high'),
    }),
    os: buildDimArray({
      curGetKey: (s) => s.os || 'Other',
      leadGetKey: (l) => curSessionById.get(l.session_id)?.os || '',
      limit: 8,
    }),
    browsers: buildDimArray({
      curGetKey: (s) => s.browser || 'Other',
      leadGetKey: (l) => curSessionById.get(l.session_id)?.browser || '',
      limit: 8,
    }),
    countries: buildDimArray({
      curGetKey: (s) => s.country || 'Unknown',
      leadGetKey: (l) => l.country || curSessionById.get(l.session_id)?.country || 'Unknown',
      limit: 12,
    }),
  };

  // 7 x 24 Heatmap (168 slots: dow 0..6 Sun..Sat, hour 0..23)
  const heatmap = [];
  for (let dow = 0; dow < 7; dow += 1) {
    for (let hour = 0; hour < 24; hour += 1) {
      heatmap.push({ dow, hour, sessions: 0, leads: 0 });
    }
  }

  const slotIndex = (iso) => {
    const ts = Date.parse(iso);
    if (Number.isNaN(ts)) return -1;
    const shifted = new Date(ts + tzOffsetMin * 60000);
    return shifted.getUTCDay() * 24 + shifted.getUTCHours();
  };

  for (const s of curSessions) {
    const idx = slotIndex(s.started_at);
    if (idx >= 0 && idx < 168) heatmap[idx].sessions += 1;
  }
  for (const l of curLeads) {
    const idx = slotIndex(l.created_at);
    if (idx >= 0 && idx < 168) heatmap[idx].leads += 1;
  }

  // Commercial pipeline disposition & AI unit economics (guarded against division by zero)
  const qualifiedStatusSet = new Set(['scoping', 'proposal', 'won']);
  const pipelineStatusSet = new Set(['scoping', 'proposal']);
  const dispositionMap = new Map([
    ['new', { status: 'new', label: 'New', count: 0, value: 0 }],
    ['contacted', { status: 'contacted', label: 'Contacted', count: 0, value: 0 }],
    ['scoping', { status: 'scoping', label: 'Scoping', count: 0, value: 0 }],
    ['proposal', { status: 'proposal', label: 'Proposal', count: 0, value: 0 }],
    ['won', { status: 'won', label: 'Won / Signed', count: 0, value: 0 }],
    ['lost', { status: 'lost', label: 'Lost', count: 0, value: 0 }],
  ]);

  let qualifiedLeads = 0;
  let wonLeads = 0;
  let signedProjectValue = 0;
  let pipelineValue = 0;
  let totalEstimatedValue = 0;
  let proboAttributedLeads = 0;
  let proboQualifiedLeads = 0;
  let proboSignedValue = 0;

  for (const l of curLeads) {
    const val =
      l.estimated_value !== null && l.estimated_value !== undefined && Number.isFinite(Number(l.estimated_value))
        ? Number(l.estimated_value)
        : 0;
    const statusKey = dispositionMap.has(l.status) ? l.status : 'new';
    const bucket = dispositionMap.get(statusKey);
    bucket.count += 1;
    bucket.value = round2(bucket.value + val);

    totalEstimatedValue = round2(totalEstimatedValue + val);
    if (qualifiedStatusSet.has(l.status)) qualifiedLeads += 1;
    if (pipelineStatusSet.has(l.status)) pipelineValue = round2(pipelineValue + val);
    if (l.status === 'won') {
      wonLeads += 1;
      signedProjectValue = round2(signedProjectValue + val);
    }

    const isProbo =
      l.source === 'probo_chat_card' ||
      l.source === 'probo_chat_inline' ||
      Boolean(l.chat_session_id);
    if (isProbo) {
      proboAttributedLeads += 1;
      if (qualifiedStatusSet.has(l.status)) proboQualifiedLeads += 1;
      if (l.status === 'won') proboSignedValue = round2(proboSignedValue + val);
    }
  }

  const tokenAgg = db
    .prepare(
      `
      SELECT
        COALESCE(SUM(cm.approx_tokens), 0) AS total_tokens,
        COALESCE(SUM(CASE WHEN cm.role = 'user' THEN cm.approx_tokens ELSE 0 END), 0) AS input_tokens,
        COALESCE(SUM(CASE WHEN cm.role = 'assistant' THEN cm.approx_tokens ELSE 0 END), 0) AS output_tokens
      FROM chat_messages cm
      INNER JOIN chat_sessions cs ON cs.id = cm.chat_session_id
      WHERE cs.started_at >= ? AND cs.started_at <= ?
      `
    )
    .get(curFrom, curTo);

  const chatTokensTotal = Math.max(0, Number(tokenAgg?.total_tokens || 0));
  const chatInputTokens = Math.max(0, Number(tokenAgg?.input_tokens || 0));
  const chatOutputTokens = Math.max(0, Number(tokenAgg?.output_tokens || 0));
  // gpt-5.4-mini reference rates ($0.75/1M input, $4.50/1M output) applied to stored approx_tokens
  const estimatedTokenCostUsd = round4(
    (chatInputTokens / 1_000_000) * 0.75 + (chatOutputTokens / 1_000_000) * 4.5
  );
  const tokensPerConversation =
    curChatSessionsCount > 0 ? round1(chatTokensTotal / curChatSessionsCount) : 0;
  const costPerConversationUsd =
    curChatSessionsCount > 0 ? round4(estimatedTokenCostUsd / curChatSessionsCount) : null;
  const tokensPerProboQualifiedLead =
    proboQualifiedLeads > 0 ? round1(chatTokensTotal / proboQualifiedLeads) : null;
  const costPerProboQualifiedLeadUsd =
    proboQualifiedLeads > 0 ? round4(estimatedTokenCostUsd / proboQualifiedLeads) : null;

  const commercial = {
    qualifiedLeads,
    wonLeads,
    signedProjectValue,
    pipelineValue,
    totalEstimatedValue,
    proboAttributedLeads,
    proboQualifiedLeads,
    proboSignedValue,
    disposition: Array.from(dispositionMap.values()),
    chatTokensTotal,
    chatInputTokens,
    chatOutputTokens,
    estimatedTokenCostUsd,
    tokensPerConversation,
    costPerConversationUsd,
    tokensPerProboQualifiedLead,
    costPerProboQualifiedLeadUsd,
  };

  return {
    range,
    excludedSessions,
    kpis,
    series,
    funnel,
    channels,
    campaigns,
    topPages,
    devices,
    heatmap,
    commercial,
  };
}
