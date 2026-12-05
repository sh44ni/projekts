# Package Economics, Boundaries & Cost Calculator Assumptions

Source specification: [BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md](file:///a:/ZEESHAN/projekts/BUSINESS-TRANSFORMATION-SPEC-2026-12-03.md) (§9.1–§9.2, §15 #1 & #10)  
Canonical source code: [content/packages.ts](file:///a:/ZEESHAN/projekts/content/packages.ts), [lib/catalog-public.js](file:///a:/ZEESHAN/projekts/lib/catalog-public.js)

---

## 1. Pricing Approval Gate (`BLOCKED-OWNER #1` -> Approved 2026-12-03)

- Founder approved starting package prices on `2026-12-03` (`approvalStatus: 'approved'` in [content/packages.ts](file:///a:/ZEESHAN/projekts/content/packages.ts)): **Business Launch** `From $1,000` depending on initial scope (`100000` cents), **Business Growth** `From $3,500` (`350000` cents), **Custom Business Solutions** `Custom quote` (`null`), and **Monthly Digital Partnership** `From $500/mo` (`50000` cents).
- Emergency kill-switch preserved: passing `PACKAGES_PRICING_APPROVED=false` (or `{ pricingApproved: false }` to `getPublicCatalog()`) strips `startingPriceMinor` (`null`) and `startingPriceFormatted` (`null`) on numeric packages, reverting them to:
  > `"Custom written fixed quote (starting price pending founder approval)"`
- `custom-business-solutions` has `startingPriceMinor: null`, `approvalStatus: 'approved'`, and renders `'Custom quote'` cleanly in both modes.

---

## 2. Commercial Package Matrix (§9.1)

| Package ID | Name | Billing Unit | Starting Price | Best Fit | Boundaries | Default Exclusions |
|---|---|---|---|---|---|---|
| `business-launch` | Business Launch | `project` | `From $1,000` (`100000` cents, `approved`, depending on initial scope) | Establish a credible online presence | Up to 5 core pages, 1 enquiry form, 2 design revision rounds, 30 days defect support | Hosting/domain, copywriting beyond scope, paid ads, ongoing SEO, custom booking/CRM |
| `business-growth` | Business Growth | `project` | `From $3,500` (`350000` cents, `approved`) | Improve lead generation & enquiry handling | Up to 10 core pages, 1 lead pipeline or CRM sync, 2 design revision rounds, 60 days defect support | Full custom CRM, unlimited pages/content, ad spend, continuous monthly SEO, complex ERPs |
| `custom-business-solutions` | Custom Business Solutions | `custom` | `Custom quote` (`null`, `approved`) | Complex workflows & owned systems | Written milestones, deliverables & acceptance criteria per fixed quote; 100% code/design ownership on final payment | Unagreed features, third-party vendor/hosting/Apple Developer (`$99/yr`) fees, perpetual uncontracted maintenance |
| `monthly-partnership` | Monthly Digital Partnership | `month` | `From $500/mo` (`50000` cents, `approved`) | Ongoing growth & product care | Explicit monthly scope & priority queue; flat monthly rate; zero "unlimited" claims | Paid media ad spend, cloud hosting & domain fees, AI/SMS/API token fees, third-party licenses, card processing fees |

### Positioning Guardrails
- Entry packages (`Business Launch` and `Business Growth`) are structured starting paths, **not** a low-cost agency identity. `Custom Business Solutions` and substantial case studies (`Glitz & Glamour Studio`, `Rise Up Roofing & Construction`, `Telal Al-Bidaya`) receive equal visual prominence.
- Zero hourly billing, zero timesheets, and zero open-ended time-and-materials contracts ([content/pricing.ts](file:///a:/ZEESHAN/projekts/content/pricing.ts)).
- Mobile UI must stack all 3 primary package cards vertically without horizontal scroll truncation.

---

## 3. Internal Qualification Rubric (`BLOCKED-OWNER #10`)

- **Internal Planning Benchmark:** Founder's internal planning target (`$10k + $500/mo` custom engagements) is tracked internally inside `/crm` analytics/disposition views only.
- **Visitor-Facing Rule:** Zero minimum budget gates or forced budget dropdown walls on public `/contact` or Probo forms. Smaller credible enquiries route cleanly to `Business Launch` / `Business Growth` or transparent scope guidance.

---

## 4. Multi-Subscription Savings Calculator Economics (`§9.2`, Phase 5)

Implemented in `lib/cost-models.mjs` during Phase 5 while preserving existing `compareCosts()`, `EXAMPLE_TCO`, and `EXAMPLE_WALLET` exports:

- **Integer Minor-Unit Arithmetic:** `scale = currency === 'OMR' ? 1000 : 100` (`1,000` baisa per OMR matching Telal's `0.001 OMR` precision; `100` minor units for `USD`, `GBP`, `EUR`, `PKR`).
- **Nominal Same-Currency Formula:**
  - `existing_total(t) = existing_setup_remaining + sum(existing_monthly[i]) * t`
  - `custom_total(t)   = build + migration + training + (retained_monthly + custom_monthly) * t`
  - `net_savings(t)    = existing_total(t) - custom_total(t)`
  - `breakEvenMonth    = upfrontGap <= 0 ? 1 : (monthlySavings > 0 ? Math.ceil(upfrontGap / monthlySavings) : null)`
- **`unknown` Row Policy:** Never treat `unknown` vendor costs as `$0` saved. Exclude `unknown` rows from claimed savings and display `"Incomplete estimate — X tools marked unknown"`.
- **Payment Processing Separation:** Keep `isPaymentProcessing` fees isolated from software subscription savings so card transaction fees are never miscounted as replaceable SaaS spend.
- **Reference Unit Fixture:** `$500/mo` replaced + `$5,000` build + `$150/mo` ongoing custom = `$7,600` net savings at `36` months and `15`-month break-even.
