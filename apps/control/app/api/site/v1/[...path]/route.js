import { boundedBytes, routeContract, verifyRequest } from '../../../../../../../packages/contracts/site-api.js';
import { POST as contact } from '../../../contact/route.js';
import { POST as chat } from '../../../chat/route.js';
import { GET as reportGet, PATCH as reportPatch } from '../../../chat/report/route.js';
import { POST as handoff } from '../../../chat/handoff/route.js';
import { POST as analytics } from '../../../analytics/collect/route.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
const handlers = { contact: { POST: contact }, chat: { POST: chat }, 'chat/report': { GET: reportGet, PATCH: reportPatch }, 'chat/handoff': { POST: handoff }, 'analytics/collect': { POST: analytics } };
const nonces = new Map();
async function dispatch(request, context) {
  const { path = [] } = await context.params, key = path.join('/');
  const contract = routeContract(key, request.method);
  if (!contract) return Response.json({ ok: false }, { status: 404 });
  let body;
  try { body = await boundedBytes(request, contract.maxBytes); }
  catch { return Response.json({ ok: false }, { status: 413 }); }
  const url = new URL(request.url);
  const signedPath = url.pathname + url.search;
  if (!verifyRequest({ method: request.method, path: signedPath, body, headers: request.headers, secret: process.env.SITE_API_SECRET })) return Response.json({ ok: false, message: 'Invalid service credentials.' }, { status: 401 });
  const now = Date.now();
  for (const [id, expiry] of nonces) if (expiry < now) nonces.delete(id);
  const nonce = request.headers.get('x-pv-nonce');
  if (nonces.has(nonce)) return Response.json({ ok: false, message: 'Request already processed.' }, { status: 409 });
  if (nonces.size >= 20000) return Response.json({ ok: false }, { status: 503 });
  nonces.set(nonce, now + 180000);
  const headers = new Headers(request.headers);
  headers.set('x-forwarded-for', headers.get('x-pv-client-ip') || 'unknown');
  headers.set('x-vercel-ip-country', headers.get('x-pv-country') || '');
  headers.set('x-forwarded-proto', 'https');
  url.pathname = `/api/${key}`;
  const forwarded = new Request(url, { method: request.method, headers, ...(body.length ? { body } : {}), signal: request.signal });
  return handlers[key][request.method](forwarded);
}
export const GET = dispatch;
export const POST = dispatch;
export const PATCH = dispatch;
