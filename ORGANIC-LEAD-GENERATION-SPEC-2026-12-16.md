# Projekts Vision | Organic lead generation specification

**Version 1.0 · December 16, 2026 · Proposed 90-day program · Local implementation in progress · see review log**

**Business goal.** Win paid service projects from organic search. The first milestone is a genuine organic prospect who agrees to scope a project with the team. The next milestone is a second independent opportunity for the same offer, followed through proposal and decision. Count signed work separately.

Start with three offers on existing pages. Repair the route and measurement problems in parallel. Keep useful guides for buyers doing research. Hold broad new publishing until the team can tell which offers produce real conversations.

- [Service map and three launch briefs](docs/organic-leads/service-map.md) covers all ten services and thirteen solutions.
- [Execution and review log](docs/organic-leads/review-log.md) gives the delivery team a release checklist, funnel scorecard and decision record.
- This document defines future work. No campaign, outreach, deployment, production test submission or index request is part of delivering this specification.

## 1. Decisions and evidence

### 1.1 Proposed priorities

| Priority | Buyer and buying decision | Commercial destination | Why it deserves a test |
|---|---|---|---|
| A · Launch first | Product owner with a Next.js indexing problem looking for someone who can ship fixes | [Next.js audit](https://projektsvision.com/services/nextjs-seo-audit) | Closest relevant query to the top results. Two US impressions at position 15 for “next.js seo audit”. Small sample. |
| B · Launch second | Appointment business outgrowing calendar software and commissioning a booking system | [Booking system](https://projektsvision.com/solutions/custom-booking-platform) | Six US impressions for “custom booking platform development” at 70.8. Glitz gives a relevant example. |
| C · Launch third | Owner or operations lead replacing a spreadsheet or a poorly fitting CRM | [Custom software](https://projektsvision.com/services/custom-software-development) | Strong project evidence from Rise Up. One impression at 39 for “custom business software development”. CRM demand is a hypothesis to validate. |

These are release order and audience assumptions. They do not rank profitability. Use US English for the first tests because the US supplied 20 of the 23 disclosed service-related impressions. Report worldwide, US and other countries separately. Continue serving all supported markets. Do not imply a local office. Before committing capacity to a second wave, sales should compare recent inquiries, close rates, contribution after delivery costs, capacity and sales cycle by service. Record unknowns explicitly. Bring a better-supported offer forward if those data warrant it.

### 1.2 Frozen baseline

The [Search Console domain property](https://search.google.com/search-console/performance/search-analytics?resource_id=sc-domain%3Aprojektsvision.com) covers all hosts. Web search, all devices, November 16–December 13, 2026, finalized Pacific dates. The live crawl and URL Inspection review were completed December 16 in Pakistan. Performance predates the hostname correction.

| Measure | Observed baseline | Interpretation |
|---|---:|---|
| Property impressions / clicks | 746 / 2 | Homepage and team profile received one click each. |
| Disclosed query impressions | 415 across 107 terms | 331 property impressions have no disclosed term. Coverage was 55.6%. |
| Explicit provider, package, management or quote language | 11 / 415 | Narrow estimate. It includes some poorly matched requests. |
| Broader service intent including development and audit terms | 23 / 415 | Includes the 11 above. Average position 64.6, zero clicks. |
| Budget research | 239 / 415 | Potential future buyers, tracked separately. |
| Service-intent destinations | 19 live commercial, 3 legacy, 1 guide | Little evidence that guides generally displace the sales pages. |
| Current commercial page impressions / clicks | 135 / 0 | 69 services and 66 solutions out of 769 page impressions. Excludes hubs and legacy URLs. |
| Primary-host commercial pages indexed | 17 / 23 | Nine services and eight solutions. Twelve indexed URLs had crawl dates on or before December 2. |
| Organic sessions, genuine inquiries, qualified leads, sales | Unknown | Establish from first-party records. Two Google clicks do not establish a CRM baseline. |

The 11 days before and including the December 2 release had 2 service-related impressions out of 213 disclosed, versus 20 of 194 in the next 11 days. Disclosure itself changed from 213 of 250 to 194 of 485 property impressions. Treat the apparent improvement as provisional. Use [Google’s query filtering explanation](https://developers.google.com/search/blog/2022/10/performance-data-deep-dive) and [page versus property aggregation rules](https://support.google.com/webmasters/answer/17011364?hl=en) when reconciling.

Private source snapshots are in the ignored `.local-seo/` directory. Keep them local. Use `gsc-projekts-2026-12-15.json` for period totals, `gsc-intent-2026-12-16.json` for dates, markets and inspection records, `buyer-pages-2026-12-16.json` for the live crawl and `projekts-buyer-intent-2026-12-16.html` for the classifications. Re-export before launch. Preserve the historical baseline and write new dated snapshots.

### 1.3 What counts as success

**Primary measure** is unique new sales-qualified organic opportunities, grouped by inquiry date, landing page and requested offer. The proposed first-cycle objective is at least one within 90 days. A second independent qualified opportunity for the same offer is evidence to consider further investment. These are planning goals. Neither traffic nor deals can be guaranteed.

| Milestone | Team-controlled acceptance | Market outcome to inspect |
|---|---|---|
| Day 7 | Baseline saved, lead ownership assigned, all six index gaps and three legacy paths triaged, both capture paths tested | Are target URLs available to Google and do we know where inquiries came from? |
| Day 30 | Three offers and their evidence paths released in separate batches with passing tests | First crawl after each release, relevant impressions, closest provider queries, organic sessions |
| Day 60 | At least one evidence-based review per eligible offer, with low-volume cases carried forward | Relevant clicks, quote starts, saved inquiries and response time |
| Day 90 | Every received inquiry dispositioned or assigned a dated next step. Each offer has an invest, revise, hold or retire decision | Qualified opportunities, proposals, wins and unresolved pipeline by currency |

**Capacity check.** Use qualified opportunities = eligible organic sessions × valid inquiry rate × qualification rate for scenario planning. With illustrative rates of 2% and 40%, 125 sessions give one expected opportunity and 375 give three. At 1% and 25%, one expected opportunity requires 400 sessions. These example rates are assumptions for planning only. Use actual rates once measured. If multiple opportunities come from one session, calculate this example using sessions with at least one valid and one qualified inquiry respectively. Keep distinct opportunity counts in sales reporting.

## 2. Operating model

Day 1 means the agreed implementation start. All windows use elapsed calendar days except the sales response commitment. Calendar windows overlap so content can be prepared while indexing and tracking work proceeds. A delayed Google crawl does not block other pages. Each release has one named accountable person entered in the log.

| Phase | Window | Accountable role | Deliverable and dependency |
|---|---|---|---|
| 0. Baseline | Days 1–2 | Growth lead | Reconciled baseline, offer owners, sales capacity and response calendar |
| 1. Discovery | Days 1–7 | Technical SEO lead | 23-page inspection register, route decisions and verified fixes |
| 2. Attribution and intake | Days 2–10 | Website and CRM engineering lead | Working journey from organic entry to an assigned lead with replay protection |
| 3. Commercial pilots | Days 7–30 | Offer owners with editor | Audit, booking and CRM offers released after intake QA and route checks |
| 4. Evidence and distribution | Days 15–45 | Case study lead | Relevant case links, buyer guides, authentic references and holdout notes |
| 5. Review and expansion | Days 29–90 | Growth and sales leads | Matched comparisons, qualified outcomes and next investment decision |

Sales owns responses throughout. The technical SEO lead owns crawl records and analytics owns denominator definitions. Assign deputies before release. The existing CRM workspace has active changes. Reconcile with that working tree before implementing and keep the website and control releases independently reversible.

## 3. Phase 0 — Establish the starting point

1. Save the latest 28 finalized days and the preceding 28 days from GSC. Include property totals, day, query, page, query × page, query × country and device. Save the first incomplete date, extraction time, property and filters. Pin the earlier audit as historical context.
2. Review the last 90 days of available CRM inquiries with sales. In a private workspace, reconcile channel, service, first landing path, contact path, owner, stage, proposal and loss reason. Report only aggregate counts. Flag missing historical attribution. Do not reconstruct keyword identity from visitor records.
3. In a versioned query dictionary, classify each distinct disclosed term once. Use separate buckets for named brand/team, explicit provider, mixed development/audit service, budget research, product shopping, calculators, information and unclear terms. Review ambiguous terms manually. Keep vendor wording separate from service fit. Apply the same dictionary to both windows and retain changes.
4. For each pilot, compare five relevant searches in the intended market. Record the date, location, device, top ten organic result types, recurring vendor promises, evidence and reasons to choose a provider. Separate directories, software products, articles and service firms. Capture a competing example and a specific decision the Projekts page can answer better. Validate the market before taking a third-party volume estimate literally.
5. Confirm who handles each offer, available project starts, what the first consultation delivers, sales coverage hours and which proof can be shown. Freeze release identifiers, target URLs and the primary business metric in the log.

**Exit.** A second reviewer can reproduce the headline totals and classify a sample of terms consistently. Where CRM history is unavailable, begin forward measurement immediately and leave historical values unknown.

## 4. Phase 1 — Restore discovery and clean up old paths

### 4.1 Inspect and resolve

| Issue | Scope | Action and acceptance |
|---|---|---|
| Unknown to Google | Mobile app development, customer self-service portal, CRM lead qualification, recruitment portal, travel document workflow | Run GSC Live Test on the bare URL and inspect the www alternate. Save rendered text, fetch result, crawl eligibility, sitemap and referring pages. Correct concrete failures. Request indexing once for eligible changed pages. |
| Discovered, currently not indexed | Spreadsheet-to-CRM migration | Check distinct migration value against the software hub, server response, rendered links and canonical. Show an import rehearsal, reconciliation and rollback example. Reinspect after crawl. |
| Indexed with little or no exposure | Especially web applications, local SEO, salon loyalty and MVP | Inspect the last crawl versus the most recent substantive change. Re-evaluate query fit only after confirming the current version has been seen. |
| Previously conflicting hosts | All live routes | Keep the corrected non-www domain. Check the 62 sitemap entries, robots, canonicals and www paths. For each current path require bare HTTPS 200 and equivalent www 308 directly to it, preserving test query parameters. Keep a separate test for obsolete paths. |

The prior crawl found links from 6–20 other pages to each of the six gaps. Check whether the visible, crawlable link is relevant and leads to a distinctive page before adding more links. A 200 response alone does not establish indexing. See [URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en) and [Google’s recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).

### 4.2 Legacy decision table

| Old service URL | November impressions | Candidate action |
|---|---:|---|
| `/services/app-development` | 4 | Compare archived scope to `/services/mobile-app-development`. Use a permanent redirect for equivalent app work. Do not imply visionOS capabilities from a query. |
| `/services/ai-solutions` | 6 | Compare historical work to `/services/ai-automation`. Redirect only for a genuine service replacement. |
| `/services/digital-strategy` | 1 | Retain 404 if no equivalent survives. Restore a page only for an actively sold, distinct strategy engagement. |

Google last recorded those old pages as indexed on November 19. They returned 404 in the live audit. Verify original intent from archived content or release history. Record disposition, evidence and owner for each. Apply accepted mappings in `content/redirects.json`, consumed by `apps/website/next.config.mjs`. Test temporary mappings in preview before shipping a permanent 308. Update internal links to final destinations. Avoid homepage catchalls per [Google’s URL migration guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

**Exit.** All 23 current pages have a status, evidence date, next action and owner. All three legacy decisions have a passing test. Keep 62 canonical sitemap entries during the pilot and reconcile the original 30 redirects plus approved additions. No redirecting or missing URL appears in the sitemap. Check again at 7, 14 and 28 days. For persistent gaps compare fetch logs, duplicate selection and distinct buyer value. Leave external indexing outcomes open until confirmed.

## 5. Phase 2 — Connect organic entry to a sales outcome

### 5.1 Use the existing system

| Existing surface | Implementation requirement |
|---|---|
| `lib/analytics.js`, `components/analytics/AnalyticsTracker.jsx` | Reuse session attribution, entry path and the existing event pipeline. The delegated click selector misses plain `btn-primary` links in the service and solution heroes. Add a scoped tracking attribute and a single handler with safe placement and service metadata. Avoid double firing or triggering homepage animation styles. |
| `apps/website/app/services/[slug]/page.jsx`, `apps/website/app/solutions/[slug]/page.jsx` | Preserve the selected service and exact offer. Booking currently routes to web application development, which by itself loses the buying context. Use the mapping in the service map. |
| `components/sections/ContactSection.jsx`, `apps/website/app/contact/page.jsx` | Keep the current service parameter, add an allowlisted offer identifier and pass both to intake. Confirm the visible selection, support correction and clear stale offer context on incompatible changes. |
| `components/chat/ProboChatWidget.jsx`, `apps/control/app/api/chat/handoff/route.js` | Carry the same session, safe landing path, offer and acquisition evidence through the consented handoff. Test both enabled handoff paths. V2 currently forwards UTM fields without the same explicit referrer and click-ID flag as the contact form. |
| `apps/website/app/api/[...path]/route.js`, `apps/control/app/api/site/v1/[...path]/route.js` | Preserve the website-to-control transport. Update the request contract and compatibility tests where needed. Deploy additive control changes before website clients. |
| `apps/control/app/api/contact/route.js`, `lib/crm-db.js` | Keep server persistence and submission replay handling authoritative. Store validated acquisition context separately from the final submission page. Log delivery failures against the existing lead for follow-up. |
| `lib/crm/leads.js`, `components/crm/workspace/ReportsWorkspace.jsx` | Expose acquisition, requested offer, assigned owner, next task, qualification date and outcome in existing authorized CRM views. Keep the current stage model. |

### 5.2 Attribution contract

- **Entry** is the first pathname in the submission session. **Offer** is the validated purchase context, such as `booking-system`. **Service** is the existing service slug selected on submission. **Conversion path** is the page that submitted the lead. Store all four separately. A pricing page visit must not change the entry path.
- Prefer an exact session match. Capture an immutable, normalized entry snapshot at submission when available. If a permitted analytics event arrives later, reconcile only a matching session and retain provenance. A visitor-only last-session fallback exists today. Mark it inferred and exclude it from confirmed same-session organic results. A missing source stays unknown. Do not assign missing entries to the homepage.
- Keep `source` for form, advisor or manual capture. Use the existing channel classifier for `Organic Search` and report Google separately when identifiable. Paid campaign evidence overrides search referrers. Audit ambiguous social identifiers and missing referrers separately. Internal navigation uses offer context and no campaign tags. A later direct visit may have an earlier organic assist, reported separately when supported.
- Proposed additional reporting fields are `offer_id`, `entry_path_at_submit`, `attribution_basis`, `first_human_reply_at`, `first_qualified_at` and a stable outcome reason. Reuse equivalent existing fields if present. Use additive nullable storage and controlled values. Preserve original source, timestamps and changes. Keep historical unknowns null.
- Allow only known public offers and paths. Strip URL queries and fragments from path telemetry and use referrer host only for reporting. Extend both metadata allowlists for `offerId` if needed. Never place contact details, free text, transcript, raw search strings, service credentials or CRM lead IDs in analytics. Keep private data in authorized intake and CRM surfaces. Form submission must work without analytics or browser storage.
- Google queries remain aggregate. A lead can be tied to a supported acquisition session, page and offer. Never claim the individual typed a specific GSC term.

### 5.3 Event and counting rules

| Step | Record | Count once per |
|---|---|---|
| Organic landing | `analytics_sessions.entry_path`, channel and `pageview` | Eligible session |
| Offer viewed | Commercial path viewed and validated offer mapping | Session and offer |
| Quote action | `cta_click` with page, offer, service and placement such as hero, proof or closing | Session and offer for rates. Keep raw clicks for diagnostics. |
| Form or advisor started | First genuine `contact_focus` or `probo_handoff_started` | Session and path type. Keep form and advisor separate. |
| Error | `lead_failed` with safe error category | Failed attempt. Report affected sessions too. |
| Saved inquiry | Distinct persisted lead from form or explicitly consented advisor handoff | Canonical CRM inquiry after deduplication |
| First qualified | First documented match to the sales rubric below | Distinct opportunity, even if reopened or later lost |
| Proposal and win | First recorded proposal, then agreement confirmed by sales | Distinct opportunity per milestone |

Browser `lead_submitted` and `probo_chat_lead_submit` are diagnostic events. Never add them together as leads. The form honeypot can return HTTP 200 without saving a record. A replay can return an existing lead. Neither creates a new conversion. Preserve anti-spam behavior. Fix false success telemetry and count actual committed records server-side. Reconcile legitimate form and chat duplicates by human review of the same project. Preserve distinct projects from the same company.

### 5.4 Sales response contract

1. **New.** Assign the offer owner and create a due task on save. Unassigned records go to a staffed fallback queue. Check it twice each business day. A failed notification must leave the inquiry visible and retryable without resubmission.
2. **Contacted.** Record the first human response within the existing one-business-day promise. Use a documented coverage calendar and timezone. Confirm the project in one sentence, ask up to two necessary questions and propose a scoping step. An automatic receipt is not the first human reply.
3. **Scoping.** A human confirms a reachable prospect, an actual business need matching a supported service, interest in paid work and an agreed next step such as a discovery call, technical review or request for a written scope. Record the next action, date and owner. Unknown budget alone does not disqualify. Do not add a public minimum-spend gate.
4. **Proposal, won or lost.** Track proposal sent date, value and currency. Mark won on documented acceptance. Record a loss reason such as no response, fit, timing, price or competitor. Review unanswered inquiries on business days 2 and 5 after the initial reply, respect declines and close with reason after review. Keep support, employment, vendor pitches, QA, spam and duplicates out of new-business measures.
5. **Separate historical and current qualification.** Current CRM reporting counts `scoping`, `proposal` and `won`. Preserve that snapshot. Record first qualification once even when a later loss changes current status. Require a rubric review for skipped stages. Never aggregate values across currencies or count estimated value as collected cash.

**Exit.** Both conversion paths pass the test matrix below. Sales can find the resulting test record, its entry page, requested offer, attribution confidence and follow-up. A loss after qualification retains the historical milestone.

## 6. Phase 3 — Publish three measurable offers

Use the [launch briefs](docs/organic-leads/service-map.md) and release one pilot at a time. Suggested windows are days 11–15 for the audit, 16–21 for booking and 22–30 for custom software. Prepare in parallel. Stage the shared layout behind per-route configuration so the other 20 pages keep their current experience. Record any sitewide dependency that affects comparison pages.

**Page contract**

1. First screen at 390 and 1440 pixels wide answers who the service is for, what is delivered and how to request a scope. Use one service-specific primary action and a relevant case link. No mandatory chat, meeting scheduler, gated download or budget field.
2. Place an approved example, delivery outline, pricing basis, material exclusions and ownership terms immediately after the opening. The present ten service pages put the dedicated rollout at about 69–74% and the pricing section at 93–94% of extracted text. Those measurements describe text order. Visitor scroll behavior remains unknown.
3. Follow with a concrete deliverable checklist, who should buy an existing tool, dependencies, implementation proof and concise FAQs. Keep valuable engineering detail available below the buyer section. Render essential content and links in initial HTML.
4. Use one descriptive title and H1 matching the job. Keep the canonical path, breadcrumbs, accurate structured data and page metadata aligned. Test title pixel limits and existing quality checks. [Google’s title guidance](https://developers.google.com/search/docs/appearance/title-link) supports clear, descriptive copy. Avoid lists of repeated synonyms.
5. Carry the offer into contact. Retain name, email and service as required fields with editable preselection. Phone, website, company and project notes remain optional. Use the existing honeypot correctly. Show the one-business-day response expectation, accessible errors, preserved values after failures, and the retry or email fallback. Do not imply work has been accepted on submit.
6. Use `getPublicCatalog()` from `lib/catalog-public.js` and approved-public claims in `content/claims.ts`. The current catalog and December 3 decision record supersede stale draft figures in `PRODUCT.md`. Honor the pricing override. Business Launch, Growth and monthly support prices apply only to those packages. Bespoke CRM, booking and audit work use written scopes unless separately priced. Confirm timing, recurring fees, hosting and external services.

**Exit per offer.** Editor verifies offer truth, proof, exclusions and testimonial permissions. Engineering verifies a complete mobile and desktop journey, exactly one saved lead on retry, presence of public content without client rendering, and no unexpected differences on untouched pages. Record release and recrawl dates separately.

## 7. Phase 4 — Turn proof and research into buying paths

- **Week 3.** Add contextual links from the Glitz case study to booking and the Next.js audit where supported. Link Rise Up to the CRM section and the existing roofing example. Keep the route back to proof from every offer. Confirm actual rendered links in main content.
- **Week 4.** Improve the custom software cost guide in place. It received 247 page impressions across both hosts and zero clicks. Include an approved worked scope with assumptions, exclusions and a matching quote action. If no custom price can be published, show a clearly labeled sample scope, cost drivers and a way to request pricing. Do not treat guide impressions as inquiries.
- **Weeks 4–6.** Route guide readers by problem using the service map. Measure transitions, saved inquiries and qualified outcomes by original entrance. Keep calculators and technical guides only where they help buyers decide. No blanket pruning or mass publishing.
- **Week 5 onward.** Review current referring sites and competitors’ relevant references before making authority claims. Prepare one evidence asset per pilot, such as an approved remediation example, booking walkthrough or anonymized CRM process diagram. Identify up to five relevant client, partner or industry placements per asset. Log audience, permission, destination and measurable referrals. Outreach, quotes, logos and external publication require appropriate approval. Avoid paid ranking links and exchange schemes per [Google’s spam policies](https://developers.google.com/search/docs/essentials/spam-policies).

**Exit.** All three offers have a verified proof source, an incoming contextual link and a clear path to contact. The cost guide has a usable decision aid. Evidence assets remain internal until cleared. No external placement is a release dependency.

## 8. Phase 5 — Measure, diagnose and decide

### 8.1 Weekly review

Every week the growth lead brings finalized GSC data and analytics brings the matching acquisition sessions. Sales reviews qualified and rejected opportunities. Use the same timezone when combining periods, preserve original timestamps, and retain the sales calendar separately for response deadlines. Break down by offer, entry path type, country, device and form versus advisor where sample size permits. Exclude internal QA, identifiable bots, spam and duplicates consistently. Treat missing measurement as unknown.

| Metric | Calculation and use |
|---|---|
| Query disclosure | Disclosed query impressions ÷ unfiltered property impressions. Always accompany intent shares with coverage. |
| Service visibility | Count broad and narrow disclosed service impressions and clicks separately. Provider is a subset of broad. Show the number of relevant terms, page destinations and impression-weighted position. |
| Relevant CTR | Clicks ÷ impressions for the same query set. Inspect rank, device and country before testing a snippet. |
| Organic visits to offers | Distinct eligible organic sessions viewing the offer, split by direct entry versus navigation from a guide, case, tool or other entry. Site totals deduplicate across offers. |
| Quote interest | Organic sessions with the offer’s quote click ÷ organic sessions viewing the offer. Track direct form and advisor entries separately. |
| Form and advisor completion | Distinct sessions with a saved inquiry through that path after start ÷ distinct sessions starting that path. Report missing event links separately. |
| Valid inquiry rate | Organic sessions generating at least one genuine inquiry ÷ eligible organic sessions in the same cohort. Also show unmatched saved inquiries. |
| Qualification rate | Unique inquiries first qualifying within 28 days of creation ÷ genuine inquiries in that creation cohort. Flag immature cohorts. Report late qualifications separately. |
| Pipeline | Unique qualified, proposed and won opportunities by offer and cohort. Show time to first reply, overdue records and loss reasons. Keep open proposal value and signed value distinct by currency. |

Use a dash for a zero denominator. Use zero only for measured absence. A GSC click is not equivalent to an analytics session. Keep search acquisition, behavioral and CRM denominators separate. If testing two offers in one session, credit a saved inquiry to its submitted offer once and mark other relevant views as assists.

### 8.2 Decision rules

At 24–48 hours verify routes, intake and alerts. At 7 and 14 days check crawl, relevant terms and failures. For search comparisons use the 28 finalized days before release versus the first 28 complete days beginning after the first confirmed post-release crawl. For intake comparisons start the first full day after deployment. Annotate the host fix and other changes. Compare similar unchanged pages as context. These are observational comparisons. Preserve both earlier and current versions.

The thresholds below are proposed triage rules for this small site. Use them to trigger investigation. They do not establish statistical significance. Address reproducible defects immediately regardless of volume.

| Observation | Next action | Owner |
|---|---|---|
| Eligible URL still unknown or excluded after 14 days | Check stored versus live result, selected canonical, links, response and crawl logs. Escalate unresolved cases at day 28. | Technical SEO |
| Indexed for a full 28 days with fewer than 10 disclosed relevant impressions | Check disclosure and page totals first. Revalidate buyer wording, market demand and result types. Refine one offer before creating another URL. | Growth |
| Relevant impressions recur but most are outside the top 20 on query-level averages | Improve distinctive implementation evidence, relevant links and comparison coverage. Do not prioritize CTR experiments yet. | Offer owner |
| At least 100 relevant impressions at comparable top-ten query averages and zero clicks | Review actual titles, competing results, brand and snippet promises by market. Test one title or description change. | Editor |
| At least 30 organic offer sessions with zero quote actions and zero handoffs | Reproduce the tracking path, then test proof placement, fit or the action wording one change at a time. | Product |
| At least 10 starts and zero saves | Compare saved records with event losses. Reproduce validation, proxy, mobile keyboard, consent and server errors immediately. | Engineering |
| Five genuine inquiries and none qualify | Review conversation notes privately for mistaken product, geography, affordability or unclear scope. Revise fit language without adding a blanket budget gate. | Sales |
| Qualified conversations arrive but proposals or wins stall | Audit response time, scoping friction, exclusions, decision makers and lost reasons before increasing traffic. | Sales |
| Too little data after 28 days | Extend to 56 or 84 finalized days. Keep raw counts visible. Reassess demand at day 90 even if a threshold was never reached. | Growth |

### 8.3 Expansion policy

Review further investment at days 60 and 90. Expand a proven offer when qualification repeats and the team can deliver profitably. If only one qualified lead exists, keep the offer active and address the next evidenced bottleneck. If none exists, identify the earliest failing step and assign one corrective experiment with a review date. Do not infer poor conversion from a page without meaningful traffic.

Use the existing [owner decisions](docs/transformation/OWNER-DECISION-QUEUE.md) and [provisional route rules](docs/transformation/provisional-routes/README.md) for new URLs. A new page needs a distinct job, vendor-oriented results, differentiating evidence, a unique intake path, a link plan and recorded approval. Compare the proposed content with sibling pages under the project’s ≤0.20 five-word overlap rule. Run existing metadata and quality checks. Add approved pages to content registration, metadata, manifest, sitemap and navigation together. Retain current URLs if evidence is insufficient. No automated city, platform or industry variants.

## 9. Release and verification contract

### 9.1 Tests to add or extend

Run with synthetic fixtures and an isolated database. Stub external delivery. Verify the thank-you state, actual storage and report output together.

| Test | Input journey | Required result |
|---|---|---|
| T01 | Google organic → booking offer → contact | Original booking path, booking offer, web application service, organic channel, one saved lead and assigned next task |
| T02 | Google organic → cost guide → CRM section → pricing → contact | Guide remains entry, CRM offer survives compatible transitions, final service is custom software |
| T03 | Audit page → Probo → consented handoff | Correct service and channel, one inquiry. Report and transcript permissions remain independent. Declining handoff creates no sales inquiry. |
| T04 | Paid campaign with search referrer, direct visit, partner referral, missing session, blocked storage | Correct classification in each fixture. No false organic credit or blocked contact submission. |
| T05 | Retry, replay, double click, conflicting submission ID, honeypot | One saved record for identical retry, conflict handled, no honeypot conversion or duplicate notification |
| T06 | Fast submission before analytics, unavailable collector, failed notification, CRM write error | Reconcile exact session when possible. Saved leads survive notification failure. Failed writes show retry without success credit. |
| T07 | Change service, malformed offer, back navigation, route transition | Invalid context dropped, valid selection editable, no stale booking credit, no duplicate CTA event |
| T08 | New → contacted → scoping → proposal → lost → reopened | One first qualification, correct current snapshot and history, disposition and task retained |
| T09 | Manual duplicate, test record, salesperson-created inquiry, mixed currencies | Auditable exclusions, no inferred organic source, no mixed-currency sums |
| T10 | 360, 390, 768, 1280 and 1440 px, keyboard, reduced motion, no JavaScript crawl | Offer, proof and contact link readable. Accessible focus and errors. No blocked controls or regressions to the homepage hero and Probo. |

### 9.2 Existing checks

From the repository root, review affected workspaces and the installed Next.js guides before implementation. Build the affected applications before running preview or production-build tests. Run the applicable existing checks and new fixtures. Keep reports in an isolated candidate checkout or ignored evidence directory.

| Context | Commands |
|---|---|
| Content and UI | `npm test`, `npm run test:seo`, `npm run check:probo-ui` where the advisor changes |
| Backend and bridge | `npm run test:crm`, `npm run check:crm-api`, `npm run check:contact-api` (includes the split transport check) |
| Production builds | `npm run build:all` for website and control changes, or `npm run build:website` for website only |
| Local render checks | Start `npm run preview:seo-release` after the website build. In a second terminal use `npm run check:seo-release -- http://127.0.0.1:3100` and `npm run check:seo-quality -- --profile=GF --origin=http://127.0.0.1:3100`. |
| Paired integration | Use an isolated website and control test pair for T01–T09. The rendering preview clears bridge credentials and cannot prove lead persistence. Run CRM visual checks when changing reporting. |

Preserve existing title, metadata, content, performance and duplication tests. Meet the service and solution page minimums with useful scope details and verified examples. Compare all active canonical URLs, redirects, intentional 404s, unpublished work, noindex campaign pages and mobile behavior to baseline. Verify public claims and catalog output with prices on and off. A passing crawl is distinct from a passed sales journey.

### 9.3 Rollout and recovery

- Capture the working build, route manifest, migration state, QA artifacts and rollback owner. Use compatible additive schema changes. Verify a restore on an isolated copy before a data migration.
- Ship control compatibility first, then website tracking and individual page releases. Check read-only public responses immediately. Never run mass lead fixtures against production. A live test inquiry needs explicit authorization, a test label, and exclusion from reports.
- Pause or roll back the affected change for lost or duplicated inquiries, incorrectly exposed data, unreachable contact, accidental noindex, broken canonicals, redirect loops or unsupported claims. Preserve valid leads and consent records. Roll back application versions independently and leave compatible columns in place. Correct permanent redirects at their destination as cached responses may persist.
- Record the failed test, affected interval, reconciliation and recovery check before resuming. A short-term ranking fluctuation alone does not trigger a rollback.

**Definition of complete.** The implementation is complete when the release evidence, 23-page register, functioning acquisition-to-CRM tests and review schedule exist. The business outcome is separately complete only when the CRM contains a verified qualified organic opportunity. If that has not happened by day 90, report the shortfall and the next decision explicitly.
