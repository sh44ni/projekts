# Gate G2 Report — Visual Language, Component Library & 3-Way Art Direction

- **Date:** 2026-12-03
- **Status:** **PASS — Pending Founder Decisions `#2` & `#3` (`BLOCKED-OWNER`)**
- **Verifier Verdict:** `CONDITIONAL PASS` (see [G2-verifier.md](file:///a:/ZEESHAN/projekts/docs/transformation/gates/G2-verifier.md) for 1 P1 `visual-qa.mjs` `content-visibility` capture fix and 3 P2 notes)
- **Comparison Doc:** [02-art-direction-comparison.md](file:///a:/ZEESHAN/projekts/docs/transformation/02-art-direction-comparison.md) (recommends **Direction A — Calm Editorial Clarity**, enriched with Direction B's Wallet pass & CRM pipeline visuals in Wave 3)

---

## 1. Verification Results

- [x] **`visual-qa.mjs` (`.perf/results/visual-qa/g2/summary.json`):** `8/8 PASS` (`0` failed checks, `0` ignored noise, `proboHeroPresent: true`) across `/explorations/a`, `/explorations/b`, `/explorations/c`, and `/` at `390px` and `1440px`.
- [x] **`check:seo-release`:** `62` indexable URLs, `0` errors.
- [x] **`check-seo-quality.mjs --profile=GF`:** `0` errors, `0` warnings.
- [x] **`impeccable detect --json`:** `0` findings.
- [x] **Prototype Isolation:** `/explorations/{a,b,c}` emit `noindex, nofollow` metadata and are disallowed via `Disallow: /explorations` in [content/robots.ts](file:///a:/ZEESHAN/projekts/content/robots.ts#L18).

---

## 2. Wave 2 File Inventory

### New Documentation & Visual System Contracts
- [DESIGN.md](file:///a:/ZEESHAN/projekts/DESIGN.md) — Visual tokens, typography/measure, responsive breakpoints, accessibility & craft rules.
- [PRODUCT.md](file:///a:/ZEESHAN/projekts/PRODUCT.md) — Product truth, 4 buyer goals, package pricing governance, and verified claim boundaries.
- [docs/transformation/02-art-direction-comparison.md](file:///a:/ZEESHAN/projekts/docs/transformation/02-art-direction-comparison.md) — Side-by-side comparison of Directions A, B, and C + Wave 3 recommendation.
- [docs/transformation/gates/G2-verifier.md](file:///a:/ZEESHAN/projekts/docs/transformation/gates/G2-verifier.md) — Independent `V-Design` audit verdict & P1/P2 log.
- [docs/transformation/gates/G2-report.md](file:///a:/ZEESHAN/projekts/docs/transformation/gates/G2-report.md) — Gate G2 verification & inventory report.

### New UI Primitives & Prototype Routes
- [components/ui/ProboContextTrigger.jsx](file:///a:/ZEESHAN/projekts/components/ui/ProboContextTrigger.jsx) — Accessible `44px` contextual trigger dispatching `pv:open-probo` with `{ contextType, contextId, promptHint }`.
- [components/ui/BusinessGoalTiles.jsx](file:///a:/ZEESHAN/projekts/components/ui/BusinessGoalTiles.jsx) — 4 catalog-backed discovery goal tiles (`get-online`, `grow-online`, `work-smarter`, `own-more-spend-less`).
- [components/ui/PackageCards.jsx](file:///a:/ZEESHAN/projekts/components/ui/PackageCards.jsx) — Catalog-backed build packages (`Business Launch`, `Business Growth`, `Custom Business Solutions`) + `Monthly Digital Partnership` band with collapsed `<details>` scope boundaries.
- [components/ui/OwnershipComparison.jsx](file:///a:/ZEESHAN/projekts/components/ui/OwnershipComparison.jsx) — Side-by-side recurring subscriptions vs. owned system comparison with transparent third-party/hosting cost disclosure.
- [app/explorations/[variant]/page.jsx](file:///a:/ZEESHAN/projekts/app/explorations/%5Bvariant%5D/page.jsx) & [app/explorations/explorations.css](file:///a:/ZEESHAN/projekts/app/explorations/explorations.css) — Non-indexed `A` / `B` / `C` homepage prototypes preserving `HeroSection.jsx` and `ClientsStrip.jsx`.

### Updated Shared Styles, Navigation, Robots & QA Harness
- [app/globals.css](file:///a:/ZEESHAN/projekts/app/globals.css) — Extended semantic tokens (`--surface-raised`, `--border-subtle`, `--border-strong`, `--text-secondary`, `--status-*`, `--measure-body`, `--touch-min`) and shared CSS for `PrimaryLinks` Resources disclosure, `ProboContextTrigger`, `BusinessGoalTiles`, `PackageCards`, and `OwnershipComparison`.
- [components/shared/PrimaryLinks.jsx](file:///a:/ZEESHAN/projekts/components/shared/PrimaryLinks.jsx) & [components/shared/SubpageHeader.jsx](file:///a:/ZEESHAN/projekts/components/shared/SubpageHeader.jsx) — 5-destination primary nav (`Services`, `Solutions`, `Our Work`, `Pricing`, `Resources` keyboard/click `<details>` menu) + `Let's talk` CTA.
- [components/sections/SiteFooter.jsx](file:///a:/ZEESHAN/projekts/components/sections/SiteFooter.jsx) — Updated footer buyer-facing column structure and links.
- [content/robots.ts](file:///a:/ZEESHAN/projekts/content/robots.ts) — Added `'/explorations'` to `disallow` list.
- [scripts/visual-qa.mjs](file:///a:/ZEESHAN/projekts/scripts/visual-qa.mjs) — Updated route handling (`explorations` excluded from live `$` pricing guard while `/` and `/pricing` remain checked).

---

## 3. Open `BLOCKED-OWNER` Items Gating Wave 3 (`app/page.jsx`)

| # | Decision Item | Current Safe Default | Needed Before Wave 3 Merge |
|---|---|---|---|
| **#2 ★** | Chosen Homepage Art Direction (`A` Calm Editorial Clarity, `B` Structured Commercial System, or `C` Proof-Led Partner) | Prototypes remain live at non-indexed `/explorations/{a,b,c}` (`Disallow: /explorations`) | Founder selection of winning direction (recommended: **Direction A** + Direction B's Wallet/CRM visuals in `#work`) |
| **#3 ★** | Primary Hero H1 (`Grow your business. Simplify your work. Own your technology.` vs. `Technology built around your business.`) | `Grow your business. Simplify your work. Own your technology.` verified across `390px` & `1440px` in `/explorations/{a,b,c}` | Founder confirmation before committing H1 copy into production [app/page.jsx](file:///a:/ZEESHAN/projekts/app/page.jsx) & `content/page-meta.ts` |

*Note: Before Gate G3 visual diffs, patch [scripts/visual-qa.mjs](file:///a:/ZEESHAN/projekts/scripts/visual-qa.mjs) to force `content-visibility: visible` and `scrollTo({ top: 0, behavior: 'instant' })` so lower sections (`#work`, `#contact`, `.pv-footer`) and mobile viewport tops are captured cleanly.*
