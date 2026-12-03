# Provisional & Deferred Routes (`Gate G1★` / `G9` / `R1.5–R3`)

Source specification: [BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md](file:///a:/ZEESHAN/projekts/BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md) (§4.4.3, §4.4.4, §5.4, §8.1, §8.5, §13.3, §15)  
Invariant: **Do NOT modify `SEO-SINGLE-LAUNCH-MANIFEST.json` or `content/sitemap.ts` for any provisional route until `G0.5` + `G1★` gates pass and founder sign-off is recorded.**

---

## 1. Proposed New R1 Indexable Routes (`G1★` Gated)

### A. `/services/business-website-development` (Cluster 4 — `BLOCKED-OWNER #4`)
- **Target Intent:** SMB turnkey website buyers (`website developers for small business`, `website design and seo company`).
- **Proposed `<title>` (`<= 60 ch`, `<= 580 px`):** `Small Business Website Development | Projekts Vision` (`52ch / 490px`).
- **Proposed `<h1>`:** `Professional website development for small businesses.`
- **Mandatory Pre-Creation Gate (`G1★`):**
  1. Verify `<= 0.20` pairwise 5-gram Jaccard similarity (`scripts/check-seo-quality.mjs`) against `/services/web-application-development`, `/blog/web-app-vs-website-which-does-your-business-need`, and `/blog/nextjs-vs-wordpress-for-business-sites-portals`.
  2. Author `>= 1,800` words with progressive disclosure (trust, enquiries, speed, basic SEO setup, `Business Launch` / `Business Growth` fit above the fold; technical stack below).
  3. Complete `SeoFields` (`author`, `reviewedBy`, `>= 2` sources, `>= 2` verified evidence entries).
- **Safe Default Until Approved:** Route `get-online` buyer goal to `/` + `/pricing` (`Business Launch` / `Business Growth`) + `/services/web-application-development`.

### B. `/solutions/software-subscription-replacement` (Cluster 11 — `BLOCKED-OWNER #4`)
- **Target Intent:** Software ownership & consolidation buyers comparing SaaS subscriptions vs owned custom builds.
- **Proposed `<title>` (`<= 60 ch`, `<= 580 px`):** `Software Subscription Alternatives | Own Your Systems` (`53ch / 496px`).
- **Required Content Contract (§8.1):**
  - Honest *Keep vs Integrate vs Replace* guide covering booking, CRM, loyalty, contracts, proposals, forms, scheduling, and client portals.
  - Use **Square** as a concrete example of keeping card-processing payment rails while evaluating paid booking or loyalty add-ons.
  - Disclose migration, data export, downtime, `$99/yr` Apple Developer cert, compliance, and cloud hosting costs (zero `$0 forever` claims).
  - Link both `/tools/custom-software-tco-calculator` and `/tools/wallet-loyalty-cost-calculator`.
- **Mandatory Pre-Creation Gate (`G1★`):**
  1. Verify `<= 0.20` pairwise 5-gram Jaccard similarity against `/solutions/spreadsheet-to-custom-crm`, `/blog/custom-software-vs-off-the-shelf-saas-tco-guide`, and `/tools/custom-software-tco-calculator`.
  2. Author `>= 1,200` words with `SeoFields` (`author`, `reviewedBy`, `>= 2` sources, `>= 2` evidence entries).

### C. `/solutions/custom-crm-development` (Cluster 2 — Conditional `BLOCKED-OWNER #12`)
- **Proposed `<title>`:** `Custom CRM Development | Tailored Sales & Ops Systems` (`53ch / 533px`).
- **Proposed `<h1>`:** `Custom CRM development built around your business.`
- **Default R1 Behavior:** Keep merged into `/services/custom-software-development` (CRM section) + `/solutions/spreadsheet-to-custom-crm` (with dedicated H2) + `/solutions/roofing-construction-crm`. Only create as a standalone route if `>= 1,200` words pass `<= 0.20` Jaccard check and founder approves `#12`.

---

## 2. Non-Indexed R1 Campaign Template (`Gate G9`)

- **`/lp/[slug]` (`components/campaigns/CampaignLanding.jsx`):**
  - Strictly `robots: { index: false, follow: true }` (`<meta name="robots" content="noindex, follow">`).
  - Excluded from `content/sitemap.ts` and `SEO-SINGLE-LAUNCH-MANIFEST.json` indexable URL counts.
  - Preserves `gclid` / `fbclid` / `msclkid` / `utm_*` attribution in `lib/analytics.js` without storing PII in URLs or analytics metadata.
  - Validate 1 representative vertical page end-to-end before cloning; zero authorization for live ad spend without `#8` sign-off.

---

## 3. Deferred Post-R1 Pilot (`R1.5 / R3`, `BLOCKED-OWNER #13`)

- **`/alternatives/[slug]`:** Deferred completely out of R1.
- See [00b-saas-displacement-backlog.md](file:///a:/ZEESHAN/projekts/docs/transformation/00b-saas-displacement-backlog.md) for Tier 1/2/3 brands, query-modifier rules, and the mandatory 10-point comparison page contract.
- Maximum **2–3 pilot pages** (`Square Appointments / Square Loyalty`, `Fresha`, `JobNimbus`) only after R1 ships and `G0.5` live Semrush/SERP validation + proof checks pass.
