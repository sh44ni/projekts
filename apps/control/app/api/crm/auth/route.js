import nextServer from 'next/server.js';
import {
  CRM_COOKIE_NAME,
  CRM_SESSION_MAX_AGE_SEC,
  createSessionToken,
  extractSessionToken,
  verifyAdminPassword,
  verifySessionToken,
  getCrmActor,
  trustedCrmRequest,
} from '../../../../../../lib/crm-auth.js';
import { loginUser, revokeSession } from '../../../../../../lib/crm/access.js';

const { NextResponse } = nextServer;

const FAILED_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 10;

// shortcut: in-memory failed-login map resets on process restart, move to shared Redis/SQLite store if horizontally scaled
const failedAttemptsByIp = new Map();

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store',
};

function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return request.headers.get('x-real-ip') || 'unknown';
}

function isHttpsRequest(request) {
  if (process.env.NODE_ENV !== 'production') return false;
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) {
    return forwardedProto.split(',')[0].trim().toLowerCase() === 'https';
  }
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return false;
  }
}

function getRecentFailures(ip, now = Date.now()) {
  if (failedAttemptsByIp.size > 2000) {
    for (const [key, tsList] of failedAttemptsByIp.entries()) {
      if (!tsList.length || now - tsList[tsList.length - 1] >= FAILED_WINDOW_MS) {
        failedAttemptsByIp.delete(key);
      }
    }
  }
  const existing = failedAttemptsByIp.get(ip) || [];
  const recent = existing.filter((ts) => now - ts < FAILED_WINDOW_MS);
  if (recent.length > 0) {
    failedAttemptsByIp.set(ip, recent);
  } else {
    failedAttemptsByIp.delete(ip);
  }
  return recent;
}

export async function GET(request) {
  const token = extractSessionToken(request);
  return NextResponse.json(
    {
      ok: true,
      authenticated: verifySessionToken(token),
      actor: getCrmActor(token),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request) {
  if (!trustedCrmRequest(request)) return NextResponse.json({ ok: false, error: 'Request origin is not allowed.' }, { status: 403, headers: NO_STORE_HEADERS });
  const ip = getClientIp(request);
  const now = Date.now();
  const recentFailures = getRecentFailures(ip, now);

  if (recentFailures.length >= MAX_FAILED_ATTEMPTS) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Too many failed login attempts. Please wait 15 minutes and try again.',
      },
      { status: 429, headers: NO_STORE_HEADERS }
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

  const password = typeof body?.password === 'string' ? body.password : '';
  const named = body?.email ? loginUser(body.email, password) : null;
  if (body?.email ? !named : !verifyAdminPassword(password)) {
    recentFailures.push(now);
    failedAttemptsByIp.set(ip, recentFailures);
    return NextResponse.json(
      { ok: false, error: 'Invalid password.' },
      { status: 401, headers: NO_STORE_HEADERS }
    );
  }

  failedAttemptsByIp.delete(ip);
  const token = named?.token || createSessionToken(now);
  const response = NextResponse.json({ ok: true, actor: named?.actor || getCrmActor(token) }, { status: 200, headers: NO_STORE_HEADERS });

  response.cookies.set(CRM_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: CRM_SESSION_MAX_AGE_SEC,
    secure: isHttpsRequest(request),
  });

  return response;
}

export async function DELETE(request) {
  if (!trustedCrmRequest(request)) return NextResponse.json({ ok: false, error: 'Request origin is not allowed.' }, { status: 403, headers: NO_STORE_HEADERS });
  revokeSession(extractSessionToken(request));
  const response = NextResponse.json({ ok: true }, { status: 200, headers: NO_STORE_HEADERS });
  response.cookies.set(CRM_COOKIE_NAME, '', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 0,
    secure: isHttpsRequest(request),
  });
  return response;
}
