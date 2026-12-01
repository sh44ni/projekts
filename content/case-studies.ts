import type { CaseStudy } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export type CaseStudyWithMeta = CaseStudy & {
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  editorId?: string;
};

export const CASE_STUDIES: CaseStudyWithMeta[] = [
  {
    slug: 'glitz-and-glamour-studio',
    kind: 'full',
    title: 'Glitz & Glamour Studio: custom salon booking platform with Apple & Google Wallet loyalty',
    seoTitle: 'Glitz & Glamour: Booking, Wallet Loyalty and SEO',
    metaDescription:
      'Glitz & Glamour Studio replaced loyalty SaaS with a custom Next.js 16 salon app, Apple & Google Wallet passes, and 11,851 organic impressions in 90 days.',
    headline:
      'Replaced monthly loyalty SaaS and static PDFs with one owned Next.js 16 platform—automated Apple & Google Wallet stamps, a 7-stage (29-step) bilingual contract wizard, Kitty 2.0 vision booking concierge, and verified local search growth.',
    cardHeadline:
      'Owned booking platform, automated Wallet loyalty & local search — replacing paid SaaS.',
    cardSummary:
      'Custom Next.js 16 storefront in San Marcos, CA with automatic Apple & Google Wallet stamps, Kitty 2.0 vision AI concierge, and a 7-stage (29-step) EN/ES contract wizard.',
    industry: 'Beauty & Salon Studio',
    location: 'San Marcos, CA',
    // CONFIRM: Add exact engagement start date, delivery duration, team credits, and approved client quote from Glitz & Glamour Studio leadership once confirmed.
    client: 'Glitz & Glamour Studio',
    clientLogoFile: 'glitzandglamour.svg',
    domain: 'glitzandglamours.com',
    services: [
      'custom-software-development',
      'web-application-development',
      'mobile-app-development',
      'mvp-development',
      'ai-automation',
      'product-design',
      'search-engine-optimization',
    ],
    tags: [
      'Custom Software',
      'Apple & Google Wallet',
      'AI Vision Concierge',
      'Technical SEO',
      'Bilingual Contracts',
      'Expo Mobile',
    ],
    problem:
      'Glitz & Glamour Studio was paying a recurring third-party loyalty app fee that still forced front-desk staff to scan QR barcodes by hand at checkout. Organic search lagged behind nearby salons—only 7 of 45 sitemap URLs were indexed on Google in May 2026—while bilingual bridal agreements ran through static offline PDFs with no automated deposit splits.',
    approach:
      'We unified booking, loyalty, contracts, and local SEO inside one owned [web application platform](/services/web-application-development) powered by Next.js 16, PostgreSQL, MinIO file storage, and a companion [mobile app](/services/mobile-app-development) built with Expo React Native. Appointments automatically stamp customer Apple & Google Wallet cards when marked completed, [AI workflow automation](/services/ai-automation) inspects nail/hair inspiration photos to suggest live openings, and [custom software](/services/custom-software-development) powers interactive EN/ES event agreements.',
    result:
      'In Google Search Console (as of Dec 1, 2026), Glitz reached 266 clicks and 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026, +77.7% impressions vs prior 90 days; 612 clicks and 21,755 impressions Mar 20 – Nov 29), up from the May 7 baseline of 53 clicks and 1,730 impressions. Today 64 of 69 submitted sitemap URLs are indexed (up from 7 of 45), 80/80 HTML pages pass single-H1 checks, and third-party loyalty fees are gone.',
    beforeDayCopy: {
      title: 'Before Projekts: a day at the front desk',
      paragraphs: [
        'At the San Marcos studio (935 W San Marcos Blvd, Suite 101), checking in scheduled appointments competed constantly with scattered admin chores. Returning clients asked why their loyalty points had not updated because a busy cashier forgot to scan a separate QR app before taking payment. Whenever a bride or quinceanera client requested pricing in Spanish, staff emailed flat PDF forms, explained 50% deposit rules over text messages, and waited days for scanned signatures.',
        'At the same time, potential local customers searching for nail art, balayage, or event styling across North County San Diego rarely saw dedicated service or city pages—most of the website URLs were missing from Google’s index altogether. By moving scheduling, agreements, Wallet cards, and [technical SEO architecture](/services/search-engine-optimization) onto one system the studio owns directly, front-desk work now happens in one place.',
      ],
    },
    saasComparison: {
      title: 'Why we built an owned platform instead of stacking more SaaS tools',
      columns: ['Area', 'Fragmented third-party SaaS stack', 'Owned Glitz Next.js & Wallet platform'],
      // CONFIRM: Add exact prior monthly third-party loyalty SaaS vendor fee once confirmed by owner.
      rows: [
        [
          'Loyalty & checkout',
          'Monthly SaaS subscription plus manual QR scanning at register',
          'Direct Apple PassKit & Google Wallet cards auto-stamped when appointments complete',
        ],
        [
          'Bilingual contracts',
          'Static English PDFs chased by email and messaging threads',
          '7-stage (29-step) EN/ES [product-designed](/services/product-design) wizard calculating 50% retainers & archiving PDFs',
        ],
        [
          'After-hours booking',
          'Missed DMs or generic contact forms without slot lookup',
          'Kitty 2.0 vision AI inspects up to 4 inspo photos and checks live openings with staff takeover',
        ],
        [
          'Local search visibility',
          '7/45 sitemap URLs indexed; missing/duplicate H1 headings',
          '64 of 69 submitted sitemap URLs indexed (Dec 1, 2026), 80/80 clean H1s, 7 city hubs & 5 event pages',
        ],
      ],
    },
    // CONFIRM: Add verified operational counts (total Wallet passes issued, completed auto-stamps, signed contracts, Spanish share, AI-booked appointments) once database audit export is approved.
    metrics: [
      {
        value: 64,
        suffix: '/69',
        shortLabel: 'Indexed Sitemap URLs',
        delta: 'up from 7/45 (May 7)',
        label: 'Submitted sitemap URLs indexed as of Dec 1, 2026 (up from 7 of 45 on May 7, 2026)',
      },
      {
        value: 266,
        shortLabel: 'Clicks (90d GSC)',
        delta: '+6.8% vs prior 90d',
        label: 'Organic clicks over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026)',
      },
      {
        value: 11851,
        shortLabel: 'Impressions (90d)',
        delta: '+77.7% vs prior 90d',
        label: 'Search impressions over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026)',
      },
      {
        value: 80,
        suffix: '/80',
        shortLabel: 'Single-H1 Audit',
        delta: '100% clean',
        label: 'Indexable HTML pages passing single-H1 crawl (Nov 12, 2026 Screaming Frog)',
      },
    ],
    stack: [
      'Next.js 16',
      'PostgreSQL',
      'Prisma',
      'Apple PassKit & APNs',
      'Google Wallet REST (RS256)',
      'Expo React Native',
      'MinIO S3 Storage',
      'Technical SEO & JSON-LD',
    ],
    heroVisual: {
      src: '/case-studies/glitz/storefront-hero.webp',
      alt: 'Glitz & Glamour Studio Dark Glam 2.0 Next.js storefront in San Marcos, CA',
      width: 1440,
      height: 900,
      captionTitle: 'glitzandglamours.com',
      status: 'Production',
      nodes: [
        { code: 'SEO', title: 'Technical & Local SEO', meta: '64/69 indexed URLs · 80/80 clean H1' },
        { code: 'WAL', title: 'Apple & Google Wallet', meta: 'Auto stampAwarded on COMPLETE' },
        { code: 'AI', title: 'Kitty 2.0 Vision & CRM', meta: '4-photo inspo · 10 tools · isTakenOver' },
        { code: 'SIG', title: '7-Stage (29-Step) Wizard', meta: 'EN/ES · 31 clauses · 23 initials' },
      ],
    },
    showcaseScreens: [
      {
        id: 'storefront',
        label: 'Storefront',
        route: 'glitzandglamours.com',
        src: '/case-studies/glitz/storefront-hero.webp',
        alt: 'Glitz & Glamour Studio Dark Glam 2.0 Next.js storefront in San Marcos, CA',
        caption: 'Bilingual English/Spanish salon storefront anchoring 7 North County San Diego service-area city hubs and the /service-areas hub.',
        width: 1440,
        height: 900,
      },
      {
        id: 'wallet-pass',
        label: 'Wallet Pass',
        route: 'glitzandglamours.com/card',
        src: '/case-studies/glitz/loyalty-wallet-pass.webp',
        alt: 'Glitz & Glamour 10-stamp digital loyalty pass synchronized with Apple & Google Wallet',
        caption: '10-stamp native lock-screen pass synchronized across Apple Wallet, Google Wallet, web, and Expo mobile.',
        width: 1440,
        height: 900,
      },
      {
        id: 'vision-ai',
        label: 'Vision AI',
        route: 'Kitty 2.0 · /api/chat',
        src: '/case-studies/glitz/ai-kitty-concierge.webp',
        alt: 'Kitty 2.0 multimodal AI Vision Booking Concierge drawer with live slot booking',
        caption: 'In-drawer AI concierge analyzing up to 4 client inspiration photos against live calendar availability.',
        width: 1440,
        height: 900,
      },
      {
        id: 'contracts',
        label: 'Contracts',
        route: 'EN/ES Wizard · /sign/[token]',
        src: '/case-studies/glitz/contract-signing-wizard.webp',
        alt: '7-Stage (29-Step) Bilingual Contract Signing Wizard (EN / ES) computing 50% retainer across 31 clauses',
        caption: 'Guided 7-stage (29-step) bilingual contract flow across 31 clauses and 23 tap-to-initial checkpoints, splitting deposits and archiving PDFs.',
        width: 1440,
        height: 900,
      },
    ],
    pillars: [
      {
        id: 'wallet-loyalty',
        kicker: 'Pillar 01 · Owned Digital Loyalty',
        title: 'Apple Wallet & Google Wallet with Automated Completion Stamps',
        summary:
          'Replaced recurring third-party loyalty software and register barcode scans with direct Apple & Google Wallet cards tied to completed appointments.',
        highlights: [
          'First-party Apple PassKit (`/api/apple-wallet/v1/*`) issues signed `.pkpass` cards with silent HTTP/2 APNs lock-screen refreshes.',
          'Google Wallet REST integration signs RS256 tokens (`jose`) so Android cards update without customers reinstalling anything.',
          'Idempotent completion trigger (`stampAwarded`) increments stamps once per finished visit across web `/card`, Expo mobile, and native Wallets.',
          'Includes exact-day birthday spin rewards and `GLAM-XXXXXX` referral codes inside the owned PostgreSQL ledger.',
        ],
      },
      {
        id: 'seo-visibility',
        kicker: 'Pillar 02 · Matched-Window Search Growth',
        title: 'Full Google Search Visibility & Local Landing Architecture',
        summary:
          'Resolved crawling and heading hierarchy gaps discovered in May 2026 while launching localized North County San Diego landing hubs.',
        highlights: [
          'Sitemap indexation rose from 7 of 45 URLs (May 7) to 64 of 69 submitted sitemap URLs indexed (as of Dec 1, 2026) — detailed in our [programmatic local SEO checklist](/blog/programmatic-local-seo-nextjs-technical-checklist).',
          'Search Console reached 266 clicks and 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026) — +77.7% impressions vs prior 90d, and 612 clicks / 21,755 impressions since Mar 20.',
          'Eliminated 2 missing H1 and 8 duplicate-H1 template defects so 80/80 HTML routes pass Screaming Frog single-H1 checks.',
          'Consolidated local routes to `/service-areas`, 7 `/service-areas/[city]` pages and 5 `/special-events/[slug]` pages, 5 category hubs, 28 service pages, and `llms.txt`.',
        ],
        guardrailNote:
          'Performance transparency: an Aug 17 PageSpeed Insights crawl recorded 7.0s mobile LCP before SSR refactor; runtime metadata is now emitted server-side while image weight tuning continues.',
      },
      {
        id: 'contract-wizard',
        kicker: 'Pillar 03 · Bilingual Legal Operations',
        title: '7-Stage (29-Step) Bilingual Contract Signing Wizard (EN / ES)',
        summary:
          'Moved bridal and quinceanera group agreements from static offline attachments into a mobile signing experience in English and Spanish.',
        highlights: [
          'Four active templates (`GGS-SVC-001`, `002`, `001ES`, `002ES`) render exact event package rules from one clean wizard.',
          'Server-verified totals calculate the 50% booking retainer, balance remaining, and due dates prior to client signature.',
          'Clients complete a 7-stage (29-step) mobile review across 31 clauses and 23 tap-to-initial checkpoints before canvas or 6-font signing.',
          'Finalized agreements render archival PDFs into private MinIO S3 storage with audit logs and void/archive recovery.',
        ],
      },
      {
        id: 'crm-mobile',
        kicker: 'Pillar 04 · AI Concierge, Quote Funnel & Expo App',
        title: 'Kitty 2.0 Vision AI, Quote Micro-Quiz, Staff Takeover & Expo Mobile',
        summary:
          'Connected after-hours AI booking assistance, bridal event quoting, front-desk human takeover, and an Expo mobile app to one PostgreSQL backend.',
        highlights: [
          'Kitty 2.0 examines up to 4 uploaded style photos, invokes 10 live calendar/booking tools, and complements our 3-step Quote Micro-Quiz & Marine Corps Ball lead funnels.',
          'Front-desk staff monitor live queues, first-party cookieless PageView UTM metrics, and flip instant manual takeover (`isTakenOver` / `takenOverBy`) cleanly — see our [human-in-the-loop AI guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
          'Expo React Native (0.81.5) member app (`com.glitzandglamours.member`) consumes the same REST endpoints — explored in our [React Native vs Flutter analysis](/blog/flutter-vs-react-native-which-should-you-choose).',
        ],
        guardrailNote:
          'Scope honesty: native mobile Google Sign-In stays hidden until OAuth parity warrants it; unused review-token and bulk email utilities remain deferred outside claimed live automation.',
      },
    ],
    gallery: [
      {
        id: 'services-catalog',
        src: '/case-studies/glitz/services-catalog.webp',
        alt: 'Glitz & Glamour Studio full service catalog browser and pricing cards',
        caption: 'Centralized service catalog powering public SEO category hubs, web booking, and Expo mobile menus together.',
        width: 1440,
        height: 900,
      },
      {
        id: 'special-events-quiz',
        src: '/case-studies/glitz/special-events-quiz.webp',
        alt: '3-step interactive special-event custom pricing proposal micro-quiz modal',
        caption: '3-step Special Event Custom Proposal quiz qualifying bridal, formal gala, and group bookings before human quote prep.',
        width: 1440,
        height: 900,
      },
      {
        id: 'seo-service-areas',
        src: '/case-studies/glitz/seo-service-areas.webp',
        alt: 'North County San Diego local SEO service-areas hub for Glitz & Glamour Studio',
        caption: 'Programmatic North County San Diego local landing hub (`/service-areas` and `/service-areas/escondido-ca`) with breadcrumb schema.',
        width: 1440,
        height: 900,
      },
      {
        id: 'booking-pipeline',
        src: '/case-studies/glitz/booking-pipeline.webp',
        alt: 'Glitz & Glamour Studio admin console dashboard showing needs-attention queue and studio schedule',
        caption: 'Front-desk needs-attention queue coordinating multi-status appointment completion and automatic stamp triggers.',
        width: 1440,
        height: 900,
      },
      {
        id: 'admin-analytics',
        src: '/case-studies/glitz/admin-analytics.webp',
        alt: 'First-party Web Presence and Traffic Pulse telemetry dashboard in admin panel',
        caption: 'Cookieless first-party PageView analytics dashboard tracking unique visitors, dwell time, and UTM campaigns.',
        width: 1440,
        height: 900,
      },
      {
        id: 'admin-ai-chats',
        src: '/case-studies/glitz/admin-ai-chats.webp',
        alt: 'Admin AI chat monitor displaying booked thread and human staff takeover controls',
        caption: 'Live `/admin/chats` queue enabling salon staff to inspect AI replies or take over any thread in one click.',
        width: 1440,
        height: 900,
      },
    ],
    nextStepsBacklog: [
      'Compress large hero media assets and tune font/script timing to pull mobile LCP sharply down from the Aug 17 7.0s baseline.',
      'Re-enable native Google Sign-In on the Expo member client once staff decide users need social login alongside email/token access.',
      'Wire dormant review-request token generation and announcement broadcasts only if staff operational cadence calls for them.',
    ],
    idealFor: [
      'Multi-chair hair, nail, and beauty studios replacing third-party booking/loyalty commissions',
      'Bridal, special-event, and med-spa teams needing bilingual service agreements & deposits',
      'Local multi-city service businesses competing for commercial organic search discovery',
      'Operations teams wanting AI concierge speed paired with instant front-desk takeover',
    ],
    faqs: [
      {
        question: 'Did customers have to download a separate app just to use Glitz loyalty stamps?',
        answer:
          'No. Cards live natively inside Apple Wallet and Google Wallet and update automatically via PassKit APNs and RS256 tokens when an appointment is marked completed—while returning members can also view stamps on `/card` or in the optional Expo mobile app.',
      },
      {
        question: 'How do the Search Console click and impression lifts compare fairly across time periods?',
        answer:
          'Over equal 90-day windows (as of Dec 1, 2026), Glitz recorded 266 clicks and 11,851 impressions (Sep 1 – Nov 29, 2026) vs 249 clicks and 6,670 impressions in the prior 90 days (+77.7% impressions, +6.8% clicks), up from 1.15 clicks and 37.6 impressions/day in the May baseline.',
      },
      {
        question: 'What happens if Kitty 2.0 gets confused during a customer booking conversation?',
        answer:
          'Staff coordinators watch live threads in `/admin/chats` and toggle manual takeover (`isTakenOver`) anytime—immediately muting automated replies while keeping full context in the same drawer.',
      },
      {
        question: 'Why replace PDFs with a 7-stage (29-step) bilingual contract wizard?',
        answer:
          'Static PDFs break on phones and hide bilingual pricing splits. Our 7-stage (29-step) EN/ES wizard walks brides through 31 clauses, records 23 tap-to-initial checkpoints, computes exact 50% retainers, and archives signed PDFs in MinIO S3.',
      },
      {
        question: 'How much does a custom booking, loyalty, or SEO platform cost to build?',
        answer:
          'Custom builds are scoped around clear milestones under a written fixed project quote agreed before work starts—with optional ongoing SEO or platform care handled on a predictable [monthly contract](/pricing). See our [software cost breakdown guide](/blog/how-much-does-custom-software-development-cost).',
      },
    ],
    verificationNotes: [
      'Search and indexation figures reflect Google Search Console exports as of Dec 1, 2026 (Sep 1 – Nov 29 90d window and URL Inspection audit) plus the May 7 baseline and Nov 12 Screaming Frog crawl.',
      'Wallet push, booking completion idempotency (stampAwarded), and 7-stage (29-step) contract routes reflect verified repository source code in glitzandglamourmvp.',
      'Unused/deferred helpers (standalone bulk email broadcast and native mobile Google OAuth UI) are explicitly excluded from claimed live automation.',
    ],
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-01',
    editorId: 'zeeshan-khan',
    featured: true,
    sample: false,
    published: true,
  },
  // CONFIRM: Obtain client release approval, dates, verified metrics, and screenshots before setting published: true on any snapshot below.
  {
    slug: 'rise-up-construction',
    kind: 'snapshot',
    title: 'Rise Up Roofing & Construction: 5-macro / 15-Kanban CRM, Proposal Studio & local SEO',
    seoTitle: 'Rise Up Construction Case Study | Projekts Vision',
    metaDescription:
      '5-macro / 15-Kanban stage FastAPI & React roofing CRM, AI Proposal Studio PDFs, and 81-URL local SEO engineered for Rise Up Roofing & Construction.',
    headline:
      '5-macro / 15-Kanban pipeline + Proposal Studio, digital contracts & 81-URL California local SEO.',
    industry: 'Construction & Roofing',
    location: 'California, USA',
    client: 'Rise Up Roofing & Construction',
    clientLogoFile: 'logo.svg',
    domain: 'riseuprac.com',
    services: ['custom-software-development', 'ai-automation', 'search-engine-optimization'],
    tags: ['15-Stage Kanban CRM', 'Proposal Studio', 'Technical SEO'],
    problem:
      'Roofing inspections, multi-option proposals, and crew dispatch across California needed SLA-tracked pipeline gates paired with regional search discovery.',
    approach:
      'Built a 5-macro / 15-Kanban stage FastAPI + React CRM with 24h–168h SLA timers, OpenAI + Playwright Proposal Studio Letter PDFs, 7-page digital contracts, and an 81-URL Next.js 16 site on riseuprac.com.',
    result:
      'Live in California: Search Console recorded 68 clicks and 24,081 impressions across Sep 5 – Oct 8, 2026 (as of Oct 11, 2026). Internal CRM counts and client quote remain pending owner sign-off.',
    metrics: [],
    stack: ['Next.js 16.3', 'React 19 CRM', 'Python FastAPI', 'PostgreSQL 16 & Redis 7', 'Proposal Studio PDF', 'Technical SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'telal-al-bidaya',
    kind: 'snapshot',
    title: 'Telal Al-Bidaya: bilingual EN/AR property ERP, 5% VAT billing & PDF contracts in Oman',
    seoTitle: 'Telal Al-Bidaya Property ERP Snapshot | Projekts Vision',
    metaDescription:
      'Internal bilingual EN/AR RTL property ERP on FastAPI and SQLite WAL with 3-decimal OMR ledgers, 5% VAT tax invoices, and Puppeteer PDF contracts in Oman.',
    headline: 'Bilingual EN/AR RTL property ERP, 3-decimal OMR rent ledger, 5% VAT invoices & PDF contracts.',
    industry: 'Property Management ERP',
    location: 'Sultanate of Oman',
    client: 'Telal Al-Bidaya',
    clientLogoFile: 'telalalbidaya.svg',
    services: ['custom-software-development'],
    tags: ['EN/AR RTL ERP', 'SQLite WAL & FastAPI', '5% VAT TaxInvoice'],
    problem:
      'Multi-building apartment registries, OMR rent schedules, bilingual rental/sale contracts, and owner commission settlements outgrew spreadsheet trackers.',
    approach:
      'Rebuilt the v2 internal property ERP on Next.js 16, Python FastAPI, and SQLite WAL with EN/AR RTL views, bulk building registration, 14-day overdue state tracking, Puppeteer PDF contracts, and 5% Oman VAT tax invoices.',
    result:
      'Live as an internal staff ERP in Muscat, Sultanate of Oman. Public release permission, operational counts, and anonymized screenshots remain pending owner approval.',
    metrics: [],
    stack: ['Next.js 16.3', 'Python FastAPI', 'SQLite WAL', 'EN/AR RTL', '5% VAT TaxInvoice', 'Puppeteer PDF'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'al-ghawali-manpower',
    kind: 'snapshot',
    title: 'Al Ghawali Manpower: recruitment portal & bilingual SEO in Muscat',
    seoTitle: 'Al Ghawali Manpower Portal Snapshot | Projekts Vision',
    metaDescription:
      'Recruitment portal, candidate placement CRM, and bilingual search acquisition engineered for Al Ghawali Manpower Services in Muscat, Oman.',
    headline: 'Recruitment portal, candidate placement CRM & bilingual search acquisition in Muscat.',
    industry: 'Housemaid & Staffing Agency',
    location: 'Muscat, Oman',
    client: 'Al Ghawali Manpower Services',
    domain: 'alghawalimanpower.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['Placement CRM', 'Candidate Portal', 'Technical SEO'],
    problem:
      'Managing candidate onboarding documents, employer requests, and multilingual search visibility in Muscat required a unified web application.',
    approach:
      'Engineered an operational recruitment web portal and placement CRM alongside bilingual technical SEO structure on alghawalimanpower.com.',
    result:
      'Live in production in Muscat, Oman. Logo asset, supported languages detail, and portal screenshots remain pending owner sign-off.',
    metrics: [],
    stack: ['Web Portal', 'Placement CRM', 'Bilingual SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'himalaya-security',
    kind: 'snapshot',
    title: 'Himalaya Security Services: guard dispatch CRM & national SEO',
    seoTitle: 'Himalaya Security Case Snapshot | Projekts Vision',
    metaDescription:
      'Corporate security platform, guard deployment & inquiry CRM, and multi-city search optimization for Himalaya Security Services in Pakistan.',
    headline: 'Corporate security platform, guard dispatch inquiry CRM & multi-city search engine optimization.',
    industry: 'Enterprise Security Services',
    location: 'Pakistan',
    client: 'Himalaya Security Services',
    clientLogoFile: 'himalaya-security.svg',
    domain: 'himalayasecurity.com',
    services: ['custom-software-development', 'search-engine-optimization'],
    tags: ['Lead & Dispatch CRM', 'Technical SEO', 'City Landing Hubs'],
    problem:
      'Enterprise guard service inquiries across multiple cities needed structured dispatch intake alongside multi-city commercial organic visibility.',
    approach:
      'Built an operational inquiry and guard-dispatch CRM paired with clean technical SEO and city-level commercial landing pages on himalayasecurity.com.',
    result:
      'Live in production across Pakistan. Verified Search Console before/after exports and client quote remain pending owner sign-off.',
    metrics: [],
    stack: ['Custom CRM', 'City Landing Architecture', 'Technical SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'think-on-trip',
    kind: 'snapshot',
    title: 'Think On Trip: travel booking & multi-entry visa assistance portal',
    seoTitle: 'Think On Trip Visa Portal Snapshot | Projekts Vision',
    metaDescription:
      'Travel booking and multi-entry visa assistance web portal with structured document workflow CRM and full technical SEO in Oman.',
    headline: 'Travel booking & multi-entry visa assistance platform with document workflow CRM and full SEO.',
    industry: 'Travel & Visa Agency',
    location: 'Sultanate of Oman',
    client: 'Think On Trip',
    domain: 'thinkontrip.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['Visa Pipeline CRM', 'Travel Portal', 'Technical SEO'],
    problem:
      'Multi-entry visa paperwork, traveler follow-ups, and package discovery depended on manual messaging rather than a trackable portal.',
    approach:
      'Engineered a document-workflow travel & visa portal backed by structured CRM state and technical search architecture on thinkontrip.com.',
    result:
      'Live in production in Oman. Exact automation scope details, brand logo, and portal screenshots remain pending owner confirmation.',
    metrics: [],
    stack: ['Web Application', 'Document Workflow CRM', 'Technical SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'opulique-oman',
    kind: 'snapshot',
    title: 'Opulique Oman: high-speed e-commerce storefront & order CRM',
    seoTitle: 'Opulique Oman E-Commerce Snapshot | Projekts Vision',
    metaDescription:
      'High-speed e-commerce platform integrated with order fulfillment CRM and structured product catalog SEO for Opulique Oman.',
    headline: 'High-speed e-commerce storefront integrated with order fulfillment CRM and catalog SEO.',
    industry: 'E-Commerce & Retail CRM',
    location: 'Sultanate of Oman',
    client: 'Opulique Oman',
    clientLogoFile: 'opulique.svg',
    domain: 'opuliqueoman.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['E-Commerce Store', 'Order & Buyer CRM', 'Product Schema SEO'],
    problem:
      'Delivering fast mobile shopping performance alongside unified order fulfillment records and rich catalog search markup in Oman.',
    approach:
      'Built a fast e-commerce web application integrated directly with fulfillment/buyer CRM views and structured product schema on opuliqueoman.com.',
    result:
      'Live in production in Oman. Ad-campaign attribution status and verified sales/search exports remain pending owner confirmation.',
    metrics: [],
    stack: ['E-Commerce Web App', 'Order & Buyer CRM', 'Product Schema SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'sample-operations-portal',
    title: 'Sample layout: Multi-step operations & reporting platform',
    headline:
      'Example case study layout showing how Projekts Vision documents custom software builds once client metrics are cleared for publication.',
    client: 'Internal Architecture Reference',
    services: ['custom-software-development', 'web-application-development'],
    tags: ['Sample layout', 'Custom software', 'Web app'],
    problem:
      'Operations teams frequently manage approvals, inventory and reporting across disconnected spreadsheets and email threads.',
    approach:
      'A dedicated web application consolidates submissions, role-based approvals and exportable audit history under one domain.',
    result:
      'Real client case studies include verified before/after turnaround, reliability notes and client quotes once approved for public release.',
    metrics: [
      { value: 1, suffix: ' portal', label: 'Unified workflow example' },
      { value: 0, suffix: ' fabricated stats', label: 'Real client numbers only' },
    ],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Structured Audit Log'],
    featured: false,
    sample: true,
    published: false,
  },
];

export function getPublishedCaseStudies(): CaseStudyWithMeta[] {
  const published = CASE_STUDIES.filter((item) => item.published && !item.sample);
  for (const item of published) assertSeoFields('case-study', item, LEADER_IDS);
  return published;
}

export function getVisibleCaseStudies(): CaseStudyWithMeta[] {
  return getPublishedCaseStudies();
}

export function getCaseStudyBySlug(slug: string): CaseStudyWithMeta | undefined {
  const item = CASE_STUDIES.find((entry) => entry.slug === slug);
  if (item && item.published && !item.sample) {
    assertSeoFields('case-study', item, LEADER_IDS);
  }
  return item;
}
