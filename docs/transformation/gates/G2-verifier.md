# Gate G2 Independent Verifier Report (`V-Design`)

- **Date:** 2026-12-03
- **Verifier:** `V-Design` (read-only audit of `.perf/results/visual-qa/g2/*`, `DESIGN.md`, `PRODUCT.md`, `BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md`, `app/explorations/[variant]/page.jsx`, `app/explorations/explorations.css`, `app/globals.css`, and `components/ui/*`)
- **Verdict:** **CONDITIONAL PASS (Approve Gate G2 ★ for Founder Review of Decisions `#2` & `#3`; 1 P1 QA-harness defect and 3 P2 items logged below)**

---

## 1. Automated Gate Checks Observed

- **`scripts/visual-qa.mjs` (`.perf/results/visual-qa/g2/summary.json`, run `20261203-0746`):** `8/8 PASS`, `0` failures, `0` ignored console noise, `proboHeroPresent: true` on `/`, HTTP `200`, `0` horizontal overflow, `0` broken images, and single `<h1>` across `/explorations/a`, `/explorations/b`, `/explorations/c`, and `/` at `390px` and `1440px`.
- **Reported SEO & Craft Gates (Wave 2 handoff):** `check:seo-release` (`62` indexable / `0` errors), `check-seo-quality.mjs --profile=GF` (`0` errors / `0` warnings), and `impeccable detect --json` (`0` findings). *(Note: `V-Design` did not re-run builds/CLI gates directly per read-only verifier rules.)*

---

## 2. Findings from Visual & Code Inspection

### P1 — Full-Page Screenshots Leave Lower `content-visibility: auto` Sections Blank
- **Where observed:** All 8 full-page PNGs in `.perf/results/visual-qa/g2/` (`explorations-{a,b,c}-{390,1440}.png`, `home-{390,1440}.png`), backed by [app/globals.css](file:///a:/ZEESHAN/projekts/app/globals.css#L2805-L2821) and [scripts/visual-qa.mjs](file:///a:/ZEESHAN/projekts/scripts/visual-qa.mjs#L74-L87,L323-L348).
- **What happened:** `app/globals.css` applies `content-visibility: auto; contain-intrinsic-size: auto 760px;` to `#insights, #work, #industries, #audiences, #pricing, #faq, #contact, .pv-footer`. After scrolling down, `visual-qa.mjs` scrolls back to `window.scrollTo(0, 0)` before calling `page.screenshot({ fullPage: true })` without overriding `content-visibility`. Chromium therefore skips painting off-screen sections at `y = 0`:
  - `#contact` and `<SiteFooter />` render as blank `#050507` dark space at the bottom of `explorations-{a,b,c}-{390,1440}.png`.
  - `#work` ("Real businesses. Real solutions.") renders as a blank `#050507` gap between `#goals` and `#ownership` in `explorations-a-390.png`.
  - `#work`, `#pricing`, `#faq`, `#contact`, and `.pv-footer` render as blank `#050507` space below `GrowthDiscovery` in `home-390.png` and `home-1440.png`.
- **Action before Wave 3 / Gate G3:** Force `content-visibility: visible !important` in `scripts/visual-qa.mjs` right before `fullPage: true` screenshot capture (alongside `.pv-reveal` reveal forcing) so `#contact`, `<SiteFooter />`, and mobile `#work` are visually verifiable in PNG diffs.

### P2 — Minor Polish & Scope Notes
1. **Smooth-scroll timing on `390px` viewport shot (`explorations-a-390-viewport.png`):** `html { scroll-behavior: smooth; }` ([app/globals.css](file:///a:/ZEESHAN/projekts/app/globals.css#L71)) combined with `500ms` wait after `window.scrollTo(0, 0)` in `visual-qa.mjs` caused `explorations-a-390-viewport.png` to capture slightly below `y = 0`, clipping the eyebrow and first H1 line (`explorations-a-390.png` confirms the full H1 sits cleanly below the header once settled). Consider `window.scrollTo({ top: 0, behavior: 'instant' })` in `visual-qa.mjs` before viewport screenshots.
2. **2-line button label wrap in `PackageCards` at `1440px` (`explorations-{a,b,c}-1440.png`):** Inside the 3-column grid, `Ask Probo about Custom Business Solutions` wraps across 2 lines while `Ask Probo about Business Launch` and `Ask Probo about Business Growth` fit on 1 line, creating minor vertical asymmetry in `.pv-probo-trigger`.
3. **Spec §6.2 representative case study & pricing routes:** Representative pricing (`PackageCards`) and ownership (`OwnershipComparison`) compositions are rendered inside `/explorations/{a,b,c}` rather than modifying production `app/pricing/page.jsx` or `app/case-studies/[slug]/page.jsx` ahead of Phases 5–6 (which keeps production routes untouched for R1 safety, and should simply remain tracked as Phase 5–6 deliverables).

---

## 3. Compliance Summary (`DESIGN.md` & `PRODUCT.md`)

- **Tokens, Contrast & Touch Targets:** New tokens (`--surface-raised`, `--border-subtle`, `--border-strong`, `--text-secondary`, `--status-*`, `--measure-body`, `--touch-min`) match `DESIGN.md`; interactive triggers, links, and `<details>` summaries enforce `min-height: 44px`.
- **Pricing & Claim Truthfulness:** All three prototypes read from `getPublicCatalog()` (`lib/catalog-public.js`), display `"Written fixed quote"` / `"Written fixed monthly quote"` with zero unapproved `$1,500`/`$3,500`/`$500/mo` figures, preserve `$99/yr` Apple Developer & direct third-party fee disclosures, and use only verified `PRODUCT.md` / `content/claims.ts` metrics (`11,851` / `266` / `64/69` Glitz; `24,081` / `68` / `81` Rise Up; `EN/AR RTL · 0.001 OMR` / `5% VAT` Telal).
- **Prototype Isolation:** `/explorations/{a,b,c}` set `robots: { index: false, follow: false }` and [content/robots.ts](file:///a:/ZEESHAN/projekts/content/robots.ts#L18) adds `Disallow: /explorations`.
