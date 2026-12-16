# Organic acquisition | Release and review log

[Program specification](../../ORGANIC-LEAD-GENERATION-SPEC-2026-12-16.md) · [Offer briefs and baseline](service-map.md)

**Initial state on December 16, 2026** · Local candidate. [Case verification](../case-studies/audit-and-plan.md) · [Search evidence](baseline.md). Release dates start with deployment. Keep personally identifiable information, CRM record IDs, recordings, raw query exports, credentials and client-only evidence out of this file. Keep individual follow-up in the CRM.

## Local release candidate · 16 December 2026

Website `-NBSCGRncxpOsDxpeMGFW` · Control `YZIJ0q-jNDz_2HMg9Yf6h` · migration 5. **Passed local gates. Production rollout pending.** Current workspace includes other Control work. Coordinate the release with the CRM owner and review the combined change before shipping. There are no production test inquiries or external placements.

| Gate | Latest evidence in ignored .local-seo/ | Result |
|---|---|---|
| Build and catalog | `candidate-build.log`, `candidate-tests.log` | Both apps built, pricing on/off, content, hero and advisor checks passed. Next emitted the existing metadataBase warning. The live-host canonicals passed. |
| Website | `release-crawl.json`, `cases-quality.json`, `discovery-local.json` | 64 routes, 62 indexable, 30 redirects, 8 negatives, 144 images, zero crawl errors, zero GF warnings. Main-content links on 14 paths passed. |
| Case studies | `cases-gate/report.json` and captures | 360, 390, 768, 1280 and 1440 px. Homepage, directory, both stories, Telal, keyboard and contact selection passed. |
| Sales journeys | `nextjs-audit.log`, `booking-system.log`, `custom-crm.log` | All three runs passed T01–T10. Mobile and desktop saved the correct offer. Storage-denied desktop, guide-to-pricing, replay, write failure, notification failure and independent advisor permissions passed. |
| CRM | `test-crm.log`, `check-crm-api.log`, `check-contact-api.log`, `intake-visual.log` | 15 domain checks, 72 API checks, 42 split checks, visual regression and role checks passed. Synthetic first qualification survived loss and reopening. |
| Organic reporting | `first-measurement.log` and journey logs | Frozen comparison reproduced. The mobile failure fixture produced one viewed session, one quote session, one form session, one failed attempt and one saved inquiry after retry. No fixture counts as real demand. |

## 1. Delivery queue

Use pending, active, blocked, shipped or verified. A task is verified only when the evidence is recorded. For any blocked item, give the blocker, next action and review date. Keep unrelated tasks moving.

| ID | When | Owner role | Deliverable | Acceptance evidence | State |
|---|---|---|---|---|---|
| 00 | Day 1 | Growth | Name three offer owners, sales fallback and reviewer | Named rota, response calendar and supported markets | Open · coverage and capacity requested |
| 01 | Days 1–2 | Analytics | Baseline and intent rules | Two finalized GSC windows, coverage, CRM availability and review sample | Verified · Dec 16 · earlier query-country split unavailable |
| 02 | Days 1–3 | SEO | Inspect current portfolio | All 23 rows below reconciled with the live page and stored inspection | HTTP verified · live GSC pending |
| 03 | Days 2–7 | Engineering | Legacy and canonical checks | Three documented decisions, redirects and status tests | Verified · Dec 16 |
| 04 | Days 2–6 | Website | Offer context and CTA capture | Three offers mapped, accessible selection, one event per action | Verified locally · Dec 16 |
| 05 | Days 2–8 | Control | Intake and reporting | Source, entry path, offer and first qualification persisted and reconciled | Verified locally · Dec 16 |
| 06 | Days 5–10 | Sales | Ownership, alerts and follow-up | Simulated notification failure leaves assigned task and recoverable lead | Local task verified · rota open |
| 07 | Days 8–10 | QA | Integrated trial | T01–T10 pass, privacy and rollback checks complete | Verified locally · Dec 16 |
| 08 | Days 11–15 | Audit owner | Next.js offer | Proof, two-way links, form and consented handoff verified | Verified locally · Dec 16 |
| 09 | Days 16–21 | Booking owner | Booking system offer | Glitz route, correct child offer and parent service verified | Verified locally · Dec 16 |
| 10 | Days 22–30 | CRM offer owner | Custom CRM offer | CRM section and general software path both verified | Verified locally · Dec 16 |
| 11 | Days 15–45 | Editor | Cases and guides | Relevant links, scope example and three reviewed proof assets | Verified locally · Dec 16 |
| 12 | Weekly | Sales | Review inquiries | Disposition, owner and next task for each valid inquiry | Pending |
| 13 | Days 30, 60, 90 | Growth | Decide next work | One documented decision for every pilot, including insufficient data | Pending |

## 2. Inspection register

Record a fresh check separately from the original stored result. For the six missing URLs, capture the live fetch result, www alternate, canonical, next action and date. For all others, track release and first later crawl. Put the artifact reference in the action column. “Indexed” is a dated observation.

| Path | Baseline | Change date | First later crawl | New status and evidence | Next action / owner / date |
|---|---|---|---|---|---|
| `/services/custom-software-development` | Indexed · 12-07 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/web-application-development` | Indexed · 11-24 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/mobile-app-development` | Unknown | — | — | Dec 16 · 200, www 308, 61 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/services/mvp-development` | Indexed · 11-24 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/ai-automation` | Indexed · 12-07 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/product-design` | Indexed · 12-07 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/search-engine-optimization` | Indexed · 12-07 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/paid-advertising` | Indexed · 12-07 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/apple-google-wallet-development` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/services/nextjs-seo-audit` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 61 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/salon-loyalty-software` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 17 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/custom-booking-platform` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 18 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/crm-lead-qualification-automation` | Unknown | — | — | Dec 16 · 200, www 308, 16 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/solutions/roofing-construction-crm` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 16 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/property-management-erp` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 13 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/recruitment-agency-portal` | Unknown | — | — | Dec 16 · 200, www 308, 8 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/solutions/spreadsheet-to-custom-crm` | Discovered | — | — | Dec 16 · 200, www 308, 15 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/solutions/bilingual-contract-signing` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 14 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/customer-self-service-portal` | Unknown | — | — | Dec 16 · 200, www 308, 20 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/solutions/security-workforce-dispatch` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 9 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/travel-document-workflow` | Unknown | — | — | Dec 16 · 200, www 308, 6 linking pages | GSC Live Test, alternate inspection, request eligible crawl once / SEO / Dec 23 |
| `/solutions/ecommerce-order-management` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 8 linking pages | Confirm crawl / SEO / Dec 23 |
| `/solutions/web-mobile-shared-backend` | Indexed · 12-02 | — | — | Dec 16 · 200, www 308, 10 linking pages | Confirm crawl / SEO / Dec 23 |

### Discovery gate · Dec 16

`node scripts/check-organic-routes.cjs` and the same command with `--live` each passed 65 paths. Evidence in `.local-seo/discovery-{local,live}.json` includes page text, referring pages (including navigation), canonical, status and stored coverage. The live check verified both test parameters survived every www redirect. All 62 canonical pages matched the sitemap and robots checks passed. Original 30 permanent redirects passed the release crawl. Counts here include global links. Migration already explains a staged rehearsal, totals, duplicate reconciliation and rollback in stages 3–4. Review indexing again at 7, 14 and 28 days. Google Live Test and indexing requests require an interactive property session and remain open. The HTTP checks establish availability only.

| Retired path | Engineering decision and evidence · Dec 16 | Local / live |
|---|---|---|
| `/services/app-development` | Retain 404. Earliest checked-in snapshot f3680f6 already uses mobile app development. No original scope in history. Old visionOS wording does not establish a matching service. | 404 / 404 |
| `/services/ai-solutions` | Retain 404. No equivalent archived scope found. Vision AI and business workflow automation differ. | 404 / 404 |
| `/services/digital-strategy` | Retain 404. No standalone equivalent for sale or historical source to justify a mapping. | 404 / 404 |

All three remain out of internal links and sitemap. Reconsider if an earlier archive establishes equivalence. No redirect changes.

## 3. Release record

**Local intake gate · December 16**. Website `iDM9a9NlRtJ2GW7Qg2YgL` and Control `YLTkoq7mCbFgmtiIsVSvS` compiled in production mode. Schema v5 is additive, with no historical qualification backfill. CRM domain (15), API (72), visual, recovery, Probo and split transport checks passed. The previous visual test expected ten links before the Services module was added. It now checks eleven links and specifically requires Services. Test dates refer to local acceptance.

To reproduce with the site preview running, use `node scripts/check-deployment-split.mjs --organic nextjs-audit`, substituting the offer ID for each separate run. The browser uses port 3100 for the production website and passes requests through the site's bridge in test mode to a separate production build of Control on loopback. All submissions and simulated failures use disposable data. No live forms or notifications. Test captures are under `.local-seo/<offer>-{390,1440}.png`. The bridge test covers the consented advisor API and the legacy advisor UI has a separate mocked send/retry test.

**Routing before launch**. Confirm the staff rota. Control accepts existing active owner names in `CRM_AUDIT_OWNER`, `CRM_BOOKING_OWNER`, `CRM_SOFTWARE_OWNER` and `CRM_INTAKE_OWNER`. Fallback is the existing Zeeshan Khan owner if active, then the unassigned queue. The provisional reply deadline uses the next weekday at the same UTC time. Verify timezone, holidays, working hours, backup staff and capacity with sales. Check unassigned and failed delivery tasks twice each business day. Record the actual human reply. On business days 2 and 5 review unanswered inquiries and respect declines. The sales review checkbox requires a human reply and an owned next task. Mark spam, QA, support and duplicates explicitly. Keep separate projects distinct.

**Rollout**. Back up Control, verify restore, release Control compatibility first, verify intake, then deploy the website. Roll back apps independently to their previous deployment if records duplicate, fail to save or leak. Keep additive columns and receipts intact. Use the original build as comparison and retain simultaneous host, guide and homepage changes in the release notes. A live test needs an explicitly approved test record. No traffic or sales are inferred from fixtures.


| Offer ID | Release date and revision | Baseline dates | First subsequent crawl | Intake QA | Search review due | Decision owner |
|---|---|---|---|---|---|---|
| `nextjs-audit` | Local `v_g4GhpmC08RniVrdFpw0` | Nov 16 – Dec 13 | — | Passed T01–T10 | After crawl | Growth |
| `booking-system` | Local `O5Ovqj0sudSvN7_rt5hYS` | Nov 16 – Dec 13 | — | Passed T01–T10 | After crawl | Growth |
| `custom-crm` | Local `39DzPLprlsMqsgYLFnkVn` | Nov 16 – Dec 13 | — | Passed T01–T10 | After crawl | Growth |

For each release attach or reference the crawl diff, template variant, copy changes, claim references, test results, approval state and rollback version. Record simultaneous releases, holidays and market changes. Keep an incident register for data loss, duplicates, attribution defects and crawl regressions.

### Proof and research gate

The CRM pilot retained the service-only quote option. The old hero test expected a stock image, so the updated check requires the real pipeline view and verifies the original treatment on a separate service. Repeated submissions reached the fixture rate limit. One replay per offer is tested alongside the concurrent double-submit test with the original limit unchanged.

[Evidence and referral paths](evidence-paths.md) passed on build `zf1_3pQD6Za8mbsCVtolX` after trimming a booking guide to keep the 30 KB compressed limit. Main-content links passed across 14 pages, including the cost guide, calculator, cases and proof paths. All 62 quality checks passed. Three pilot offers use the shared server-rendered introduction. The other 20 retain their original layout. CRM, booking and audit scope are bespoke, with no price attached to general packages.

## 4. Weekly scorecard template

Copy this section per release and market. Record both counts and denominators. Keep results private if commercially sensitive. Do not use a blank to represent observed zero. Label unmeasured values “unknown” and rates with zero denominator “—”.

- **Offer, reporting market, owner and report date** — pending
- **GSC comparison dates and first incomplete date** — pending
- **Session and inquiry creation dates, observation cutoff and cohort maturity** — pending
- **Change log and excluded data** — pending

| Metric | Before | After | Assessment and next action |
|---|---|---|---|
| Property impressions / disclosed query impressions / coverage | — | — | — |
| Explicit provider impressions and clicks | — | — | — |
| Broader service impressions and clicks, inclusive of provider | — | — | — |
| Relevant terms averaging positions 1–10, >10 to 20, and >20 | — | — | — |
| Commercial landing clicks / impressions | — | — | — |
| Organic sessions entering offer / arriving from other pages | — | — | — |
| Sessions with quote action / offer sessions | — | — | — |
| Form starts / advisor handoff starts | — | — | — |
| Failed attempts and distinct affected sessions | — | — | — |
| Distinct saved inquiries / valid inquiries / unmatched source | — | — | — |
| Human replies within one business day / due valid inquiries | — | — | — |
| First qualified within 28 days / mature valid inquiries | — | — | — |
| Proposals / wins / losses / unresolved opportunities | — | — | — |
| Open proposal value / signed value by currency | — | — | — |

**Decision record.** State the bottleneck, supporting counts, counterevidence, confidence, one proposed change, expected effect, guardrail, owner and recheck date. Choose invest, revise, hold or retire. If data is sparse, carry the same definition and version into a longer observation window. Record why an offer should or should not expand before creating a new URL.

## 5. Review schedule

| Relative date | Decision |
|---|---|
| Within 24–48 hours of each release | Is the path available, measurable and delivering inquiries correctly? |
| Days 7 and 14 after release | Has Google seen the release? Which pages still need investigation? |
| First 28 finalized days after a confirmed crawl | Is the intended offer attracting the intended audience? Record fair comparison dates. |
| Days 60 and 90 of the program | Which offers generated qualified opportunities, and how did sales handle them? What is the earliest failing step? |

### First decision · before deployment

Hold expansion for all three offers. The audit had just two US impressions on the strongest disclosed term. Check its position and whether the corrected title is shown after recrawl. Booking had six relevant US impressions at average position 70.8. Diagnose discovery and search fit before testing click-through. Custom software had only one impression for the cited phrase. Review relevant queries and quote starts from the guide separately from direct landings. The historical qualified count is unknown for all three.

Sales reviews new inquiries weekly. Use Reports for 90-day acquisition sessions and first qualifications. View, quote, form and advisor counts are distinct sessions within each offer. A quote from a case or guide may bypass the offer page. Saved inquiries come from persistent records, including those without analytics delivery when an entry snapshot exists. The stage report describes the present. The acquisition report keeps the first human-confirmed qualification and first entries into proposal and won stages. Check the proposal, acceptance and currency privately against commercial records. No revenue is inferred. Review tracking failures and coverage before interpreting zero activity.

The technical review can close while indexing is pending. The business review must state the actual outcome, including zero qualified opportunities or unknown attribution.
