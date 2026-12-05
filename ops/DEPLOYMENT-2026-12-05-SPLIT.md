# Website/control split — 5 December 2026

Control is deployed at `https://control.projektsvision.com`. Public website source
is prepared for the owner's Vercel deployment; main-domain DNS was not changed.
See [Vercel settings and architecture](VERCEL-CONTROL.md).

## Active backend

- Release: `/var/www/projektsvision-control-releases/20261205-1749bbf48fc1`.
- Linux build: `1gfgC3CNFwy8bPF2Ba_Jr`.
- Source archive SHA-256: `bbc425179f992662a432d313d6953caaea9f687d1750dbd888148a23b78b4eb1`.
- PM2: `projektsvision-control`, one fork on loopback port `3008`.
- HTTPS certificate issued for the control hostname, with scheduled renewal.
- Existing website process, its build and all unrelated PM2 processes retained
  their original PIDs, statuses and restart counts.
- Only the control Nginx site and scoped legacy website data/CRM routes changed.
  The main domain continues serving the previous website on port `3007`.

The old website's contact, chat, report, analytics and CRM API requests now reach
the control backend. Old `/crm` links redirect to the control hostname. This
maintains one backend through the owner's main-domain DNS/Vercel transition.

Production retains the existing SQLite file and private-document paths. Online
backups before preparation and immediately before activation passed SQLite
integrity checks. Existing named-account rows were compared with the activation
backup and remained unchanged. Existing provider configuration and advisor mode
were preserved (`PROBO_ADVISOR_V2=false`). All 39 public upload files remain in
their existing storage, served through the control host's restricted public alias.

## Verification

- Independent website and control production builds passed locally.
- Backend `npm ci`, Linux build, 15 CRM domain groups and 59 isolated HTTP checks
  passed before activation. Outbound providers were disabled in fixtures.
- Signed transport integration passed 34 checks: validation, lead retry/conflict,
  attribution, streaming, cookie filtering, consented handoff, tamper/replay
  rejection, route separation and unavailable-backend behavior.
- Public website crawl: 64 pages, 62 sitemap URLs, 30 redirects, 8 negative routes
  and 138 images; zero crawl errors. SEO quality checked 62 indexable pages with
  zero errors or warnings. Existing public/worker/content checks passed.
- Isolated CRM headless interaction checks passed 17 groups, including role
  boundaries, unsaved edits, receipts, credit reversals, signing and conversion.
  All nine modules fit desktop, tablet and mobile viewports; no browser errors.
- Live checks passed HTTPS health, robots, private API authentication/origin
  rejection, unsigned/direct integration rejection, legacy form routing, old CRM
  redirects, and actual website-build requests through the signed HTTPS bridge.
- Live sign-in rendering passed desktop/mobile checks without marketing scripts,
  chat widgets, overflow or browser errors. No production fixture leads, payments
  or notifications were created.

## Handoff and rollback

Vercel must deploy `apps/website` with outside-root shared source enabled. Its
configuration file supplies install/build/output settings. Import production
values from the ignored local `.local-seo/vercel-production.env` file; it contains
the matching bridge secret. No backend provider credentials are required on Vercel.
Preview deployments should use separate test service credentials.

Private recovery material is stored on the VPS at
`/var/backups/projektsvision/control-split-20261205/`. The syntax-checked scoped
rollback command is:

```sh
python3 /var/backups/projektsvision/control-split-20261205/rollback.py
```

It restores the previous website routing and removes only the control PM2 entry,
preserving other startup entries and current database/files. It leaves control
unavailable until a healthy release is started. The production rollback was not
executed; isolated data-compatibility checks passed. After the apex moves to
Vercel, coordinate website rollback as well before taking its backend offline.

The final repository also contains deployment documentation, Vercel configuration
and test/build maintenance updates added after the backend archive was built.
