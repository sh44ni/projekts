# Production deployment — 3 December 2026 (Homepage 79% Semrush Content Optimizer release)

Deployed homepage 79%-rated Semrush Content Optimizer release (`20261203-a485defddb52`) atomically on `187.127.253.49` (`179.236.227.163` left untouched) without deleting any existing release, backup, upload, or database artifact. Verified `2026-12-03 23:32 PKT` (`18:32:43Z`); live URL: https://projektsvision.com.

## Current application

- PM2 name: `projektsvision-website`; ID `12`; PID `1432641`; `online`; `0` restarts (`18:30:59Z` loopback verification).
- Release directory: `/var/www/projektsvision-releases/20261203-a485defddb52`.
- Linux build ID (`Node v22.18.0`): `5nraHoXsKqKJ3szQPIc70` (prior releases `20261203-e9dcbc2dbc6c` / `7m3kMN3hkMYO8hhfUL87Z`, `20261203-13a4d08d58e6`, `20261202-fc02e32fc3fa`, and `/var/www/projektsvision` all retained intact).
- Listener: `127.0.0.1:3007`; Nginx configuration hash unchanged and TLS certificates untouched.
- Startup persistence: only `projektsvision-website`'s entry in `/root/.pm2/dump.pm2` was updated atomically; the other three PM2 processes (`wc2026-vote` ID `0` / PID `2224135`, `apple-secret-rotate` ID `2`, `glitz` ID `9` / PID `1044533`) retained their exact IDs, PIDs, statuses, restart counts, and startup entries.

## Changes included in `20261203-a485defddb52`

- **Homepage & shared buyer copy (`app/page.jsx`, `components/home/HomeWorkShowcase.jsx`, `components/sections/ServicesSection.jsx`, `components/sections/PricingBand.jsx`, `components/ui/PackageCards.jsx`, `components/sections/ProcessSection.jsx`, `content/packages.ts`, `content/process.ts`, `content/faq.ts`, `app/globals.css`):**
  - Updated hero subhead, `#goals` copy, Glitz & Glamour Studio and Telal Al-Bidaya blurbs (`"We replaced..."`), Services workbench headings and homepage specialist labels, Packages & Pricing / How We Work headings, package disclaimer active voice, desktop baseline alignment (`min-height: 3em` on `.pv-packages-grid .pv-package-fit` at `>= 961px`), and 4 new homepage FAQ/Q&A accordion items (10 total `FAQPage` JSON-LD items on `/`).

## Persistent state and recovery

- Live CRM database remains `/var/www/projektsvision/data/crm.sqlite` (`0600`, `0700` dir) and shared uploads remain symlinked to `/var/www/projektsvision/public/uploads/`.
- Restricted `.env` and `.env.local` (`0600`) were copied from `20261203-e9dcbc2dbc6c` with `SITE_NOINDEX` unset and `PACKAGES_PRICING_APPROVED=true`; SHA-256 hashes matched on all 8 CRM/provider keys.
- Verified online SQLite WAL backups (`PRAGMA quick_check = ok`) and private launch/rollback snapshots are stored in `/var/backups/projektsvision/20261203-a485defddb52` (`0700` dir, `0600` files), including `before-preflight.sqlite` (`299,008` bytes) and `pre-activation-1796322656.sqlite` (`303,104` bytes).
- `95` legacy `.next/static` and `/probo` assets from prior releases were retained inside `.next/static/` and `public/probo/`.

For an instant rollback to `20261203-e9dcbc2dbc6c` (`7m3kMN3hkMYO8hhfUL87Z`) without touching `/var/www/projektsvision/data/crm.sqlite`, run on `187.127.253.49`:

```sh
node /var/backups/projektsvision/20261203-a485defddb52/rollback.cjs
```

## Verification summary

1. **Linux Build & Loopback Preflight (`127.0.0.1:3100`, isolated SQLite, providers disabled):**
   - `npm ci` (`12.0s`), `npm run build` (`18.0s`, `5nraHoXsKqKJ3szQPIc70`), `npm test` (`1.0s`), `npm run test:seo` (`1.0s`), `eval-probo-advisor.mjs` (`25/25`, `1.0s`), `audit-live-seo.mjs --self-test`, `check-seo-quality.mjs --self-test`, `before-preflight` WAL backup (`299,008` bytes), schema compatibility checks, `check-seo-release.mjs` (`64` public pages, `62` sitemap, `errors: []`), `check-seo-quality.mjs --profile=GF`, `check-contact-api.mjs`, `/api/crm/overview` (`401`), `/api/dev-notes` (`404`), `/llms.txt` (`200` + HSTS), and legacy/worker asset checks all passed; loopback port `3100` closed cleanly.
2. **External Public HTTPS Verification (`https://projektsvision.com`):**
   - `python .local-seo/check-deployed-public.py`: `64/64` public pages (`200`), `62/62` sitemap URLs, `8/8` negative `404`s, `138` images (`200`), `5/5` worker & legacy assets (`200`), `errors: []`.
   - `node scripts/audit-live-seo.mjs https://projektsvision.com` + `--compare` vs `20261203-e9dcbc2dbc6c`: **`62/62` HTTP `200`, `0` duplicate titles/descriptions, `0` near-duplicate pairs, `0` regressions, `medianFleschReadingEase: 57.3`, `avgWordsPerSentence: 16.3`**.
   - Confirmed over live HTTPS `/`: `200`, `Strict-Transport-Security: max-age=31536000`, all updated homepage headings/copy present, and `10` `FAQPage` JSON-LD items.

Sanitized deployment evidence is recorded in `../SEO-DEPLOYMENT-2026-12-03.json`. Source archive: `projektsvision-source-a485defddb52bc78.zip` (`archiveSha256`: `e5240a644fd3e6e58f2d08d1f92ef27aeeb409d2d25ffeff94b6e4b9023be4fd`, `sourceSha256`: `a485defddb52bc7812678c78e8c6917de2ca12cf214cf4a95e1faeec8fee9be1`, `433` files).

---

_Prior release today (`20261203-e9dcbc2dbc6c`, `7m3kMN3hkMYO8hhfUL87Z`) remains retained on disk with rollback checkpoint `/var/backups/projektsvision/20261203-e9dcbc2dbc6c/rollback.cjs`._
