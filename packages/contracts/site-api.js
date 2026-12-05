import { createHash, createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

export const SITE_API_VERSION = '1';
export const CHAT_COOKIE = 'pv_chat_auth';
export const SITE_ROUTES = Object.freeze({
  contact: { methods: ['POST'], maxBytes: 32768 },
  chat: { methods: ['POST'], maxBytes: 262144 },
  'chat/report': { methods: ['GET', 'PATCH'], maxBytes: 32768 },
  'chat/handoff': { methods: ['POST'], maxBytes: 65536 },
  'analytics/collect': { methods: ['POST'], maxBytes: 65536 },
});
const SIGNED_HEADERS = ['content-type', 'user-agent', 'x-pv-client-ip', 'x-pv-country', 'cookie'];
export function routeContract(path, method) {
  const route = SITE_ROUTES[path];
  return route?.methods.includes(method) ? route : null;
}
export function chatCookie(raw = '') {
  return raw.split(';').map(x => x.trim()).find(x => x.startsWith(`${CHAT_COOKIE}=`)) || '';
}
export async function boundedBytes(request, limit) {
  if (Number(request.headers.get('content-length') || 0) > limit) throw new RangeError('Request is too large.');
  const reader = request.body?.getReader();
  if (!reader) return Buffer.alloc(0);
  const chunks = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) { await reader.cancel(); throw new RangeError('Request is too large.'); }
    chunks.push(Buffer.from(value));
  }
  return Buffer.concat(chunks);
}
function canonical(method, path, body, headers, timestamp, nonce) {
  return JSON.stringify([SITE_API_VERSION, method, path, timestamp, nonce,
    createHash('sha256').update(body).digest('hex'),
    SIGNED_HEADERS.map(name => [name, headers.get(name) || ''])]);
}
export function signRequest({ method, path, body, headers, secret, timestamp = String(Date.now()), nonce = randomUUID() }) {
  if (typeof secret !== 'string' || secret.length < 32) throw Error('Configure a site API secret of at least 32 characters.');
  const signature = createHmac('sha256', secret).update(canonical(method, path, body, headers, timestamp, nonce)).digest('hex');
  return { 'x-pv-api-version': SITE_API_VERSION, 'x-pv-timestamp': timestamp, 'x-pv-nonce': nonce, 'x-pv-signature': signature };
}
export function verifyRequest({ method, path, body, headers, secret, now = Date.now() }) {
  if (typeof secret !== 'string' || secret.length < 32) return false;
  const timestamp = headers.get('x-pv-timestamp') || '', nonce = headers.get('x-pv-nonce') || '';
  if (headers.get('x-pv-api-version') !== SITE_API_VERSION || !/^\d{13}$/.test(timestamp) || Math.abs(now - Number(timestamp)) > 90000 || !/^[0-9a-f-]{36}$/.test(nonce)) return false;
  const received = headers.get('x-pv-signature') || '';
  if (!/^[0-9a-f]{64}$/.test(received)) return false;
  const expected = signRequest({ method, path, body, headers, secret, timestamp, nonce })['x-pv-signature'];
  return timingSafeEqual(Buffer.from(received, 'hex'), Buffer.from(expected, 'hex'));
}
