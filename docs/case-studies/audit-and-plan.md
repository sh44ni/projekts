# Glitz & Glamour and Rise Up Roofing
## Case study audit and refresh plan

**Projekts Vision · 16 December 2026 · Internal review**

[Open the interactive storyboard](review.html) · [Current Glitz page](https://projektsvision.com/case-studies/glitz-and-glamour-studio) · [Current Rise Up page](https://projektsvision.com/case-studies/rise-up-construction)

**Lead with the potential customers Projekts brought in.** Glitz generated **314 booking requests through organic traffic**. Rise Up received **16 roofing leads from organic Google Search in 90 days** and recorded **31 clicks to call**. Its team manages **21 active deals worth over $150,000** in a single CRM.

The results come from the four supplied production screenshots, the monthly fee and your confirmation of organic attribution and total pipeline value. The nine local Playwright previews use the supplied aggregate booking, registration, marketing and pipeline counts. Customer identities, illustrative jobs, individual demo prices and card balances are fictional. Both website stories, the directory and homepage now use the refreshed content in the local production build. Client databases remain unchanged.

### Website gate · passed locally on December 16

Build `45UlW47SkhKBW-B9zXXxi` passed `npm test`, `npm run test:seo`, `npm run check:probo-ui`, the release crawl (64 pages, 62 indexable, 30 redirects, 8 negative routes, 144 images) and GF quality checks on all 62 pages. Run `node scripts/check-case-results.cjs` against the production preview on port 3100 for homepage tabs, directory, proof, zoom and keyboard, links, editable service selection and server HTML at 360, 390, 768, 1280 and 1440 px. Local reference screenshots and reports live under `.local-seo/cases-release/`. The rendering preview does not submit leads. See the [lead release log](../organic-leads/review-log.md) for intake tests and rollout. The audit below describes the earlier site.

## 1. What gets in the way today

I compared the December 16 crawl of the two published pages, their source, the 25 existing image assets, the four supplied screenshots and the client applications.

| Where | What buyers see | What to change |
| --- | --- | --- |
| Glitz search result and opening | “64/69 URLs” in the title. All four metrics cover indexing, clicks, impressions and a heading audit. The first visual is the salon website. | Lead with the 314 bookings generated organically, then show client registration and the subscription savings. The 69 submitted URLs and 69 registered accounts are unrelated. |
| Rise Up search result and opening | “24,081 Impr” in the title, followed by 81 URLs, 15 stages and 53 permissions. The first visual is another storefront. | Lead with the 16 organic Google leads and 21 active deals. Show how Client 360 connects the office to the crew. |
| Both stories | The page lists evidence records before the business problem. Business impact is the sixth main section and the walkthrough is eighth. The introduction, at-a-glance summary and technical material repeat the same features. | Lead with one outcome, a dated proof line and one real task. Place the problem and walkthrough together. Keep sources, architecture and historical search data in a compact appendix. |
| Screens and captions | Glitz separates the booking from the reward. Rise Up shows the estimator, proposal, contract, warranty and permission screens, with no continuous example of the work on site. | Follow the same fictional person or job throughout. Give each image a sentence explaining what the person can do next. |
| Contact path | Both lead with “Let’s talk about your business” and preselect the first service, custom software. | Use a specific question and action for each audience. Let readers review the related solution before starting a project. |

**Keep** the current URLs, useful technical evidence, client identity and links to relevant solutions. Keep organic acquisition front and center. Move older Search Console charts into a short dated note. Glitz’s 90-day Search Console period and Rise Up’s September–October export have different dates from the operational numbers. Never divide one by the other to infer a booking or lead conversion rate.

## 2. Glitz & Glamour Studio

### Opening copy for review

> **Organic traffic brought Glitz 314 booking requests.**
>
> Clients who discover Glitz online can choose a service and request a time on the spot. Each request goes straight to the front desk. Clients who register also get a digital loyalty card they can save to Apple Wallet or Google Wallet.

**Search title** — Glitz & Glamour | 314 Organic Booking Requests
**Portfolio card** — 314 bookings generated organically, 69 registered clients and $1,440 in annual loyalty subscription costs avoided.

### Metrics in display order

| Result | What it measures |
| --- | --- |
| **314 bookings generated** | Count the request when a prospective customer submits it. This includes requests later cancelled and repeat bookings. The goal is to measure demand generated. |
| **69 registered clients** | Registration creates a loyalty card. The number describes accounts and does not measure Wallet downloads. |
| **$1,440 annual subscription cost avoided** | The studio replaced a $120 monthly third-party loyalty subscription. The annualized cost is $120 × 12. Hosting and development costs remain separate. |

The booking total covers all stages in the supplied Glitz snapshot. Only Rise Up uses a 90-day window. Keep visit completion in the loyalty demonstration, outside the main results.

### Walkthrough and image decisions

1. **Follow the organic inquiry.** A prospective client discovers the salon, selects a service and submits a time request. Show [314 bookings in the desk view](previews/glitz-bookings.png) with a pending request the staff can act on.
2. **Show the next step.** In [the client and loyalty comparison](previews/glitz-clients.png), the registration total is 69. Show the same fictional client on the member card. Switch from [six stamps](previews/glitz-before.png) to [seven stamps](previews/glitz-card.png) to demonstrate how finishing a visit updates the card.
3. **Explain the saving.** Connect the automatic stamp to the removed monthly subscription. Keep app, AI, event contracts and native Wallet pass examples secondary. Label the member card as a web view.
4. **Invite an inquiry.** “Want more people who find your salon to book?” → **Plan my salon booking system**. Link to [salon loyalty software](https://projektsvision.com/solutions/salon-loyalty-software) for readers comparing approaches.

Replace the old booking and customer images. Move the storefront and technical search charts below the main story. Check any old Wallet or mobile app visuals for real member details and scannable codes before reuse.

## 3. Rise Up Roofing & Construction

### Opening copy for review

> **16 roofing leads from organic Google Search in 90 days.**
>
> Homeowners can request an estimate or contact Rise Up directly from a roofing service page. The office and field crews now use one CRM to manage 21 active deals, from new inquiries to jobs on site.

**Search title** — Rise Up Roofing | 16 Organic Google Leads in 90 Days
**Portfolio card** — 16 organic Google leads and 31 clicks to call in 90 days. Rise Up manages 21 active deals worth over $150,000 across all sources in one CRM.

### Metrics in display order

| Result | What it measures |
| --- | --- |
| **16 organic Google leads in 90 days** | All 16 website leads came through organic Google Search, as confirmed by Projekts. Show the [90-day Web & Marketing results](previews/riseup-marketing.png) with the lead count. |
| **31 clicks to call** | Phone link activity in the same 90 days. A customer may also submit a form, so keep the two figures separate. |
| **21 active deals in the current pipeline** | The sales board shows current work across all sources as of the December 16 snapshot. The 16 lead submissions describe a 90-day period. Do not add the figures or calculate a close rate from them. |
| **$150K+ in current pipeline value** | Projekts reports over $150,000 across the 21 active deals from all sources as of December 16, 2026. |

### Where the 21 active deals stand

| Sales board stage | Deals |
| --- | ---: |
| New leads | 4 |
| Leads contacted | 4 |
| Estimates scheduled | 8 |
| Estimates sent | 0 |
| Follow-up | 0 |
| Contracts sent | 4 |
| Active jobs | 1 |
| **Total active pipeline** | **21** |

Highlight eight scheduled estimates and four sent contracts. The nonempty stages appear in the main preview. The complete seven-column board is available in the [pipeline screenshot](previews/riseup-pipeline.png). Keep the active deal count separate from the number of signed jobs.

### Pipeline value

Display **$150K+** next to the active deal count. Use “Over $150,000 in pipeline value across 21 active deals” above the stage breakdown. This is the aggregate value supplied by Projekts for the current pipeline across all sources. Keep it separate from the 90-day Google organic lead count, signed revenue and payments collected.

### Walkthrough and image decisions

1. **Lead with [Client 360](previews/riseup-client.png).** A homeowner calls. The office can see the inspection, proposal, contract and crew lead in one timeline.
2. **Trace the handoff.** In the [pipeline](previews/riseup-pipeline.png), find Juniper House under Active Jobs. Open the matching [job card](previews/riseup-job.png) and [milestone checklist](previews/riseup-field.png). Show how a material delivery note reaches the team. The dashboard shows seven columns, a summary of a more detailed workflow.
3. **Show the role boundary.** Before public capture, use a crew-permission view and verify the actions and financial fields available to that role. The preview is a narrow job detail component with a fictional amount and edit button. It does not establish what a crew member can access. Keep the estimator and warranty as optional homeowner views. Remove the permissions matrix from the main story.
4. **Offer a next step.** “Want more roofing leads from Google and a clear way to follow up?” → **Plan my lead and CRM system**. Link to the [roofing CRM solution](https://projektsvision.com/solutions/roofing-construction-crm).

## 4. Phased delivery and acceptance checks

| Phase | Work | Ready to proceed when |
| --- | --- | --- |
| 0 · Audit and draft | **Done for review.** Compare pages, inspect the counters and produce an interactive storyboard. | All nine preview assets load. Both customer stories use the same fictional records throughout their respective walkthroughs. |
| 1 · Acquisition results | **Done for review.** The supplied figures and organic sources are confirmed. Lead with bookings generated and Google leads. Include the current active pipeline. | Preview shows the correct date windows, $150K+ in current pipeline value and all five populated stages totaling 21 deals. |
| 2 · Finalize visuals | Use isolated fixtures and current full app layouts. Capture desktop and mobile views, including a genuine crew-role screen. Export responsive WebP or AVIF and write descriptive captions and alt text. | Verify each state against the app. Inspect full-size screens for names, addresses, email, photos, phone numbers, identifiers, QR codes, real deal values and browser chrome. Clearly label the real totals and fictional client or project details. |
| 3 · Rebuild both stories | Implement the approved introduction, proof, walkthrough, ownership and service-specific contact path. Put detailed evidence below. Update listing, homepage, social cards and assistant references together. | Preview every surface. The homepage, result cards, page, structured data and contact preselection agree. Other studies retain their content and layout. |
| 4 · Test and release | Run the website build, relevant content tests and Playwright checks. Test 360, 390, 768, 1024 and 1440 px, zoom, keyboard, reduced motion, image loading, links and forms using a test destination. | Both original URLs return 200 with correct canonical, title, one H1 and approved claims. No horizontal overflow or clipped controls. No real inquiry is sent during testing. Publish only after review. |
| 5 · Assess lead quality | Compare equal pre/post periods, starting with 28 days. Segment by case, landing source and service. Count distinct readers, contact starts, accepted submissions and qualified opportunities. | Report qualified inquiries per 100 case readers with raw counts. Separate organic entry from visits assisted by a case study. Extend the period if samples are too small to draw conclusions. |

### Where the website changes belong

- `content/case-studies.ts` and `content/claims.ts` hold titles, descriptions, card copy, metrics, proof, FAQs, screenshots and publication status. Retire outdated claims from the main story while preserving historical sources.
- `apps/website/app/case-studies/[slug]/page.jsx` controls section order, metric display, structured data and the contact link. `components/case-studies/CaseStudyShowcases.jsx` has a separate hardcoded gallery. Consolidate the image list so an old screenshot cannot return. Keep the existing Glitz interactive demo only if it adds information.
- Review `components/home/HomeWorkShowcase.jsx`, `components/sections/WorkSection.jsx` and `apps/website/app/case-studies/page.jsx` for hardcoded statistics, default shots and captions. Update the listing’s wording about public captures to reflect labeled demo screens.
- Audit `content/page-meta.ts`, relevant portfolio summaries, social preview images, Probo answers and generated data. Preserve valid historical SEO articles. Both current contact links derive from the first service. Keep custom software for complete builds and select Wallet development only for a pass-specific inquiry. Preserve the case reference through the form.

### Evidence trail and scope

- **Glitz** — The supplied Bookings and Clients screenshots, confirmed organic acquisition, the owner’s monthly price and the existing approved subscription-removal entry. In the Glitz project, see `src/app/admin/bookings/page.tsx`, `src/app/api/admin/bookings/route.ts`, `src/app/api/admin/customers/route.ts`, `src/app/api/auth/signup/route.ts` and `src/app/card/page.tsx`.
- **Rise Up** — The supplied All Sources board, Web & Marketing screenshot and Projekts’ confirmation that all 16 website leads came from organic Google Search. In the Rise Up project, see `backend/app/services/marketing_analytics_service.py` for counters and `backend/app/services/attribution_service.py` for channel classification and value fallback. The marketing funnel, dashboard, clients and jobs components are under `crm/src/components/`.
- **Preview scope** — Playwright rendered local UI components on an isolated loopback server using in-memory fixtures. The member card states were staged separately. The review tests cover presentation, image loading, zoom controls, comparison states, notes, navigation and overflow at five widths. The tests cover the local review only. The application and live site remain unchanged.
