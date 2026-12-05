# Projekts CRM: modern workspace redesign

4 December 2026. **Implemented locally; this redesign is not deployed.** The accepted plan below now has a functional implementation. See `CRM-REDESIGN-V2-IMPLEMENTATION-2026-12-04.md` for final build, checks and remaining production release gates. The original concept is retained as a design reference.

This replaces the earlier specification's visual direction and sidebar/drawer instructions. The operational CRM has been deployed separately; its deployment evidence is in `ops/DEPLOYMENT-2026-12-04-CRM.md`. Preserve its working data, routes, permissions and financial rules while rebuilding the presentation.

## Confirmed direction

- Modern, refined dark workspace with readable typography and clear hierarchy.
- **No persistent sidebars anywhere.** Main navigation opens as a centered module pop-up. Lead/client details, previews, filters, document settings and editing actions use centered pop-ups instead of side drawers or inspector rails.
- Keep the original white/gray Projekts logo geometry and fills, `#F4F4F8` / `#A9A9BC`. Interface accents must never recolor the brand.
- Accounts remains **DIP — Development in progress**. No simulated ledger, reconciliation, account balances or accounting reports.
- Use headless Playwright from the CLI for visual and interaction verification. Inspect saved screenshots directly; do not use interactive browser automation.
- Build the complete coherent UI locally, pass the gates, then release it together. This planning work does not deploy the new visual concept.

## Audit: what needs to change

The first release delivers the workflows but leaves too much visual weight on framing, labels and forms. The priority is a product-wide interaction system rather than a color change.

| Current problem | Replacement |
| --- | --- |
| Persistent navigation consumes board width | Compact top header with brand, current module button, search and account menu; centered module chooser |
| Side drawers and editing surfaces compete with the underlying screen | Centered, consistently sized dialogs with a clear title, close control and action footer |
| Records immediately expose a large edit form | Readable record summary first; deliberate Edit action opens grouped fields |
| Repeated panels, borders and badges flatten the hierarchy | Neutral background, lighter records, fewer containers, restrained status colors |
| Lead cards mix primary and supporting information | Company first, contact second, currency and value, then owner and next action |
| Document metadata competes with document content | Full-width paper/editor canvas; metadata and review actions in centered pop-ups |
| Operational and advanced actions have similar prominence | One primary next action; secondary actions in menus; corrective actions require context and reason |
| Legacy Inbox/Reports styling differs from the workspace | Shared headers, tabs, filters, tables, empty/error states and typography |

## Pop-up interaction specification

Use a shared `WorkspaceDialog` primitive, preferably native `<dialog>` with controlled opening/closing. All dialogs are centered on desktop and mobile; none slide in from an edge.

| Surface | Width at desktop | Contents |
| --- | --- | --- |
| Module chooser | 640–680 px | Leads, Clients, Proposals, Contracts, Invoices, Accounts DIP, Inbox, Reports, Settings; highlight current route |
| Record summary | 760–900 px | Lead/client overview, next action, linked documents and activity tabs |
| Create/edit record | 640–800 px | Grouped fields, validation, save state and explicit Cancel/Save |
| Document settings/review | 640–900 px | Parties, currency, dates, terms, validation and transition impact |
| Receipt, allocation, credit or reversal | 640–800 px | Exact amounts/currency, linked records, impact and required reasons |
| Search/filter/confirmation | 480–680 px | Focused controls with clear Apply/Cancel or explicit confirmation |

Constrain width to viewport minus 24–48 px and height to viewport minus 32–64 px. Use internal scrolling, a visible title/close control and an accessible action footer. On mobile, retain the centered pop-up with comfortable margins; no offscreen fields or sideways scrolling.

Opening places focus inside; Tab and Shift+Tab stay inside; background content is inert. Escape closes clean views and follows the same unsaved-change guard as Cancel when dirty. Closing returns focus to the opener. Use accessible names and announce validation/save errors. Do not close on backdrop clicks when unsaved edits or financial confirmations are present.

Keep one primary pop-up open at a time. Switch the same dialog between summary/edit/review states instead of stacking modals. A discard confirmation replaces the current dialog's content and preserves the pending draft. Server save failures and stale-version conflicts retain entered values.

Preserve URL-selected records and browser Back behavior. Refreshing a record URL must restore the correct module and authorized record pop-up. Closing removes only the record selection, retaining current filters and scroll position.

## Phase 1: foundation, navigation and visual language

Rebuild `CrmShell.jsx`, `workspace.css` and shared primitives first. Use a 64 px desktop header and compact mobile header; give the main canvas the recovered sidebar space. Keep current routes and server authorization. Module chooser entries reflect permissions, and direct route requests still enforce them on the server.

Use charcoal background `#101216`, surfaces `#191C23`, dividers around `#2C323D`, off-white text and restrained semantic colors for due/overdue/status. Primary buttons are light neutral. Reserve stronger color for state or attention. Replace text-symbol approximations with one consistent SVG icon set.

Use approximately 28–30 px page titles, 14 px body/table text, 15–16 px card titles and 12 px supporting text. Validate contrast and actual readability at 100% zoom; smaller prototype labels must not become the production baseline. Use a 4/8 px spacing rhythm and restrained 8–12 px radii.

Build `WorkspaceFrame`, `ModuleHeader`, `ContextToolbar`, `WorkspaceDialog`, `RecordSummary`, `StatusBadge`, `DataTable`, `FormSection`, `SaveBar`, `EmptyState` and loading/error components. Keep all CRM styling scoped so public pages are unaffected. Remove obsolete drawer/sidebar CSS after migration rather than layering overrides forever.

Acceptance: all nine modules reachable with keyboard and pointer; no persistent sidebar or inspector rail; original logo in sign-in/header/print; logout, account menu, setup and deep links remain functional.

## Phase 2: lead board and daily work

Make the board the useful default: one heading, one primary Add lead action, concise real counts and separately denominated pipeline totals. Use integrated contextual tabs, visible search and a filter pop-up. Preserve personal views and URL filters.

At wide desktop sizes, show the four open stages as equal columns without heavy outer frames. Preserve all six stage IDs; show Won/Lost through an explicit closed-leads view or stage selection, with counts. Each open column scrolls and paginates independently, with a clear continuation affordance. On narrow screens show one selected stage and retain a list alternative. Do not squeeze four unusable columns into tablet/mobile widths.

Cards show company/name, service, contact, explicit estimate currency, owner and the next follow-up. Due/overdue cues include text. Avoid repeating every available field. Card opening launches the centered record dialog. Stage movement remains available through keyboard/touch controls; dragging may supplement it. Lost still requires a reason.

Use actual API totals, not loaded-card counts. Unknown historical currencies remain unknown and excluded from denominated totals. Keep archive/restore, ordering, saved views and links to source chats/advisor reports.

Acceptance: complete counts with more than 250 leads, stable column paging, keyboard/touch stage movement, currency separation, due filters, empty columns, long names and preserved scroll after dialog close.

## Phase 3: lead and client records

Lead overview: identity, stage, owner, estimate and next action above the fold. Separate Overview, Activity and Documents tabs inside the dialog. Attribution, consent, imported notes and advisor material remain available under Details without crowding the default summary. Edit opens grouped fields in the same dialog; use a clear save footer and inline validation.

Clients: a calm company/person list with useful contact and deal information. Centered client pop-ups show billing details, contact people, linked leads and commercial documents. Keep explicit lead/client associations, duplicate suggestions, contact correction and reversible archive/restore. Do not infer or silently merge companies from names.

Acceptance: stale edits preserve drafts; unauthorized changes remain rejected; source history and original IDs survive; all linked records and archived entities are reachable through appropriate views.

## Phase 4: proposals, contracts, invoices and receipts

Proposals and Contracts get readable status-based lists and the same document workspace. Opening a document leads to a full-width document/editor canvas. Settings, recipient details, terms selection, revision comparison and transition confirmation open centered pop-ups; there is no side inspector. A compact toolbar keeps document identity, save state and the next action visible.

The composer includes line items, scope, milestones, reviewed terms and a legible print preview. Live totals must use the existing exact decimal calculation rules. Saved revisions, party/pricing snapshots and numbering remain authoritative. Preserve proposal-to-contract/invoice and contract-to-invoice conversion. Print/preview does not mark a document sent, accepted or signed.

Contracts show external signing status and protected evidence. Signing still requires the existing signer details and signed-copy attachment. Do not imply an email or signing provider integration exists.

Invoices use readable client/number/status/due/total/outstanding columns, contextual filters and currency-specific summaries. Selecting an invoice opens a centered billing summary with document history, receipts, allocations and credits. Edit the document on the full canvas. Receipt entry, allocation, release, reversal and credit workflows use centered review pop-ups showing the affected amount, currency and resulting balance before submission.

Keep issuance and payment actions idempotent and numbered atomically. Destructive/corrective actions belong in an action menu and retain reason/history. “Recorded receipts” must not be presented as a bank balance, settlement or accounting ledger.

Acceptance: draft/save/issue/revise/convert/sign/print workflows, partial receipts, overpayment/unapplied amounts, duplicate retries, credit and reversal chains, USD/OMR/JPY rounding, private files and Admin/Sales/Finance restrictions all pass existing domain and HTTP gates.

## Phase 5: Inbox, Reports, Settings and Accounts DIP

| Module | Required improvements |
| --- | --- |
| Inbox | Consistent conversation list; open conversations in centered dialogs with transcript, source and conversion action; preserve source IDs and duplicate-safe lead conversion |
| Reports | Consistent page header and readable charts/tables; date/period controls stay here; filter and drill-down dialogs replace side panels; distinguish attribution, pipeline estimates and recorded billing |
| Settings | Group business identity, named users/roles, sessions and templates into readable sections; centered edit dialogs; make missing issuer/setup requirements actionable; preserve explicit permission boundaries |
| Accounts | Intentional DIP screen, short explanation of future scope and link to operational Invoices; no accounting mutation endpoints or fabricated financial widgets |

## Phase 6: quality and release gates

Use fixture data in an isolated preview with external providers disabled. Never create test enquiries, users, invoices or payments in production. Capture and inspect Playwright screenshots for all modules and representative dialog states at 1440, 1280, 1024, 390 and 360 px. Include a 200% zoom check and reduced-motion behavior.

Required visual states: realistic data, empty/loading/error, long company/contact names, large amounts, unknown currency, overdue follow-ups, archived records and restricted roles. Check scroll, sticky controls, mobile keyboard clearance, focus visibility, contrast and truncated content. Every field and action must remain reachable in dialogs.

Required interaction coverage: module selection, search/filter persistence, open/edit/save/cancel, Escape/Tab/Shift+Tab, focus restoration, dirty-close guards, browser Back/refresh deep links, stale saves, failed requests, repeated clicks and financial impact confirmations. Test permissions at the API as well as in the UI.

Run the stamped production build and full `check:crm-release` suite after implementation: existing website tests, all CRM domain/HTTP checks, source/build pairing and dependency-trace guards, public crawl and SEO gates. Rehearse migration/rollback against an online backup clone if schema changes become necessary; this visual plan itself requires no new schema.

Before a future release: inspect exact diff, back up production DB/private files/public uploads, verify private file isolation, build/test an inactive Linux release, retain old static assets, record rollback, activate only the website PM2 process, then verify public pages, named access and CRM flows. Compare unrelated PM2 processes and Nginx before/after. Do not release modules piecemeal with mixed navigation or dialog systems.

## Implementation boundaries

Keep the proven services in `lib/crm/` and current `app/api/crm/` routes unless an actual UI requirement warrants a reviewed change. Presentation work belongs in `components/crm/workspace/`, `app/crm/` and shared CRM components. Reuse existing authorization, stale-version handling, exact-money helpers, audit history, protected file access and retry keys.

Migrate in the phase order above and retire old presentation paths as each module is completed. Update tests around user behavior; do not replace financial/domain coverage with screenshot-only checks. Preserve original unknown values and imported history rather than inventing data to fit a new layout.

## Local concept and evidence

The concept is `.local-seo/crm-redesign-v2/concept.html`, with fictional data only. It demonstrates the sidebar-free header, module chooser, board, centered lead dialog, invoice list, document canvas/settings pop-up and Accounts DIP. Other controls and module placeholders are illustrative; it is not a functional replacement for the production CRM.

Headless Playwright passed: module chooser, centered lead dialog, focus containment, Escape/focus restoration, invoice list, document composer/settings, Accounts DIP, mobile stage selection and responsive width checks at 1280/1024/390/360 px. No page errors. Captures were inspected directly. These checks validate the concept only; the full implementation must pass the broader gates above.

Screenshots: `concept-leads-desktop.png`, `concept-module-menu.png`, `concept-lead-detail.png`, `concept-invoices-desktop.png`, `concept-document-composer.png`, `concept-document-settings.png` and mobile variants in the same local directory. Results: `concept-visual-check.json`.
