# SEO Implementation & Deploy-Readiness Status (2 Dec 2026)

> **Status:** **DEPLOYED & VERIFIED LIVE AT `https://projektsvision.com`** (`20261202-fc02e32fc3fa` · Linux build `WdJLrsUXZ0Xqr7gUtzH9q` · see [ops/DEPLOYMENT-2026-12-02.md](ops/DEPLOYMENT-2026-12-02.md) & [SEO-DEPLOYMENT-2026-12-02.json](SEO-DEPLOYMENT-2026-12-02.json)).
> **Verification:** `npm test`, `npm run test:seo`, `npm run check:seo-release`, `node scripts/check-seo-quality.mjs --profile=GF` (**0 errors, 0 warnings** across all 62 indexable pages), `npm run measure:seo-release` (**14/14** Lighthouse `100 / 100 / 100` A11y/BP/SEO), `npm run check:contact-api`, `node scripts/check-release-restart.cjs`, `python scripts/check-sqlite-backup.py`, and `python scripts/package-vps-release.py` **ALL PASS**.

---

## 1. Baseline → Release Candidate (`G0` vs `GF` Measured Metrics)

Measured directly via `scripts/audit-live-seo.mjs` and `scripts/check-seo-quality.mjs` comparing the 1 Dec 2026 baseline (`baseline-2026-12-01` / `.local-seo/crawl-projektsvision.com-2026-12-01.json`) against the `gate-GF` candidate (`.local-seo/crawl-127.0.0.1-3100-GF.json`, build `4s3EQtQJSn3joWIpztEb5`):

| Spec §0 Metric | Baseline (`G0`) | Target | Release Candidate (`GF`) | Status |
|---|---:|---|---:|---|
| Indexable URLs (all HTTP `200`) | 86 | ~66, all substantive | **62** (`64` public incl. `/privacy` & `/terms`, `30` `308` redirects) | **DONE** |
| Generated template guides (`buildGuide()`) | 34 (~300w) | 0 | **0** (`content/guide-builder.ts` retired; 30 merged + redirected) | **DONE** |
| Hand-written flagship guides | 16 | 21 | **21** (`1,500–3,200+` words each, `97–100/100` rubric) | **DONE** |
| Page pairs >15% / **>20%** shared 5-grams | 182 / **162** | <= 5 / **0 > 20%** | **1** (`0.154`) / **0 > 20%** | **DONE** |
| `<title>` > 60 chars or > 580 px | 37 | 0 | **0** (`45–57` chars, `420–562 px` LUT / `558.1 px` Arial `hmtx`) | **DONE** |
| `metaDescription` outside 140–155 chars | 15 (>160) | 0 | **0** (all 62 in `143–153` chars, unique, §5.2 formula) | **DONE** |
| `Article` schema `author` = `Person` | 0 / 51 | 100% | **24 / 24 (100%)** (`url` -> `/about/team/<slug>` HTTP `200`) | **DONE** |
| `/` & `/contact` text in `<div hidden id="S:…">` | 61.6% / 22.1% | 0% | **0% on all 62 pages** (`hiddenStreamPagesCount: 0`) | **DONE** |
| Sitemap `<lastmod>` accuracy | `2026-11-30` static | Real per-page dates | **Per-page `updatedAt`** validated `>= datePublished` & `<= today` | **DONE** |
| Boilerplate / blocked H2s | 4 of 8 per guide | 0 | **0** (`31/31` question-style H2s also have `40–60w` snippet answers) | **DONE** |
| Generic anchors in `<main>` | 241 | 0 | **0** (median inbound `<main>` links `5 -> 15.5`) | **DONE** |
| Unique `1200×630` PNG `og:image` + `og:title` | 12 | 1 per indexable page | **62 / 62** distinct SHA-256 PNGs + **62 / 62** custom `ogTitle` | **DONE** |
| Median `mainWords` | 696 | Blueprint word bands | **2,047** (`100%` of pages meet Blueprint A–G minimums) | **DONE** |
| Median text/HTML (excl. RSC) / Max RSC % | 20.2% / 65% | >= 20–30% / <= 60% | **31.5%** median (`<= 29.4 KB` guide/case gzip) / **<= 59.1%** max RSC | **DONE** |
| Flesch Reading Ease (median) | 30.4 | >= 45 comm / >= 40 tech | **58.5** (`0` readability warnings across all 62 pages) | **DONE** |
| Avg words / sentence (median) | 18.3 (25–30 on services) | <= 20 | **16.8** (`0` pages > 20 avg words/sentence) | **DONE** |
| Indexable pages with >= 1 real content image | ~35% (46 imgs) | 100% | **62 / 62 (100%)** (`105` verified HTTP `200` WebP/SVG assets) | **DONE** |
| Inline `<style>` on service pages | 24 KB × 6 pages | 0 | **0** (moved to cached stylesheet) | **DONE** |
| Global CSS (decoded) | 131.1 KiB | <= 80 KB | **~58.4 KiB** (`crm.css` isolated to `/crm`) | **DONE** |
| HTML compression (Brotli + gzip) | gzip only | Brotli + gzip fallback | Documented in [ops/VPS-RELEASE.md](ops/VPS-RELEASE.md#L65-L98) | **OPS-WINDOW** |
| Detailed Blueprint E case studies | 1 | 7 (with permission) | **3 published** (Glitz, Rise Up, Telal); **4 drafts gated (`404`)** | **4 BLOCKED-OWNER** |
| Blueprint G author / team pages | 0 | 4 | **4 / 4 live** (`/about/team/{zeeshan-khan,christian-lavalle,umar-farooq,bilal-ahmed}`) | **DONE** |
| Embeddable calculators (§6.3c) | 0 | 2 | **2 / 2** (`#calculator` anchor + copyable `<iframe>` attribution block) | **DONE** |
| `Organization` / `Person` `sameAs` & headshots | 0 | >= 5 real profiles | Schema wired (`SITE.sameAs` & `leader.sameAs`); URLs/photos pending | **BLOCKED-OWNER** |

---

## 2. Spec Appendix A — Definition of Done Audit

- [x] `check:seo-release` and `check:seo-quality --profile=GF` report **0 errors** (and **0 warnings**).
- [x] No streamed hidden content on any page; all text sits in `<main>` in reading order (`hiddenStreamPagesCount = 0`).
- [x] Every `<title>` `<= 60` chars AND `<= 580 px`, every `metaDescription` `140–155` chars, and every `ogTitle` custom-written — all 62 unique.
- [x] Every `<h2>` is topical (or allowlisted `Frequently asked questions` / `Sources`), all `31` question-style `<h2>`s carry a `40–60` word direct `<p>` answer, and generic anchors = `0`.
- [x] Every indexable page meets its Blueprint word band, carries `>= 2` verified `evidence` items (`check-content-model.mjs`), and renders `>= 1` real content image with explicit `width`, `height`, and descriptive `alt`.
- [x] No page pair above `0.20` 5-gram Jaccard (`max = 0.154`).
- [x] Every `Article` and case study has a `Person` author with a `200` team page (`/about/team/<slug>`); JSON-LD graph validates on all 62 pages. (`SITE.sameAs` array is wired and awaits verified profile URLs — `BLOCKED-OWNER`.)
- [x] Every `/sitemap.xml` entry (`62`) carries a valid `<lastmod>` and final canonical URL; all `30` permanent `308` redirects in [content/redirects.json](content/redirects.json) resolve in one hop to `200` destinations.
- [x] Per-page `1200×630` PNG OG images (`62/62`), inline `<style>` removed (`0`), global CSS reduced to `~58.4 KiB` (`<= 80 KB`), `apple-icon` + `manifest.webmanifest` live, and Nginx Brotli config ready in [ops/VPS-RELEASE.md](ops/VPS-RELEASE.md).
- [x] Lighthouse release gates pass across all 7 templates (`14/14` runs `100 / 100 / 100` A11y / Best Practices / SEO; Desktop Perf `99–100`, Mobile Perf `86` on 3D hero `/` and `92–96` across all 6 subpage templates).
- [x] **4 / 4** team pages live and **3 / 3** source-verified case studies live (`glitz-and-glamour-studio`, `rise-up-construction`, `telal-al-bidaya`); remaining 4 client case studies (`al-ghawali-manpower`, `himalaya-security`, `think-on-trip`, `opulique-oman`) are held at `published: false` (`404` + `noindex`) pending `BLOCKED-OWNER` client permissions, metrics, and quotes.
- [x] Every indexable page scored **`97–100 / 100`** (`>= 90` gate) across `.local-seo/rubric/*.json`.
- [x] Live crawler regression diff (`node scripts/audit-live-seo.mjs --compare <old.json> <new.json>`) and CTR test log (`.local-seo/ctr-tests.md`) are ready for post-deploy monthly runs.

---

## 3. Gate Reports & Evidence Trail

- **Gate G0 (Baseline & Evidence):** [.local-seo/gates/G0-report.md](.local-seo/gates/G0-report.md) · [.local-seo/gates/G0-verifier.md](.local-seo/gates/G0-verifier.md) (`gate-G0`)
- **Gate G1 (Technical & Payload):** [.local-seo/gates/G1-report.md](.local-seo/gates/G1-report.md) · [.local-seo/gates/G1-verifier.md](.local-seo/gates/G1-verifier.md) (`gate-G1`)
- **Gate G2 (IA & 30 Redirects):** [.local-seo/gates/G2-report.md](.local-seo/gates/G2-report.md) · [.local-seo/gates/G2-verifier.md](.local-seo/gates/G2-verifier.md) (`gate-G2`)
- **Gate G3 (Content Engineering):** [.local-seo/gates/G3-report.md](.local-seo/gates/G3-report.md) · [.local-seo/gates/G3-verifier.md](.local-seo/gates/G3-verifier.md) (`gate-G3`)
- **Gate G4 (E-E-A-T, Team & Case Studies):** [.local-seo/gates/G4-report.md](.local-seo/gates/G4-report.md) · [.local-seo/gates/G4-verifier.md](.local-seo/gates/G4-verifier.md) (`gate-G4`)
- **Gate G5 (SERP CTR & Snippets):** [.local-seo/gates/G5-report.md](.local-seo/gates/G5-report.md) · [.local-seo/gates/G5-k-review.md](.local-seo/gates/G5-k-review.md) · [.local-seo/gates/G5-verifier.md](.local-seo/gates/G5-verifier.md) (`gate-G5`)
- **Gate GF (Release Candidate):** [.local-seo/gates/GF-report.md](.local-seo/gates/GF-report.md) · [.local-seo/gates/GF-final.json](.local-seo/gates/GF-final.json) · [.local-seo/gates/G0-to-GF-diff.json](.local-seo/gates/G0-to-GF-diff.json) (`gate-GF`)
- **Open Owner Decisions (`BLOCKED-OWNER`):** [.local-seo/gates/OWNER-REVIEW-QUEUE.md](.local-seo/gates/OWNER-REVIEW-QUEUE.md)

---

## 4. Production VPS Deployment Checklist

Follow [ops/VPS-RELEASE.md](ops/VPS-RELEASE.md) during your authorized release window:

1. **Transfer Verified Source Package:**
   - Artifact generated by `python scripts/package-vps-release.py` in `.local-seo/release/` (excludes `.env*`, `data/`, `public/uploads/`, `.next/`, `node_modules/`, and `.local-seo/`). Verify SHA-256 against `.local-seo/release/package-report.json` before and after upload.
2. **Build & Test Inactive Release on Linux (`Node 22.18.0`):**
   - Extract into `/var/www/projektsvision-releases/<release-id>`.
   - Link shared `/var/www/projektsvision/public/uploads` and copy restricted `.env` / `.env.local` (`0600`, `SITE_NOINDEX` unset).
   - Run `npm ci && npm run build && npm test && npm run test:seo`.
3. **Verify on Loopback Spare Port Before Cutover:**
   - Start candidate on a loopback spare port with an isolated SQLite DB and providers disabled.
   - Run `node scripts/check-seo-release.mjs http://127.0.0.1:<spare-port>` (`indexable: 62`, `publicPages: 64`, `redirects: 30`, `negativeRoutes: 8`, `errors: []`) and `node scripts/check-seo-quality.mjs --origin=http://127.0.0.1:<spare-port> --profile=GF` (`0` errors, `0` warnings).
4. **Online SQLite Backup & Asset Union:**
   - Run `python3 ops/backup-crm.py --source /var/www/projektsvision/data/crm.sqlite --destination /var/backups/projektsvision/<release-id>/crm.sqlite`.
   - Preserve the union of old and new `.next/static` and `/probo/*-worker.*.js` assets.
5. **Activate PM2 & Enable Nginx Brotli:**
   - Switch `projektsvision-website` via `PROJEKTS_RELEASE_DIR=/var/www/projektsvision-releases/<release-id>` ([ops/ecosystem.config.js](ops/ecosystem.config.js)).
   - Apply the `ngx_brotli` block in [ops/VPS-RELEASE.md](ops/VPS-RELEASE.md#L71-L88), validate `sudo nginx -t`, reload Nginx, and confirm `content-encoding: br`.
6. **Post-Switch Live Audit & Search Console:**
   - Run `node scripts/audit-live-seo.mjs https://projektsvision.com --out .local-seo/crawl-live-post-deploy.json` and diff against `.local-seo/crawl-127.0.0.1-3100-GF.json` via `--compare`.
   - Resubmit `https://projektsvision.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
   - **Rollback if needed:** Local git baseline is tagged `baseline-2026-12-01`; VPS rollback runner is documented in [ops/DEPLOYMENT-2026-12-01.md](ops/DEPLOYMENT-2026-12-01.md#L24) (never overwrite `crm.sqlite` during a code rollback).
