# Phase 0 Baseline Report (`2026-12-03`)

- **Branch / Tag:** `feat/business-transformation-2026-12-03` branched from `pre-transformation-2026-12-03` (`e38388c`)
- **Build ID:** `3YFQNci0jNV6oyj9V1f0_` (`next build` + `build-probo-worker.cjs`)

## Automated Baseline Results
| Check | Scope | Result |
|---|---|---|
| `npm run build` | `149` static/dynamic routes + 2 Probo Blob Web Workers | **PASS** (exit `0`) |
| `npm test` | `check-inline-text`, `check-hero`, `check-probo-context`, `check-probo-worker`, `check-probo-stage-worker` | **PASS** (exit `0`) |
| `npm run test:seo` | `check-cost-models`, `check-contact-idempotency`, `check-content-model` | **PASS** (exit `0`) |
| `npm run check:seo-release` | `62` indexable, `64` public, `62` sitemap, `30` redirects, `8` negative 404s, `105` images | **PASS** (`errors: []`) |
| `node scripts/check-seo-quality.mjs --profile=GF` | All `62` indexable pages | **PASS** (`0 errors, 0 warnings`) |
| `scripts/visual-qa.mjs --baseline` | `/`, `/services`, `/pricing`, `/case-studies`, `/contact` × `360, 390, 768, 1024, 1440, 1920` px | **PASS** (`30/30 passed, 0 failed`, `proboHeroPresent: true`) |

## Baseline Artifacts
- Route & Redirect Inventory: `docs/transformation/00-route-inventory.json`
- Keyword-to-URL & Excluded Terms Matrix: `docs/transformation/00b-keyword-url-matrix.json`
- SaaS Displacement Backlog: `docs/transformation/00b-saas-displacement-backlog.md`
- Playwright Screenshots: `.perf/results/visual-qa/baseline/` (`30` full-page + hero viewport captures)
- Missing External Inputs (Recorded Explicitly): Local GSC query/page export for `sc-domain:projektsvision.com` (`_Pending GSC_` in `.local-seo/ctr-tests.md`).
