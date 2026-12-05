export const dynamic = 'force-dynamic';
export function GET() { return Response.json({ ok: true, service: 'projekts-control', siteApiVersion: '1' }, { headers: { 'Cache-Control': 'no-store' } }); }
