# Gate G1 Report — Shared Catalog, Claim Registry & Probo R1 Hotfix

- **Date:** 2026-12-03
- **Status:** **PASS (Local Gate G1)**
- **Owners:** `CO`, `S2-Catalog`, `S6-R1Hotfix`

## Verification Results
- [x] `content/types.ts`, `content/packages.ts`, `content/claims.ts`, and `lib/catalog-public.js` created and verified with `npm run test:seo` (`scripts/check-catalog.mjs`).
- [x] `getPublicCatalog({ pricingApproved: false })` strips unapproved starting prices (`business-launch`, `business-growth`, `monthly-partnership`) and excludes `prohibited` / `restricted-internal` / `unconfirmed` claims.
- [x] `lib/probo-chat-knowledge.js` & `app/api/chat/route.js` patched for R1: stale `Vista, CA` / `7 to 75` / `259` / `10-phase` / `4-stage` / `no standalone case pages` facts replaced with Dec 1 / Oct 11 verified figures; silent unconsented `extractInlineLeadDetails()` / `[[CAPTURE:...]]` lead writes disabled in R1.
- [x] `npm run build` (`3s` compile, `149/149` static/SSG pages), `npm test`, and `npm run test:seo` all exited `0`.
- [x] Provisional routes documented in `docs/transformation/provisional-routes/README.md`; `62`-URL `SEO-SINGLE-LAUNCH-MANIFEST.json` preserved intact pending founder decisions `#4`, `#11`, `#12`.
