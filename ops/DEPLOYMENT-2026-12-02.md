# Production deployment — 2 December 2026

The user authorized deploying the `gate-GF` SEO release candidate (`954a9d5`). Verified 02 December 2026, 03:16 PKT (`2026-12-01T22:16:00Z`); live URL: https://projektsvision.com.

## Current application

- PM2 name: `projektsvision-website`; ID `7`; PID `4072395`; `online`; `0` restarts after full public HTTPS crawl verification.
- Release directory: `/var/www/projektsvision-releases/20261202-fc02e32fc3fa`.
- Linux build ID: `WdJLrsUXZ0Xqr7gUtzH9q` (previous build `1kaIj5LW_r-uQ0U0mODrR` at `/var/www/projektsvision-releases/20261201-8c92d3613c0c` and baseline `c9ZyiLyeBmeGdfZnjuqNe` at `/var/www/projektsvision` retained intact).
- Listener: `127.0.0.1:3007`; Nginx configuration and TLS certificates were not modified or reloaded (`ngx_brotli` is not compiled into the host Nginx binary).
- Startup persistence: only `projektsvision-website`'s entry in `/root/.pm2/dump.pm2` was updated atomically; the other three PM2 processes (`wc2026-vote`, `apple-secret-rotate`, `glitz`) retained their exact IDs, PIDs, statuses, restart counts, and startup entries.

## Persistent state and recovery

- Live CRM database remains `/var/www/projektsvision/data/crm.sqlite` (`0600`) and shared uploads remain symlinked to `/var/www/projektsvision/public/uploads/`.
- Restricted `.env` and `.env.local` (`0600`) were copied from the previous active release with `SITE_NOINDEX` unset.
- Verified online SQLite WAL backup (`PRAGMA quick_check = ok`) and private launch/rollback snapshots are stored in `/var/backups/projektsvision/20261202-fc02e32fc3fa` (`0700` directory, `0600` files).
- 47 legacy `.next/static` chunks from prior releases were retained inside `.next/static/` so already-open browser tabs continue receiving `200` responses.

For an actual code rollback to `20261201-8c92d3613c0c` (`1kaIj5LW_r-uQ0U0mODrR`), run:

```sh
node /var/backups/projektsvision/20261202-fc02e32fc3fa/rollback.cjs
```

It restores only `projektsvision-website` and its `dump.pm2` entry without overwriting the live SQLite database.

## Verification summary

1. **Linux Loopback Preflight (`127.0.0.1:3109`, isolated SQLite, providers disabled):**
   - `npm ci`, `npm run build`, `npm test`, `npm run test:seo`, `audit-live-seo.mjs --self-test`, and `check-seo-quality.mjs --self-test` all passed.
   - `check-seo-release.mjs`: `62` indexable, `64` public, `62` sitemap, `30` redirects, `8` negative routes, `105` images, `0` errors.
   - `check-seo-quality.mjs --profile=GF`: `62` pages, **`0` errors, `0` warnings**.
   - Contact API retry idempotency passed on isolated SQLite; port `3109` stopped and verified closed.
2. **External Public HTTPS Verification (`https://projektsvision.com`):**
   - `node scripts/audit-live-seo.mjs https://projektsvision.com` + `--compare` against local `gate-GF`: **`62/62` HTTP `200`, `0` regressions, median response `204 ms`**.
   - All `64` public routes (`200`), all `30` consolidation redirects (`308`), all `8` negative/unpublished routes (`404` + `noindex`), `www -> apex` `308` path+query redirect, `/api/crm/overview` `401` auth boundary, both Probo workers, retained legacy chunks, and dynamic `1200×630` PNG OG images verified over HTTPS.

Sanitized deployment evidence is recorded in `../SEO-DEPLOYMENT-2026-12-02.json`. Source archive: `projektsvision-source-fc02e32fc3fa6a1a.zip` (`archiveSha256`: `33cf18e744ba159bc59091f2dd7a8373ed0b3b6f2f3eb8b8c2bb209d3a4c268f`).
