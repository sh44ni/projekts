import { boundedBytes, chatCookie, routeContract, signRequest } from '../../../packages/contracts/site-api.js';

const privateHeaders = { 'Cache-Control': 'private, no-store', 'X-Robots-Tag': 'noindex, nofollow' };
export async function proxySiteRequest(request, context) {
  const { path = [] } = await context.params;
  const key = path.join('/');
  const contract = routeContract(key, request.method);
  if (!contract) return Response.json({ ok: false, message: 'Not found.' }, { status: 404, headers: privateHeaders });
  const configured = process.env.CONTROL_API_ORIGIN || 'https://control.projektsvision.com';
  let origin;
  try {
    origin = new URL(configured);
    const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname);
    if (origin.username || origin.password || origin.search || origin.hash || origin.pathname !== '/' || (origin.protocol !== 'https:' && !(process.env.NODE_ENV !== 'production' && loopback && origin.protocol === 'http:'))) throw Error();
  } catch { return Response.json({ ok: false, message: 'Website connection is not configured.' }, { status: 503, headers: privateHeaders }); }
  let body;
  try { body = await boundedBytes(request, contract.maxBytes); }
  catch { return Response.json({ ok: false, message: 'Request is too large.' }, { status: 413, headers: privateHeaders }); }
  const target = new URL(`/api/site/v1/${key}`, origin);
  target.search = new URL(request.url).search;
  const headers = new Headers({ 'content-type': request.headers.get('content-type') || 'application/json' });
  const ip = request.headers.get('x-vercel-forwarded-for') || request.headers.get('x-forwarded-for') || '';
  headers.set('x-pv-client-ip', ip.split(',')[0].trim().slice(0, 80));
  headers.set('x-pv-country', (request.headers.get('x-vercel-ip-country') || '').slice(0, 3));
  headers.set('user-agent', (request.headers.get('user-agent') || '').slice(0, 512));
  const cookie = chatCookie(request.headers.get('cookie') || '');
  if (cookie && key.startsWith('chat')) headers.set('cookie', cookie);
  let upstream;
  try {
    const signed = signRequest({ method: request.method, path: target.pathname + target.search, body, headers, secret: process.env.SITE_API_SECRET });
    Object.entries(signed).forEach(([k, v]) => headers.set(k, v));
    upstream = await fetch(target, {
      method: request.method, headers,
      ...(body.length ? { body } : {}), redirect: 'manual', cache: 'no-store',
      signal: AbortSignal.any([request.signal, AbortSignal.timeout(key === 'chat' ? 110000 : 20000)]),
    });
  } catch {
    return Response.json({ ok: false, message: 'We could not connect right now. Please retry; your request has not been confirmed.' }, { status: 503, headers: privateHeaders });
  }
  // Never follow origin redirects or relay its administrative cookies.
  if (upstream.status >= 300 && upstream.status < 400) return Response.json({ ok: false, message: 'The service connection needs attention.' }, { status: 502, headers: privateHeaders });
  const outgoing = new Headers(privateHeaders);
  for (const name of ['content-type', 'retry-after', 'x-accel-buffering', 'x-chat-session-id']) {
    const value = upstream.headers.get(name);
    if (value) outgoing.set(name, value);
  }
  for (const value of upstream.headers.getSetCookie()) {
    if (value.startsWith('pv_chat_auth=') && !/;\s*domain=/i.test(value)) outgoing.append('set-cookie', value);
  }
  return new Response(upstream.body, { status: upstream.status, headers: outgoing });
}
