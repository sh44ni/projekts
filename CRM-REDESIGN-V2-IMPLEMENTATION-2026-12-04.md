# CRM V2 implementation and verification

4 December 2026. **Implemented and tested locally; not deployed.** The earlier functional CRM release remains live. This turn made no SSH, PM2, Nginx or production-data changes. The SEO intelligence folder remained excluded.

## Delivered

- Removed permanent navigation and record sidebars. A compact header opens a centered module chooser; records, editing, filters, document settings, search, access and financial reviews share centered pop-ups.
- Preserved the original white/gray SVG branding. Added consistent icons, neutral dark surfaces, readable typography, responsive tables and clear loading/error/empty states.
- Rebuilt the lead board with company-first cards, independently scrolling open-stage columns, real counts, separate currency totals, follow-up cues and mobile stage selection. All six stages, paging, movement, Lost reasons, saved views, search and archive/restore remain operational.
- Lead and client records open on readable summaries. Editing is deliberate; contact corrections, next actions, activity, source records, advisor/consent material and linked documents remain accessible.
- Proposal/contract/invoice editing uses a full document canvas and centered metadata/settings pop-ups. Line items, discounts, taxes and totals retain the existing exact-money rules. Saved revisions, conversion and protected signing evidence remain intact.
- Invoice lists include currency-separated workspace summaries. Receipt, credit and status changes now require review before confirmation; correction dialogs show their impact. Corrective receipt/allocation actions sit in contextual menus.
- Inbox is a full-width conversation list with centered transcript pop-ups. Reports retains contextual period controls and website analytics. Business settings opens from a concise summary into an edit pop-up. Accounts stays DIP.
- Shared dialogs contain focus, restore it on close, preserve drafts during discard review, isolate nested pop-up cancellation, and prevent accidental navigation or tab changes while editing. Browser Back, stale saves and retry keys were exercised.

## Final candidate

Build: `kDTuSN9jx8z60gWJa3tFQ`.

CRM source hash: `02061f9f8814fe6d03f93199392becddc51ff196c078605d61c9fa701a19bfd2`.

No schema, money-service, authorization-service or public enquiry API changes were required. External email sending and signing remain manually recorded events; Accounts has no accounting implementation.

## Checks

| Gate | Result |
| --- | --- |
| Production build | Passed; stamped candidate above |
| Full CRM release checker | 12 script groups passed |
| CRM domain regression | 15 groups passed, including migration/rollback, money, >250 leads and >1,000 documents |
| Isolated production HTTP assertions | 57 passed |
| Public G5 quality crawl | 62 pages; 0 errors, 0 warnings |
| Headless Playwright on compiled production build | 17 workflow groups passed; no page errors |
| Responsive width assertions | 54 across nine modules at 1280/1024/720/390/360/320 px |
| Source/build pairing and trace privacy | Passed |

The visual gate covers named login, branding/private tracking isolation, module navigation, keyboard focus, dirty-close and browser Back, nested cancellation, stale-save retry, lead/follow-up movement and history, client/contact correction, proposal acceptance and contract/invoice conversion, protected signed-copy upload/download, exact pricing, invoice issue/partial receipt/credit/reversal, settings drafts, mobile document canvas/settings, global search, load recovery and Sales/Finance restrictions. Accounts remained DIP.

Screenshots at 1440 px plus mobile states were generated through headless Playwright CLI and inspected directly. The 720 px reflow check is not a claim of browser-native zoom certification. Fixtures and fabricated PDF evidence stayed in isolated local storage; provider calls were disabled.

## Evidence and reproduction

- `.next/crm-release-stamp.json`
- `.local-seo/crm-redesign/release-gates.json` and `seo-quality.json`
- `.local-seo/crm-redesign-v2/implementation/visual-gates.json` and `ready.json`
- Screenshots in `.local-seo/crm-redesign-v2/implementation/`; `review-*.png` are the compiled application with fictional data, not the HTML concept. The presentation board uses an explicit warm-leads filter.

Run `npm run build`, `npm run check:crm-release`, and `npm run preview:crm` in the local checkout. In another terminal, set `CRM_VISUAL_MODE=production` and run `npm run check:crm-visual`. The visual script refuses non-loopback targets, verifies the source/build stamp and uses the existing Playwright tooling or `PLAYWRIGHT_MODULE_PATH`.

## Production boundary

This candidate is local. Before activation, take a fresh online production backup and persistent-file archive, verify the current VPS process/environment/storage configuration, build and validate the inactive Linux release, and prepare rollback. Activate only the website PM2 application, retain legacy assets, and compare unrelated processes/Nginx before and after. The 4 December backup for the earlier release is retained but does not replace that future preflight.
