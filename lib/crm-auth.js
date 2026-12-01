import crypto from 'node:crypto';
import nextServer from 'next/server.js';

const { NextResponse } = nextServer;

export const CRM_COOKIE_NAME = 'pv_crm_session';
export const CRM_SESSION_MAX_AGE_SEC = 7 * 24 * 3600;
export const CRM_SESSION_TTL_MS = CRM_SESSION_MAX_AGE_SEC * 1000;

const DEFAULT_ADMIN_PASSWORD = 'projekts-crm-2026';
const HMAC_DOMAIN_SALT = 'pv-crm-hmac-v1';

function getAdminPassword() {
  const configured = process.env.CRM_ADMIN_PASSWORD;
  return typeof configured === 'string' && configured.length > 0
    ? configured
    : DEFAULT_ADMIN_PASSWORD;
}

function getHmacSecret() {
  return `${getAdminPassword()}${HMAC_DOMAIN_SALT}`;
}

export function verifyAdminPassword(candidate) {
  if (typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 512) {
    return false;
  }
  const candidateDigest = crypto.createHash('sha256').update(candidate, 'utf8').digest();
  const expectedDigest = crypto.createHash('sha256').update(getAdminPassword(), 'utf8').digest();
  return crypto.timingSafeEqual(candidateDigest, expectedDigest);
}

// shortcut: stateless HMAC session cookie has no server-side revocation table, add a session store when multi-user RBAC is needed
export function createSessionToken(nowMs = Date.now()) {
  const payload = {
    exp: Number(nowMs) + CRM_SESSION_TTL_MS,
    v: 1,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sigB64 = crypto
    .createHmac('sha256', getHmacSecret())
    .update(payloadB64, 'utf8')
    .digest('base64url');
  return `${payloadB64}.${sigB64}`;
}

export function verifySessionToken(token, nowMs = Date.now()) {
  if (typeof token !== 'string' || token.length < 16 || token.length > 1024) {
    return false;
  }
  const parts = token.split('.');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    return false;
  }

  const [payloadB64, sigB64] = parts;
  let providedSig;
  try {
    providedSig = Buffer.from(sigB64, 'base64url');
  } catch {
    return false;
  }

  const expectedSig = crypto
    .createHmac('sha256', getHmacSecret())
    .update(payloadB64, 'utf8')
    .digest();

  if (providedSig.length !== expectedSig.length || !crypto.timingSafeEqual(providedSig, expectedSig)) {
    return false;
  }

  try {
    const rawJson = Buffer.from(payloadB64, 'base64url').toString('utf8');
    const payload = JSON.parse(rawJson);
    if (!payload || payload.v !== 1 || typeof payload.exp !== 'number' || !Number.isFinite(payload.exp)) {
      return false;
    }
    return payload.exp > Number(nowMs);
  } catch {
    return false;
  }
}

export function extractSessionToken(request) {
  if (!request) return '';
  const nextCookie = request.cookies?.get?.(CRM_COOKIE_NAME)?.value;
  if (typeof nextCookie === 'string' && nextCookie.length > 0) {
    return nextCookie;
  }

  const rawCookieHeader = request.headers?.get?.('cookie');
  if (typeof rawCookieHeader !== 'string' || rawCookieHeader.length === 0) {
    return '';
  }

  for (const segment of rawCookieHeader.split(';')) {
    const eqIdx = segment.indexOf('=');
    if (eqIdx === -1) continue;
    const name = segment.slice(0, eqIdx).trim();
    if (name === CRM_COOKIE_NAME) {
      const rawVal = segment.slice(eqIdx + 1).trim();
      try {
        return decodeURIComponent(rawVal);
      } catch {
        return rawVal;
      }
    }
  }
  return '';
}

export function requireCrmAuth(request) {
  const token = extractSessionToken(request);
  if (verifySessionToken(token)) {
    return { ok: true };
  }
  return {
    ok: false,
    response: NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 }),
  };
}
