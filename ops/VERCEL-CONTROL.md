# Website and control deployment

The repository contains two independently built Next.js applications. Shared
components, content and libraries remain at the repository root; the transport
contract is in `packages/contracts`. Runtime CRM storage is never part of either
build or Git.

## Vercel website settings

| Setting | Value |
| --- | --- |
| Repository | `sh44ni/projekts` |
| Production branch | `master` |
| Framework | Next.js |
| Root Directory | `apps/website` |
| Include source files outside Root Directory | Enabled (required for shared source) |
| Node.js | 22.x |
| Install Command | `npm ci --prefix ../..` |
| Build Command | `npm run build` |
| Output Directory | `.next` (framework default) |

Set server-only `CONTROL_API_ORIGIN=https://control.projektsvision.com` and
`SITE_API_SECRET` in Vercel. The secret must match control; never prefix it with
`NEXT_PUBLIC_`. The private handoff file is `.local-seo/vercel-production.env`,
which is ignored by Git. It also records the production pricing and advisor flags.
Use the same public flag values at build time; changing a public flag requires a rebuild.

Set preview environments up with a separate control service and secret. Do not
copy production secrets into arbitrary PR previews. Without a configured secret,
public pages still load but data submissions return 503 rather than claiming success.
Keep test notifications disabled. Production should not set `SITE_NOINDEX`.
If Vercel imposes a different function-duration setting, confirm the 120-second
chat route limit is supported before deploying.

The domain owner configures the main-domain records using Vercel's project-specific
values. Vercel alone manages the primary-domain redirect; the website must not add
an opposing www/apex redirect. Canonicals currently use `https://projektsvision.com`,
so select the apex as the production domain and redirect www to it when aligning
the domain settings. No main-domain DNS changes are part of the CRM deployment.

## Control DNS and hosting

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| A | `control` | `187.127.253.49` | 300 or provider default |

Use the hostname only in the Name field. Do not enter `Name control`. No AAAA
record is required for this IPv4 VPS. Initial DNS-only mode is appropriate if a
proxying DNS provider is used. HTTPS is issued and renewed on the VPS.

Control runs as `projektsvision-control` in PM2, one fork on `127.0.0.1:3008`.
`ops/ecosystem.config.js` is a reusable launch template. Build from the repository
root with `npm ci --include=dev` then `npm run build:control`. Put private backend
configuration in `apps/control/.env.local`, readable only by the runtime owner.

Persistent production paths remain:

- SQLite: `/var/www/projektsvision/data/crm.sqlite`
- Private documents: `/var/www/projektsvision/data/crm-documents`
- Existing public files: `/var/www/projektsvision/public/uploads`

The control Nginx host serves only the last path as `/uploads/`. It never aliases
the database or private documents. The website preserves existing `/uploads/`
URLs through an external rewrite to this public-file endpoint.

## Request flow and security

The website keeps `/api/contact`, `/api/chat`, `/api/chat/report`,
`/api/chat/handoff` and `/api/analytics/collect`. Its route adapter only forwards
the defined methods to `/api/site/v1/...` on control. HMAC signatures bind the
method, path/query, body hash, timestamp, nonce and forwarded metadata. Control
rejects expired/invalid signatures and recent repeated nonces. The nonce cache is
process-local with a short validity window, not a persistent message queue.

Only `pv_chat_auth` may cross the website bridge. Its existing `/api/chat` path
and host-only Secure/HttpOnly attributes are retained. Staff session cookies and
arbitrary upstream Set-Cookie headers are never relayed. Chat responses stream
directly; requests and responses are not cached. Existing enquiry receipts prevent
duplicate leads when a visitor retries after a lost response.

CRM navigation and authenticated APIs remain on control under `/crm` and
`/api/crm`. The control root redirects to `/crm`. Old website CRM links redirect
to control; users sign in again on the new hostname. CRM origin checks explicitly
use `CRM_APP_ORIGIN`. Public marketing scripts are absent from the control layout.

During the migration, legacy apex API routes are routed to control by the old VPS
Nginx host and allowed by `LEGACY_SITE_HOSTS`. Both old and Vercel visitors use the
same database. After propagation and retirement of the old website, remove those
legacy Nginx routes and set `LEGACY_SITE_HOSTS` empty, then restart only control.

If control is unavailable, the website remains renderable. Form success is only
shown after durable database acknowledgement; failed transport returns 503 and
the existing form retains its input for retry. No durable queue is included, so
new enquiries cannot be accepted during a complete backend outage.

## Validation and independent releases

From the repository root:

```sh
npm run build:all
npm test
npm run test:seo
npm run test:crm
npm run check:crm-api
npm run test:split
```

`test:split` uses isolated storage and disabled providers to check signatures,
tampering, streaming, cookie filtering, consented handoff, deduplication,
attribution, replay rejection, route separation and unavailable-origin behavior.
The public crawl runs against `npm run preview:seo-release`; CRM previews use
`npm run preview:crm`. Do not run fixture-submission scripts against production.

Website commits deploy through the Vercel project. Control updates require a
separate reviewed VPS release; a website push does not restart PM2. Shared contract
changes must remain compatible with the currently running control version.

Take verified SQLite online backups before backend activation. Keep the previous
code release and Nginx configuration for rollback. Roll back code/routing while
retaining the current database and files; do not overwrite enquiries with an older
database snapshot.
