import type { Solution } from './index';

export const propertyManagementErpSolution: Solution = {
  slug: 'property-management-erp',
  title: 'Custom property management ERP for leases, VAT billing, and contracts',
  seoTitle: 'Custom Property Management ERP | Lease & VAT Ledger',
  metaDescription:
    'Custom property management ERP with bilingual EN/AR RTL views, 3-decimal OMR rent ledgers, 5% VAT tax invoices, and PDF contracts. Get a fixed quote.',
  ogTitle: 'Custom Property Management ERP — Bilingual Leases, OMR & 5% VAT',
  group: 'industry',
  intro:
    'A custom property management ERP connects your buildings, units, tenant leases, rent ledgers, tax invoices, and owner payouts in one database. You track charges and partial payments as separate rows so unit history stays intact when tenants move. Your staff run English and Arabic contracts without per-unit software fees.',
  visual: {
    src: '/case-studies/telal/dashboard-rent-collection.webp',
    alt: 'Telal Al-Bidaya v2 property management ERP rent collection dashboard with overdue lease tracking',
    caption:
      'Telal Al-Bidaya v2 bilingual EN/AR property management ERP dashboard tracking 14-day rent statuses, portfolio occupancy, and 3-decimal OMR collections.',
    width: 1200,
    height: 750,
  },
  service: 'custom-software-development',
  study: 'telal-al-bidaya',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  primaryKeyword: 'property management ERP',
  secondaryKeywords: [
    'custom property management software',
    'lease billing and rent ledger software',
    'bilingual Arabic English property ERP',
    'Oman VAT invoice property software',
    'landlord commission settlement system',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  published: true,
  evidence: [
    {
      type: 'code',
      ref: '.local-seo/evidence/telal.md',
      note: 'Telal Al-Bidaya v2 internal ERP on Next.js 16.3, FastAPI, and SQLite WAL with 12 API router groups, EN/AR RTL UI, 3-decimal OMR math, 5% VAT TaxInvoice ledger, and Puppeteer PDF contracts.',
    },
    {
      type: 'data',
      ref: 'A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\models\\transaction.py#L21-L65',
      note: 'Verified Transaction ledger storing income, expense, owner_payout, commission_rate, 5% VAT tax_invoice_no, and soft-cancellation with mandatory cancel_reason.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/property-management-erp-ledger.svg',
      note: 'Architecture diagram of bulk building registration, 14-day lease overdue tracking, bilingual Puppeteer PDF contracts, and 3-decimal OMR / 5% VAT accounting.',
    },
  ],
  workflow: [
    {
      title: 'Register Buildings',
      text: 'Create multi-floor buildings and numbered units in bulk with permanent prefixed codes.',
    },
    {
      title: 'Sign EN/AR Leases',
      text: 'Render English and Arabic RTL rental or sale PDFs with legal amount-in-words math.',
    },
    {
      title: 'Track Rent & VAT',
      text: 'Log charges, split payments, 5% VAT tax invoices, and 14-day overdue flags.',
    },
    {
      title: 'Settle & Export',
      text: 'Pay owner commissions and export date-filtered Excel or PDF statements.',
    },
  ],
  questions: [
    'How should split rent payments, deposits, and unit repair costs post across a lease?',
    'Do your leases and tax invoices need Arabic/English RTL layouts and 3-decimal currency math?',
    'Which buildings and ledger columns should each manager or external accountant see?',
  ],
  risks: [
    [
      'Edited balances',
      'Store charges, receipts, and allocations as separate rows instead of one balance cell.',
    ],
    [
      'Lost tenant history',
      'Keep unit IDs fixed so a new lease starts cleanly without erasing prior leases.',
    ],
    [
      'Deleted invoices',
      'Void mistakes with a required cancel reason rather than deleting ledger rows.',
    ],
  ],
  example:
    'Illustrative ledger: a monthly rent charge of 500.000 OMR receives two payments of 300.000 OMR and 200.000 OMR on separate dates, bringing the lease balance to zero while keeping both receipts.',
  guides: [
    'how-much-does-custom-software-development-cost',
    'custom-software-vs-off-the-shelf-saas-tco-guide',
  ],
  sources: [
    {
      label: 'SQLite Write-Ahead Logging (WAL) Documentation',
      url: 'https://www.sqlite.org/wal.html',
      claim: 'WAL mode supports fast concurrent reads during writes for single-tenant databases.',
    },
    {
      label: 'W3C Structural Markup and Right-to-Left Text in HTML',
      url: 'https://www.w3.org/International/questions/qa-html-dir',
      claim: 'Dynamic dir="rtl" and dir="ltr" attributes keep Arabic and English forms clear.',
    },
    {
      label: 'OWASP Authorization Cheat Sheet',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Check permissions on the server for every route and file request.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Property teams outgrow spreadsheets when unit counts climb, tenants pay in split parts, and building owners ask for clean monthly statements. Western SaaS tools charge per unit and often break on local tax laws, 3-decimal currencies, and right-to-left contracts. Through our [custom software development](/services/custom-software-development) practice, we build owned property systems around how your portfolio runs.',
    },
    {
      type: 'h2',
      id: 'telal-al-bidaya-erp-architecture',
      text: 'Inside Telal Al-Bidaya v2: bilingual property management ERP in Oman',
    },
    {
      type: 'p',
      text: 'For [Telal Al-Bidaya](/case-studies/telal-al-bidaya) in Muscat, Sultanate of Oman (featured alongside peer builds in our [shipped software portfolio](/case-studies)), we rebuilt their v2 internal **property management ERP**. It runs on **Next.js 16.3**, **Python FastAPI**, SQLAlchemy 2.0, and **SQLite in Write-Ahead Logging mode** (`PRAGMA journal_mode=WAL`). Per the [SQLite WAL docs](https://www.sqlite.org/wal.html), WAL lets staff pull multi-month reports at the same moment cashiers post rent on a single VPS.',
    },
    {
      type: 'p',
      text: 'The system spans **12 API router groups** (`auth`, `dashboard`, `projects`, `owners`, `storage`, `documents`, `properties`, `customers`, `rentals`, `transactions`, `contracts`, and `reports`). Every route sits behind **HS256 HttpOnly JWT** cookies and IP login rate limits. Staff switch between **English and Arabic** in one click with full `dir="rtl"` and `dir="ltr"` parity per [W3C RTL HTML rules](https://www.w3.org/International/questions/qa-html-dir).',
    },
    {
      type: 'ul',
      items: [
        '**Bulk Register Building:** `POST /api/v1/properties/register-building` adds a whole multi-floor building at once. Staff enter district, floors, lane, and block, and the API creates every unit across `Villa`, `Apartment`, `Shop`, `Office`, and `Land` types.',
        '**Prefixed Record Codes:** Auto-retried helpers stamp sequential IDs: `PRP-YYXXXX` (property), `RNT-YYXXXX` (rental), `TRX-YYXXXX` (transaction), `INV-YYXXXX` (tax invoice), `RNT-YYYY-XXXX` (rental contract), and `SLE-YYYY-XXXX` (sale contract).',
        '**14-Day Overdue Engine:** Active leases sort into `paid` (`paid_until >= today`), `pending` (`<= 14 days` late), `overdue` (`> 14 days` late), or `terminated`. Staff send bilingual EN/AR Resend email notices in one click.',
        '**4-in-1 Portfolio Reports:** Staff run `occupancy`, `financial`, `units` availability, and `expiring` lease checks (30, 60, and 90-day views). Every table exports to **SheetJS (`.xlsx`)** or vector PDF.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/property-management-erp-ledger.svg',
      alt: 'Custom property management ERP diagram of unit registry, lease status, EN/AR PDFs, and 5% VAT OMR ledger',
      caption:
        'Shipped Telal Al-Bidaya v2 ERP flow: bulk unit registry, 14-day lease status, EN/AR Puppeteer PDF contracts, and 3-decimal OMR / 5% VAT ledger.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'property-erp-data-model',
      text: 'Property management ERP data model: units, leases, charges, and payments',
    },
    {
      type: 'p',
      text: 'A sound rent roll never stores a tenant balance as one editable cell. Our schema keeps buildings, units, owners, tenants, leases, charges, payments, and allocations in separate linked tables. When a tenant moves out, the apartment keeps its `PRP-YYXXXX` ID. Old lease access ends, and the new `RNT-YYXXXX` lease starts with zero lost history.',
    },
    {
      type: 'p',
      text: 'Keeping due charges separate from cash received makes partial rent, advance deposits, and unit repair deductions easy to explain a year later. If your team still tracks rent in shared tabs, see how we plan dry-run migrations inside our [custom software development](/services/custom-software-development) practice.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Illustrative rent ledger: two payments clearing one charge',
      text: 'Illustrative example: rent charge C-201 posts 500.000 OMR due on day 1. The tenant pays 300.000 OMR on day 3 (leaving 200.000 OMR open) and 200.000 OMR on day 12 (balance 0.000 OMR). Both receipts stay on file. Any later fee waiver posts a new credit row instead of rewriting the old receipt.',
    },
    {
      type: 'h2',
      id: 'omr-ledger-vat-owner-settlements',
      text: 'How do 3-decimal OMR ledgers, 5% VAT invoices, and payouts work?',
    },
    {
      type: 'p',
      text: 'Software built for 2-decimal dollars often rounds Omani Rial (`1.000 OMR = 1,000 baisa`), Bahraini Dinar, or Kuwaiti Dinar figures wrong over a 12-month lease. Our ledger stores and sums exact **3-decimal `OMR` amounts** across rent rolls, multi-line `misc_items` bills, and owner payouts.',
    },
    {
      type: 'p',
      text: 'Every `Transaction` row logs `income`, `expense` (including unit repair cost categories), or `owner_payout`. At month end, the system applies each landlord’s `commission_rate`, deducts agency fees, and computes the exact `net_amount`. For taxable commercial units or fees, it issues `INV-YYXXXX` **5% Oman VAT `TaxInvoice`** records showing net before tax, `vat_amount`, and net after tax.',
    },
    {
      type: 'p',
      text: 'No user can delete a posted ledger row from the screen. Voiding a wrong entry sets `status = "cancelled"`, requires a typed `cancel_reason`, and removes that row from live totals while keeping the full audit trail.',
    },
    {
      type: 'h2',
      id: 'oman-gcc-pdc-installments-and-fm',
      text: 'How do Oman/GCC PDC cheques, off-plan installments, and FM ticketing work?',
    },
    {
      type: 'p',
      text: 'GCC property portfolios run on post-dated cheques (PDCs), off-plan handover milestones, and multi-vendor maintenance requests—workflows generic Western SaaS tools ignore. We model PDC maturity queues, bounce-reissue alerts, installment schedules, and scoped tenant, owner, and FM vendor portals directly against your lease ledger so staff stop juggling spreadsheets and WhatsApp threads.',
    },
    {
      type: 'ul',
      items: [
        '**Post-Dated Cheque (PDC) maturity & bounce tracking:** Record bank name, cheque number, maturity date, deposit batch, and clear/bounced state. Bounced cheques reopen the lease balance automatically, trigger bilingual notice drafts, and preserve replacement cheque history.',
        '**Off-plan installment milestone schedules:** Tie buyer `SaleContract` balances to construction stages (booking, foundation, handover, retention) instead of flat monthly rent rows, generating dated reminders and tax invoices as milestones come due.',
        '**Tenant & owner self-service permissions:** Give tenants read-only rent schedules, receipt downloads, and ticket submission; give landlords occupancy and net payout statements for their own buildings only—never sibling owners’ ledgers.',
        '**Facilities maintenance (FM) vendor ticketing:** Route AC, plumbing, and electrical tickets with photos, SLA deadlines, vendor work orders, and cost approval rules that post directly against the unit’s expense ledger.',
      ],
    },
    {
      type: 'image',
      src: '/case-studies/telal/accounts-vat-ledger.webp',
      alt: 'Telal Al-Bidaya v2 accounts and 5% Oman VAT ledger showing 3-decimal OMR transactions',
      caption:
        'Telal Al-Bidaya v2 accounts ledger tracking 3-decimal OMR income, owner commission payouts, INV-YYXXXX 5% VAT tax invoices, and soft-cancel reasons.',
      width: 1200,
      height: 750,
    },
    {
      type: 'h2',
      id: 'bilingual-contracts-puppeteer-vault',
      text: 'Bilingual EN/AR RTL contracts, Puppeteer PDFs, and file vault safety',
    },
    {
      type: 'p',
      text: 'Retyping lease terms into Word after saving them in your database causes costly typos. Built on the same model as our [bilingual contract signing systems](/solutions/bilingual-contract-signing), the ERP pairs a 5-section rental form (`RentalContract`) with a 7-section installment sale wizard (`SaleContract`). Staff record Civil ID, CR, passport, labour card, sponsor, signatory names, and attestation details before rendering crisp **Puppeteer HTML-to-PDF** contracts.',
    },
    {
      type: 'p',
      text: 'A custom `numberToArabicWords()` helper turns numeric OMR and baisa totals straight into Arabic legal words inside every contract clause and sale milestone row. ID scans and deeds sit in a **25 MB file vault** (`/api/v1/storage`) with strict upload-root path confinement. That vault allowlists `.heic` and `.heif` uploads, sends `nosniff` headers, and blocks `.svg`, `.html`, and `.js` script files.',
    },
    {
      type: 'p',
      text: 'Role locks follow the [OWASP Authorization Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). If you add outside repair vendors or tenant logins later (see our [customer self-service portal](/solutions/customer-self-service-portal) guide), each user sees only their own unit task—never your owner ledger. Contract wording and VAT rules reflect your chosen workflow and should be checked by your local legal and tax counsel.',
    },
    {
      type: 'h2',
      id: 'custom-property-erp-vs-saas',
      text: 'Custom property management ERP vs per-unit real estate SaaS',
    },
    {
      type: 'p',
      text: 'Tools like Yardi, AppFolio, MRI, and Re-Leased fit teams whose currency, tax, and language match Western defaults. Once you manage hundreds of GCC units or mixed sale-and-rent projects, per-unit fees and English-only PDFs slow staff down every day. Check your 24-month cost curve in our [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'table',
      caption: 'Comparing per-unit property SaaS against an owned custom property management ERP.',
      columns: ['Feature', 'Per-unit property SaaS', 'Custom property management ERP'],
      rows: [
        [
          'License model',
          'Monthly fee per unit or high base tier.',
          'Zero per-unit fees; own the code across all buildings.',
        ],
        [
          'Arabic & RTL',
          'English LTR or partial screen labels.',
          'Full EN/AR RTL screens plus Arabic words in PDFs.',
        ],
        [
          'Currency & VAT',
          '2-decimal USD/EUR math; manual VAT fixes.',
          '3-decimal OMR/baisa math plus 5% VAT TaxInvoice.',
        ],
        [
          'Contract types',
          'Built mainly for standard rentals.',
          'Handles both rentals and installment unit sales.',
        ],
        [
          'Audit rules',
          'Varies; edits can hide past states.',
          'Append-only receipts plus required cancel_reason.',
        ],
        [
          'Server control',
          'Vendor cloud only.',
          'Your own VPS (SQLite WAL or clustered SQL).',
        ],
      ],
    },
    {
      type: 'table',
      caption: 'Illustrative 24-month comparison: Odoo/ERPNext vs per-unit SaaS vs owned custom property ERP (planning bands, exact fixed quote after scoping).',
      columns: ['Dimension', 'Per-unit property SaaS', 'Odoo / ERPNext customization', 'Owned custom property ERP'],
      rows: [
        ['24-month cost shape', 'Scales per unit/user every month (often $18k–$60k+ across 200–500 units).', 'Lower license start, plus ongoing module/upgrade dev ($25k–$75k illustrative).', 'One-time Phase 1 build ($25k–$65k illustrative) + flat hosting & care; zero per-unit fees.'],
        ['PDC & bounce workflows', 'Rarely native; manual spreadsheet trackers.', 'Requires third-party app or custom Python module.', 'Built straight into lease balance and receipt audit rows.'],
        ['Arabic RTL & 3-decimal OMR', 'Often partial LTR translations or 2-decimal rounding.', 'Supported with careful localization testing.', 'Native EN/AR `dir="rtl"` UI, Arabic words in PDFs, exact baisa math.'],
        ['Upgrade & lock-in risk', 'Vendor controls roadmap and annual price hikes.', 'Core version upgrades can break custom community plugins.', '100% client-owned repo, schema, and VPS/cloud deployment.'],
      ],
    },
    {
      type: 'h2',
      id: 'scoping-rollout-pricing',
      text: 'Phased rollout, finance exports, and fixed project quotes',
    },
    {
      type: 'p',
      text: 'You do not need to replace your main corporate accounting suite on day one. Most property teams launch in three clear stages under [fixed project quotes](/pricing):',
    },
    {
      type: 'ol',
      items: [
        '**Phase 1 — Unit Registry & Rent Roll:** Ship bulk building creation, owner and tenant profiles, opening balance checks, and 14-day overdue tracking.',
        '**Phase 2 — EN/AR Contracts & VAT Ledger:** Turn on Puppeteer rental and sale PDFs, 3-decimal math, 5% VAT tax invoices, and owner commission payouts.',
        '**Phase 3 — Reports & Web Portals:** Add 4-in-1 occupancy and expiry views, SheetJS `.xlsx` finance exports, and optional [web application](/services/web-application-development) views for tenants or owners.',
      ],
    },
    {
      type: 'p',
      text: 'For deeper budget planning before you scope V1, read our [custom software cost breakdown](/blog/how-much-does-custom-software-development-cost) and [24-month custom software vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
    },
    {
      type: 'cta',
      title: 'Scope your custom property management ERP',
      text: 'Send a sample rent sheet, blank lease, and unit count. We will map your Phase 1 database and send a written fixed quote.',
      ctaLabel: 'Request a property ERP quote',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'Can a custom property management ERP run in both Arabic RTL and English LTR?',
      answer:
        'Yes. Every screen, filter, email notice, and Puppeteer PDF switches cleanly between Arabic dir="rtl" and English dir="ltr", and numeric rent totals convert into Arabic legal words.',
    },
    {
      question: 'How does the ledger handle partial rent payments and voided receipts?',
      answer:
        'Charges and payments sit in separate linked rows so split payments drop the open balance cleanly. Mistaken entries use soft-cancel with a typed reason instead of deleting history.',
    },
    {
      question: 'Why use SQLite WAL on Telal Al-Bidaya v2 instead of a heavy database cluster?',
      answer:
        'For an internal staff team on one VPS, SQLite WAL gives sub-millisecond reads, simple file backups, and zero server upkeep. If you add high-traffic public portals later, the same SQLAlchemy 2.0 models move cleanly to clustered SQL.',
    },
    {
      question: 'Does the ledger support 3-decimal OMR math and 5% VAT tax invoices?',
      answer:
        'Yes. It computes exact 3-decimal OMR amounts (1,000 baisa per OMR) and issues numbered INV-YYXXXX 5% VAT tax invoices showing net before tax, VAT, and total due.',
    },
    {
      question: 'How do our accountants move monthly figures into Excel?',
      answer:
        'Every ledger, lease, owner payout, and occupancy view exports to SheetJS (.xlsx) and PDF with preset or custom date filters matched to your account codes.',
    },
    {
      question: 'How long does it take to move our buildings and leases off spreadsheets?',
      answer:
        'Most portfolios launch their unit registry, opening balance check, and active rent ledger in 6 to 10 weeks, using bulk import scripts so staff never type unit lists by hand.',
    },
  ],
};
