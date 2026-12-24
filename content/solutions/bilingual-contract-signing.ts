import type { Solution } from './index';

export const bilingualContractSigningSolution: Solution = {
  slug: 'bilingual-contract-signing',
  title: 'Bilingual Contract Signing Workflows with Versioned PDF Archives',
  seoTitle: 'Bilingual Contract Signing Software | Mobile & PDF Audit',
  ogTitle: 'Bilingual Contract Signing — Mobile Clauses & RTL PDF Audit',
  metaDescription:
    'Build bilingual contract signing workflows with 29-step EN/ES or EN/AR RTL parity, mobile initials, server math, and PDF audit logs. Scope your build.',
  group: 'workflow',
  primaryKeyword: 'bilingual contract signing',
  secondaryKeywords: [
    'bilingual contract signing workflow',
    'multilingual e-signature software',
    'English Spanish contract wizard',
    'Arabic RTL contract PDF generation',
    'contract version control and audit trail',
  ],
  searchIntent: 'commercial',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  intro:
    'Bilingual contract signing software ties lawyer-approved templates, server price math, mobile clause steps, and locked PDF files into one clear workflow. Instead of editing static two-language PDFs by hand, your team sends matched English, Spanish, or Arabic RTL deals straight from live order data.',
  visual: {
    src: '/case-studies/telal/contracts-bilingual-wizard.webp',
    alt: 'Telal Al-Bidaya v2 bilingual English and Arabic RTL contract wizard for property leases and sales',
    caption:
      'Telal Al-Bidaya v2 bilingual EN/AR RTL contract wizard pairing server-computed 3-decimal OMR totals and Arabic legal words with Puppeteer PDF output.',
    width: 1200,
    height: 750,
  },
  service: 'custom-software-development',
  study: 'glitz-and-glamour-studio',
  workflow: [
    {
      title: 'Pair templates',
      text: 'Link approved English, Spanish, or Arabic clause templates to one shared version key and price rule.',
    },
    {
      title: 'Compute totals',
      text: 'Add up packages, deposits, installments, VAT, and legal word totals on the server—never in browser scripts.',
    },
    {
      title: 'Guide review',
      text: 'Walk phone signers through clear clause blocks with tap-to-initial steps and touch or font signatures.',
    },
    {
      title: 'Archive privately',
      text: 'Save locked PDFs into private S3 or vault storage with IP, time, language, and change logs.',
    },
  ],
  questions: [
    'Who approves clause text across both languages, and which language rules in a dispute?',
    'Which edits—date, headcount, unit, or price—must void the old file and issue a new version?',
    'Where are signed PDFs and ID scans stored so they never sit in a public web folder?',
  ],
  risks: [
    [
      'Post-sign edits',
      'Create a new version number and keep the first signed PDF untouched.',
    ],
    [
      'Browser price edits',
      'Recompute totals, deposits, taxes, and payment rows on the server before making the PDF.',
    ],
    [
      'Broken RTL tables',
      'Render Arabic pages with explicit dir="rtl" HTML rules in Puppeteer so numbers stay aligned.',
    ],
  ],
  example:
    'Illustrative rule: when a bride adds two guests and moves the start hour after signing Contract v1, the app logs the change and sends Contract v2 for fresh initials while v1 stays intact.',
  guides: [
    'web-app-vs-website-which-does-your-business-need',
    'how-much-does-custom-software-development-cost',
  ],
  sources: [
    {
      label: 'U.S. Government Publishing Office — ESIGN Act (Public Law 106-229).',
      url: 'https://www.govinfo.gov/content/pkg/PLAW-106publ229/html/PLAW-106publ229.htm',
      claim: 'Electronic signatures require clear signer consent, true copy output, and safe record access for both sides.',
    },
    {
      label: 'W3C Internationalization — Structural Markup and Right-to-Left Text in HTML.',
      url: 'https://www.w3.org/International/questions/qa-html-dir',
      claim: 'Mixed-script pages need explicit dir="rtl" and dir="ltr" tags on blocks and inline codes.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Logging Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html',
      claim: 'Audit logs must save who acted, when they acted, and what state changed in tamper-safe records.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/contract-signing-wizard.webp',
      note: 'Glitz & Glamour Studio bilingual EN/ES Special Event Contract Signing Wizard (7 section groups / 29 mobile steps across 31 clauses and 23 tap-to-initial checkpoints).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/telal.md',
      note: 'Telal Al-Bidaya v2 FastAPI + SQLite WAL bilingual EN/AR RTL RentalContract and SaleContract Puppeteer PDF engine with 3-decimal OMR numberToArabicWords() and 5% Oman VAT TaxInvoice.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/bilingual-contract-signing-lifecycle.svg',
      note: 'Dual-language template parity, server pricing math, mobile checkpoint signing, and private PDF vault diagram.',
    },
  ],
  body: [
    {
      type: 'h2',
      id: 'when-static-pdfs-fail-bilingual-contracts',
      text: 'When static PDFs fail and you need a bilingual contract signing workflow',
    },
    {
      type: 'p',
      text: 'Most e-sign tools assume someone already typed a Word doc, translated every table by hand, exported a PDF, and dragged sign boxes across twelve pages. That works fine for one NDA. It breaks fast when studios, landlords, or service teams send dozens of dual-language deals each month with custom line items, deposits, taxes, and ID scans.',
    },
    {
      type: 'p',
      text: 'Through our [custom software development services](/services/custom-software-development), we connect contract math, two-language review, signing, and private PDF storage in one system. Your staff pick approved packages or units once. Your server fills both language templates from the exact same numbers.',
    },
    {
      type: 'ul',
      items: [
        '**No copy-paste drift:** Tie paired language templates to one version ID so fees, dates, and cancel rules always match.',
        '**Easy phone review:** Split long contracts into short step screens with tap-to-initial boxes instead of tiny zoomed PDFs.',
        '**True RTL and 3-decimal math:** Support English/Spanish (`LTR`) and English/Arabic (`dir="rtl"`) layouts, plus 3-decimal currencies and legal totals in words.',
        '**Private vault and clean revisions:** Save signed PDFs in private S3 or server vaults, and issue a new version when terms change.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-proof-glitz-en-es-and-telal-en-ar',
      text: 'Shipped proof: EN/ES mobile clause wizards and EN/AR RTL property contracts',
    },
    {
      type: 'p',
      text: 'We have shipped live two-language contract engines for both U.S. bridal events (English and Spanish) and Oman real estate leases and sales (English and Arabic RTL). Both builds appear in our [portfolio case studies](/case-studies).',
    },
    {
      type: 'p',
      text: 'In our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) at 935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078, bridal and quinceanera bookings run through an English/Spanish wizard (`/sign/[token]`). It serves **4 active templates** (`GGS-SVC-001`, `GGS-SVC-002`, `GGS-SVC-001ES`, and `GGS-SVC-002ES`) built as a **7-stage section review (29 granular mobile steps)** across **31 clauses** and **23 tap-to-initial checkpoints** (`SPECIAL_EVENT_INIT_IDS`).',
    },
    {
      type: 'p',
      text: 'Clients pick from 6 signature fonts (`Allura`, `Caveat`, `Cinzel`, `Dancing Script`, `Great Vibes`, `Parisienne`) or draw by touch. Deals move from `DRAFT` to `SENT`, `CLIENT_SIGNED`, and `SIGNED` while Puppeteer and `pdf-lib` archive PDFs to private MinIO S3 storage with `ContractAuditLog` history. Across Search Console, the studio site earned **266 clicks** and **11,851 impressions** over 90 days (**64 of 69** URLs indexed) as of Dec 1, 2026.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/contract-signing-wizard.webp',
      alt: 'Bilingual contract signing wizard at Glitz & Glamour Studio with EN/ES toggle and event totals',
      caption: 'Glitz & Glamour Studio Special Event Contract Wizard: EN/ES toggle, server-summed bridal packages, and guided phone review.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'In Muscat, Oman, our [Telal Al-Bidaya case study](/case-studies/telal-al-bidaya) covers the active v2 platform on Next.js `16.3.3`, Python FastAPI, and **SQLite WAL (`telal.db`)** for [property management ERP lease and sale workflows](/solutions/property-management-erp). It pairs a 5-section `RentalContractDialog` (`RNT-YYYY-XXXX`) with a 7-section `SaleContractDialog` (`SLE-YYYY-XXXX`) storing Civil ID, CR, Passport, Labour Card, Sponsor, signatory names, and attestation details. Totals run in **3-decimal Omani Rials (`OMR` / baisa)**, convert into Arabic legal text via `numberToArabicWords()`, link to **5% Oman VAT `TaxInvoice`** rows, and export clean PDFs through **Puppeteer HTML-to-PDF**.',
    },
    {
      type: 'h2',
      id: 'template-version-parity-and-server-pricing',
      text: 'Template version parity, server price math, and currency rules',
    },
    {
      type: 'p',
      text: 'An automatic browser translate button is unsafe on a real contract. Auto-translate mangles cancel rules, and browser-side totals can be edited in DevTools. Every price, call fee, payment date, deposit, and tax line must be summed on your server from the saved order.',
    },
    {
      type: 'image',
      src: '/diagrams/bilingual-contract-signing-lifecycle.svg',
      alt: 'Diagram of bilingual contract signing template parity, server math, mobile initials, and PDF vault',
      caption: 'Contract flow: paired EN/ES and EN/AR RTL templates, server OMR/USD math, mobile initial steps, and private PDF archival.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Four server controls that keep two-language contracts accurate.',
      columns: ['Stage', 'Manual PDF risk', 'Controlled server rule'],
      rows: [
        [
          'Template setup.',
          'Spanish or Arabic text lags behind an English fee edit.',
          'Tie both languages to one `templateVersion` and block send until both match.',
        ],
        [
          'Price & tax math.',
          'Float math breaks 2-decimal USD or 3-decimal OMR.',
          'Count minor units (cents or baisa) on the server, including 5% VAT and installments.',
        ],
        [
          'Phone review.',
          'Signer skips past deposit and cancel clauses.',
          'Require tap-to-initial checks on key clauses before enabling the final sign box.',
        ],
        [
          'After signing.',
          'Staff edit the date in place and overwrite the old PDF.',
          'Keep the signed PDF locked; void or supersede it and send a fresh version.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'mobile-clause-review-and-rtl-pdf-layout',
      text: 'Designing phone clause review, tap-to-initial steps, and RTL PDFs',
    },
    {
      type: 'p',
      text: 'Most clients open signing links from SMS or WhatsApp on a phone. Instead of squeezing a wide page onto a small screen, we build a clear step flow—see our [web app vs website guide](/blog/web-app-vs-website-which-does-your-business-need) for why state control matters here. Signers check the price table first, read short clause groups, flag typos back to staff, and tap each required initial.',
    },
    {
      type: 'p',
      text: 'In English and Arabic deals, PDF tools often flip mixed numbers, contract codes (`RNT-2026-0042`), and dates unless text direction is explicit. Using [W3C HTML right-to-left markup rules](https://www.w3.org/International/questions/qa-html-dir), we set `dir="rtl"` on Arabic blocks and wrap LTR codes in clean spans. Local fonts and headless Chromium (Puppeteer) keep every printed page sharp.',
    },
    {
      type: 'h2',
      id: 'rtl-shaping-hijri-pades-gcc-eid',
      text: 'How do you verify Arabic PDF shaping, dual dates, PAdES seals, and GCC e-IDs?',
    },
    {
      type: 'p',
      text: 'Production bilingual contracts must pass four technical checks beyond screen translation: connected Arabic glyph shaping with diacritics inside exported PDFs, an explicit legal language-precedence clause, Gregorian/Hijri dual dates where required, and cryptographic SHA-256 or PAdES sealing verified independently of your web app. GCC organizations can also layer national e-ID sign-in on top.',
    },
    {
      type: 'ul',
      items: [
        '**Arabic RTL text-shaping & diacritics check:** Embed full Arabic OpenType fonts locally inside Chromium/Puppeteer and inspect test PDFs for disconnected letters, reversed punctuation, clipped *tashkeel* diacritics, and copy-paste Unicode order.',
        '**Legal language-precedence clause:** Record explicitly which language version governs in case of ambiguity (for example, Arabic prevailing for local filings in Oman while English mirrors commercial schedules) and lock both versions to the same hash.',
        '**Gregorian / Hijri dual date tracking:** Store UTC timestamps canonically and display formatted Gregorian + Hijri dates side by side on signature blocks and notice deadlines (noting official sighting differences where relevant).',
        '**PAdES / SHA-256 sealing integrity:** Compute a SHA-256 digest of the final rendered PDF bytes upon countersignature and store it in your immutable audit log—or apply LTV-ready PAdES digital signatures via an accredited trust service provider.',
      ],
    },
    {
      type: 'table',
      caption: 'GCC national e-ID integration options for custom bilingual contract workflows (verify current licensing and entity eligibility with each authority).',
      columns: ['Country / Scheme', 'Typical integration pattern', 'Best fit', 'Key dependency'],
      rows: [
        ['Saudi Arabia — **Nafath**', 'OIDC / SSO identity verification linking verified national ID before signing.', 'High-value leases, HR, and regulated agreements in KSA.', 'Approved Saudi legal entity + integrator onboarding.'],
        ['UAE — **UAE Pass**', 'OAuth 2.0 authentication plus qualified remote signing API where authorized.', 'Real estate, finance, and government-facing UAE flows.', 'Registered UAE entity + UAE Pass approval.'],
        ['Oman — **PKI / Civil ID (TAM)**', 'Smart-card / mobile PKI verification alongside Civil ID record fields.', 'Oman tenancy, corporate, and attestation-bound deals.', 'Authorized Oman entity + certified PKI provider.'],
        ['International / SMB — **Email + OTP + SHA-256**', 'Timed token link, mobile OTP, consent log, and locked PDF hash archive.', 'Event studios, agencies, and cross-border B2B contracts.', 'Local counsel confirms e-transaction rules apply.'],
      ],
    },
    {
      type: 'h2',
      id: 'revisions-private-archival-and-legal-boundaries',
      text: 'Post-sign changes, private S3 storage, and legal boundaries',
    },
    {
      type: 'p',
      text: 'Signed contracts, Civil IDs, and health forms hold private data. They never belong in `/public/uploads` or open links. We store final PDFs in private MinIO S3 buckets or locked server vaults that block script uploads, then serve short-lived download links to staff or [customer self-service portals](/solutions/customer-self-service-portal).',
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Clear boundary: software workflow vs legal counsel.',
      text: 'Projekts Vision builds the signing app, version locks, file retention aligned with [ESIGN record rules](https://www.govinfo.gov/content/pkg/PLAW-106publ229/html/PLAW-106publ229.htm), and tamper-safe event history per [OWASP logging rules](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html). We are not a law firm: your own lawyer must approve clause wording, translation match, and local signature laws.',
    },
    {
      type: 'h2',
      id: 'implementation-phases-and-fixed-scope-delivery',
      text: 'Rollout steps, system links, and fixed-quote delivery',
    },
    {
      type: 'p',
      text: 'Your contract module can run on its own or link right into a [custom booking platform](/solutions/custom-booking-platform) and [AI workflow automation](/services/ai-automation). Check our [custom software cost guide](/blog/how-much-does-custom-software-development-cost) and see [how fixed project quotes work](/pricing).',
    },
    {
      type: 'ol',
      items: [
        '**Clause & math map (Week 1–2):** List lawyer-approved clauses, initial boxes, price inputs, tax rules, and void rules.',
        '**Server math & token locks (Week 3–4):** Build minor-unit math, timed sign links, role access, and `ContractAuditLog` tables.',
        '**Phone wizard & PDF engine (Week 5–7):** Launch mobile clause steps, sign and countersign screens, and Puppeteer S3 storage.',
        '**Revision QA & launch (Week 8):** Test language parity, post-sign package edits, void flows, and email or WhatsApp links.',
      ],
    },
    {
      type: 'cta',
      title: 'Replace manual two-language PDFs with a clean signing flow.',
      text: 'Send us a sample of your service or lease contract (with client names removed) plus your language and payment rules. We will reply with a fixed project plan.',
      ctaLabel: 'Scope your contract signing workflow',
      href: '/contact?service=custom-software-development',
    },
  ],
  faqs: [
    {
      question: 'Does the language toggle use live AI translation on the contract?',
      answer:
        'No. Live machine translation is too risky for legal clauses. Your lawyer approves both templates (such as English/Spanish or English/Arabic) up front under one version ID, and the server fills both with the exact same dates, items, and totals.',
    },
    {
      question: 'What happens if a client changes their package, unit, or event date after signing?',
      answer:
        'The first signed PDF and its audit log stay locked and unchanged. Any edit to dates, units, or prices creates a new contract version (or voids the old one with a saved reason) and sends a fresh link for new initials.',
    },
    {
      question: 'Can you support Arabic right-to-left (RTL) PDFs and 3-decimal currencies like OMR?',
      answer:
        'Yes. Just as we built for Telal Al-Bidaya’s v2 platform in Oman, we use `dir="rtl"` HTML templates in Puppeteer, run 3-decimal Omani Rial (`OMR` / baisa) math in integer minor units, and convert sums into Arabic legal words.',
    },
    {
      question: 'Can signers be required to initial key clauses before the final signature?',
      answer:
        'Yes. In Glitz & Glamour Studio’s event wizard, signers move through 7 section groups (29 mobile steps) and tap 23 required initial boxes on deposits, cancel windows, travel fees, and health notes before the final sign button becomes active.',
    },
    {
      question: 'Are custom e-signed contracts valid without paying per envelope for DocuSign?',
      answer:
        'Under laws like the U.S. ESIGN Act and UETA—or local e-transaction acts—custom e-sign flows are widely used when paired with clear consent, signer verification, locked PDF copies, and audit logs. Always ask local counsel if your specific deal type needs a notary or state ID check.',
    },
    {
      question: 'Where are signed PDFs kept, and how do clients get their copy?',
      answer:
        'Signed PDFs sit in private S3 buckets (like MinIO or AWS S3) or locked server vaults—never in public folders. Clients get an emailed PDF copy or a short-lived signed download link once countersigned.',
    },
  ],
  published: true,
};
