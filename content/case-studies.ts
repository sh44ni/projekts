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
    seoTitle: 'Glitz & Glamour: Custom Salon Booking Platform & SEO',
    metaDescription:
      'See how Glitz & Glamour Studio replaced loyalty SaaS with a custom salon booking platform, Wallet passes, and 11,851 Google impressions in 90 days.',
    ogTitle: 'Glitz & Glamour Studio — Custom Salon Booking, Wallet Loyalty & SEO',
    author: 'zeeshan-khan',
    reviewedBy: 'bilal-ahmed',
    primaryKeyword: 'custom salon booking platform',
    secondaryKeywords: [
      'salon Apple and Google Wallet loyalty case study',
      'bilingual event contract signing wizard',
      'AI booking concierge case study',
      'local salon SEO Next.js case study',
    ],
    searchIntent: 'commercial',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'Apple Developer — PassKit Package Format & Web Service Reference',
        url: 'https://developer.apple.com/documentation/walletpasses',
        claim: 'PassKit signs .pkpass cards and sends background updates over APNs.',
      },
      {
        label: 'Google Wallet Loyalty REST API',
        url: 'https://developers.google.com/wallet/retail/loyalty-cards',
        claim: 'Google Wallet Loyalty Class and Object endpoints issue and update customer cards.',
      },
      {
        label: 'Google Search Central — URL Inspection Tool',
        url: 'https://support.google.com/webmasters/answer/9012289',
        claim: 'URL Inspection confirms live index status for submitted sitemap pages.',
      },
    ],
    evidence: [
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Dec 1, 2026 GSC 90d report (266 clicks, 11,851 impressions; 64/69 URLs indexed) and 80/80 single-H1 crawl.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Next.js 16.1.1, PostgreSQL, PassKit APNs, Google Wallet RS256, 7-stage (29-step) EN/ES wizard, and Kitty 2.0 AI.',
      },
      {
        type: 'screenshot',
        ref: '/case-studies/glitz/storefront-hero.webp',
        note: 'Production San Marcos storefront (glitzandglamours.com) and 7 North County city pages.',
      },
      {
        type: 'screenshot',
        ref: '/case-studies/glitz/loyalty-wallet-pass.webp',
        note: 'Production 10-stamp Apple & Google Wallet pass (glitzandglamours.com/card).',
      },
    ],
    headline:
      'Glitz & Glamour Studio replaced monthly loyalty SaaS and flat PDFs with one custom salon booking platform on Next.js 16. Completed visits auto-stamp Apple and Google Wallet passes. Brides sign 7-stage (29-step) bilingual contracts on phones, and Google Search Console reached 11,851 impressions in 90 days.',
    cardHeadline:
      'Owned booking platform, automated Wallet loyalty & local search — replacing paid SaaS.',
    cardSummary:
      'Custom Next.js 16 storefront in San Marcos, CA with automatic Apple & Google Wallet stamps, Kitty 2.0 vision AI, and a 7-stage (29-step) EN/ES contract wizard.',
    industry: 'Beauty & Salon Studio',
    location: 'San Marcos, CA',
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
      'Glitz & Glamour Studio paid a monthly loyalty app fee, yet front-desk staff still had to scan QR codes by hand at checkout. Search lagged nearby salons: only 7 of 45 sitemap URLs were indexed on Google in May 2026. Bilingual bridal agreements also ran on flat PDFs with manual deposit math.',
    approach:
      'We built one owned [web application](/services/web-application-development) on Next.js 16, PostgreSQL, and MinIO, paired with an Expo [mobile app](/services/mobile-app-development) and [salon loyalty blueprint](/solutions/salon-loyalty-software). Marked-complete visits auto-stamp Apple and Google Wallet cards. [AI automation](/services/ai-automation) reads up to 4 style photos to suggest open slots, and [custom software](/services/custom-software-development) runs EN/ES contracts.',
    result:
      'In Google Search Console (as of Dec 1, 2026), Glitz hit 266 clicks and 11,851 impressions over 90 days (Sep 1 – Nov 29, 2026, +77.7% impressions vs prior 90d; 612 clicks and 21,755 impressions Mar 20 – Nov 29). That rose from 53 clicks and 1,730 impressions in May. Today 64 of 69 sitemap URLs are indexed, 80/80 pages pass single-H1 checks, and SaaS loyalty fees are $0.',
    beforeDayCopy: {
      title: 'Front-desk work before our custom salon booking platform',
      paragraphs: [
        'At the San Marcos studio (935 W San Marcos Blvd, Suite 101), every service runs by appointment, yet desk staff juggled split admin chores. Guests asked why stamps lagged when a busy cashier missed scanning a separate QR app. When a bride or quinceanera family asked for Spanish terms, staff emailed flat PDFs, texted 50% deposit math, and waited days for scans.',
        'Meanwhile, North County San Diego buyers searching for nail art, balayage, or bridal hair rarely saw local pages. Most site URLs missed Google’s index. Moving bookings, agreements, Wallet passes, and [technical SEO](/services/search-engine-optimization) onto one owned system put desk work in one place.',
      ],
    },
    saasComparison: {
      title: 'Why build a custom salon booking platform instead of stacking SaaS',
      columns: ['Area.', 'Split third-party SaaS.', 'Owned Glitz Next.js & Wallet build.'],
      rows: [
        [
          'Loyalty & checkout.',
          'Monthly SaaS bill plus manual QR scans at the desk.',
          'Direct Apple PassKit & Google Wallet cards auto-stamped on visit completion.',
        ],
        [
          'Bilingual contracts.',
          'Flat English PDFs chased over email and text threads.',
          '7-stage (29-step) EN/ES [product-designed](/services/product-design) wizard computing 50% retainers & saving PDFs.',
        ],
        [
          'After-hours booking.',
          'Missed DMs or plain forms with no live slot lookup.',
          'Kitty 2.0 vision AI reads up to 4 photos, checks slots, and supports staff takeover.',
        ],
        [
          'Local search.',
          '7/45 sitemap URLs indexed; missing or duplicate H1 tags.',
          '64 of 69 sitemap URLs indexed (Dec 1, 2026), 80/80 clean H1s, 7 city hubs & 5 event pages.',
        ],
      ],
    },
    metrics: [
      {
        value: 64,
        suffix: '/69',
        shortLabel: 'Indexed Sitemap URLs.',
        delta: 'up from 7/45 (May 7).',
        label: 'Submitted sitemap URLs indexed as of Dec 1, 2026 (up from 7 of 45 on May 7, 2026).',
      },
      {
        value: 266,
        shortLabel: 'Clicks (90d GSC).',
        delta: '+6.8% vs prior 90d.',
        label: 'Organic clicks over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026).',
      },
      {
        value: 11851,
        shortLabel: 'Impressions (90d).',
        delta: '+77.7% vs prior 90d.',
        label: 'Search impressions over 90 days (Sep 1 – Nov 29, 2026, as of Dec 1, 2026).',
      },
      {
        value: 80,
        suffix: '/80',
        shortLabel: 'Single-H1 Audit.',
        delta: '100% clean.',
        label: 'Indexable HTML pages passing single-H1 crawl (Nov 12, 2026 Screaming Frog).',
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
      alt: 'Glitz & Glamour Studio custom salon booking platform storefront in San Marcos, CA',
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
        alt: 'Glitz & Glamour Studio custom salon booking platform storefront in San Marcos, CA',
        caption: 'San Marcos salon storefront anchoring 7 North County city pages and the /service-areas hub.',
        width: 1440,
        height: 900,
      },
      {
        id: 'wallet-pass',
        label: 'Wallet Pass',
        route: 'glitzandglamours.com/card',
        src: '/case-studies/glitz/loyalty-wallet-pass.webp',
        alt: 'Glitz & Glamour 10-stamp loyalty pass synced to Apple & Google Wallet',
        caption: '10-stamp lock-screen pass synced across Apple Wallet, Google Wallet, web, and Expo mobile.',
        width: 1440,
        height: 900,
      },
      {
        id: 'vision-ai',
        label: 'Vision AI',
        route: 'Kitty 2.0 · /api/chat',
        src: '/case-studies/glitz/ai-kitty-concierge.webp',
        alt: 'Kitty 2.0 AI Vision Booking Concierge drawer with live slot lookup',
        caption: 'In-drawer AI concierge reading up to 4 style photos against live calendar slots.',
        width: 1440,
        height: 900,
      },
      {
        id: 'contracts',
        label: 'Contracts',
        route: 'EN/ES Wizard · /sign/[token]',
        src: '/case-studies/glitz/contract-signing-wizard.webp',
        alt: '7-Stage (29-Step) Bilingual Contract Signing Wizard computing 50% retainer across 31 clauses',
        caption: '7-stage (29-step) EN/ES contract flow across 31 clauses and 23 initials, saving signed PDFs.',
        width: 1440,
        height: 900,
      },
    ],
    pillars: [
      {
        id: 'wallet-loyalty',
        kicker: 'Pillar 01 · Owned Digital Loyalty.',
        title: 'Apple & Google Wallet Passes with Auto Stamps.',
        summary:
          'We replaced monthly loyalty SaaS and desk QR scans with direct Apple and Google Wallet cards tied to finished visits.',
        highlights: [
          'First-party [Apple PassKit](https://developer.apple.com/documentation/walletpasses) (/api/apple-wallet/v1/*) signs .pkpass cards and pushes silent HTTP/2 APNs refreshes.',
          '[Google Wallet Loyalty API](https://developers.google.com/wallet/retail/loyalty-cards) signs RS256 tokens (jose) so Android cards update in place.',
          'An idempotent check (!booking.stampAwarded) adds one stamp per finished visit across /card, Expo, and phone Wallets.',
          'Stores 10-stamp VIP cycles, birthday spin flags, and GLAM-XXXXXX referral rewards in PostgreSQL.',
        ],
      },
      {
        id: 'seo-visibility',
        kicker: 'Pillar 02 · Matched-Window Search Growth.',
        title: 'Google Search Indexing & Local City Pages.',
        summary:
          'We fixed crawl and heading bugs found in May 2026 and launched local North County San Diego landing hubs.',
        highlights: [
          'Live [Google URL Inspection](https://support.google.com/webmasters/answer/9012289) rose from 7 of 45 URLs (May 7) to 64 of 69 sitemap URLs indexed as of Dec 1, 2026 — see our [local SEO checklist](/blog/programmatic-local-seo-nextjs-technical-checklist).',
          'Search Console reached 266 clicks and 11,851 impressions in 90 days (Sep 1 – Nov 29, 2026, +77.7% impressions vs prior 90d; 612 clicks and 21,755 impressions since Mar 20).',
          'Fixed 2 missing-H1 and 8 duplicate-H1 bugs so 80/80 HTML pages pass Screaming Frog single-H1 checks.',
          'Consolidated routes to /service-areas, 7 /service-areas/[city] pages, 5 /special-events/[slug] pages, 5 hubs, and 28 services.',
        ],
        guardrailNote:
          'Lab honesty: an Aug 17 PageSpeed crawl logged 7.0s mobile LCP before SSR fixes. Metadata now renders on the server while image compression continues.',
      },
      {
        id: 'contract-wizard',
        kicker: 'Pillar 03 · Bilingual Event Contracts.',
        title: '7-Stage (29-Step) EN/ES Contract Signing Wizard.',
        summary:
          'We moved bridal and quinceanera agreements from flat PDF attachments into a mobile signing flow in English and Spanish.',
        highlights: [
          'Four live templates (GGS-SVC-001, 002, 001ES, 002ES) render exact event package rules in one clean wizard.',
          'Server math computes the 50% retainer, remaining balance, and due dates before the client signs.',
          'Clients step through 7 section groups (29 mobile steps) across 31 clauses and 23 tap-to-initial checks before signing.',
          'Signed contracts save final PDFs to private MinIO S3 storage with full audit logs and void/archive controls.',
        ],
      },
      {
        id: 'crm-mobile',
        kicker: 'Pillar 04 · AI Concierge & Expo App.',
        title: 'Kitty 2.0 Vision AI, Staff Takeover & Expo Mobile.',
        summary:
          'We linked after-hours AI booking help, event quote quizzes, one-click staff takeover, and an Expo app to one SQL backend.',
        highlights: [
          'Kitty 2.0 reads up to 4 uploaded style photos, runs 10 live calendar tools, and pairs with a 3-step Event Quote Quiz.',
          'Staff watch live threads in /admin/chats and flip human takeover (isTakenOver) in one click — see our [AI guardrails guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails).',
          'The Expo (~54.0.0, React Native 0.81.5) app (com.glitzandglamours.member) shares the same APIs — see [React Native vs Flutter](/blog/flutter-vs-react-native-which-should-you-choose).',
        ],
        guardrailNote:
          'Scope honesty: mobile Google Sign-In stays marked Coming Soon until needed; unused review-token and bulk email helpers stay outside claimed automation.',
      },
    ],
    gallery: [
      {
        id: 'services-catalog',
        src: '/case-studies/glitz/services-catalog.webp',
        alt: 'Glitz & Glamour Studio service catalog and pricing cards',
        caption: 'One service catalog powers SEO category hubs, web booking, and Expo mobile menus.',
        width: 1440,
        height: 900,
      },
      {
        id: 'special-events-quiz',
        src: '/case-studies/glitz/special-events-quiz.webp',
        alt: '3-step special-event custom pricing quiz modal',
        caption: '3-step Event Proposal quiz qualifies bridal, quinceanera, and group inquiries fast.',
        width: 1440,
        height: 900,
      },
      {
        id: 'seo-service-areas',
        src: '/case-studies/glitz/seo-service-areas.webp',
        alt: 'North County San Diego local SEO service-areas hub',
        caption: 'North County San Diego landing hub (/service-areas + 7 city pages) with breadcrumb schema.',
        width: 1440,
        height: 900,
      },
      {
        id: 'booking-pipeline',
        src: '/case-studies/glitz/booking-pipeline.webp',
        alt: 'Glitz & Glamour admin console booking schedule and queue',
        caption: 'Front-desk queue tracks visit status and fires automatic Wallet stamp updates.',
        width: 1440,
        height: 900,
      },
      {
        id: 'admin-analytics',
        src: '/case-studies/glitz/admin-analytics.webp',
        alt: 'First-party cookieless traffic dashboard in salon admin panel',
        caption: 'Cookieless PageView dashboard logs sessions, dwell time, and UTM sources.',
        width: 1440,
        height: 900,
      },
      {
        id: 'admin-ai-chats',
        src: '/case-studies/glitz/admin-ai-chats.webp',
        alt: 'Admin AI chat monitor with one-click staff takeover toggle',
        caption: 'Live /admin/chats console lets staff inspect AI threads or take over in one click.',
        width: 1440,
        height: 900,
      },
    ],
    nextStepsBacklog: [
      'Compress large hero images and trim font load to cut mobile LCP down from the Aug 17 7.0s baseline.',
      'Turn on native Google Sign-In in the Expo app if members ask for it alongside Apple Sign-In and email OTP.',
      'Index the last 5 service pages in Search Console and wire review SMS links when staff want them.',
    ],
    idealFor: [
      'Hair, nail, and beauty studios replacing monthly booking or loyalty SaaS fees.',
      'Bridal, event, and med-spa teams needing EN/ES contracts and 50% deposit math.',
      'Local service brands competing for city-level Google search clicks.',
      'Desk teams wanting after-hours AI booking paired with one-click human takeover.',
    ],
    faqs: [
      {
        question: 'Do guests need an app to collect Glitz loyalty stamps?',
        answer:
          'No. Cards live in Apple Wallet and Google Wallet. They update via PassKit APNs and RS256 tokens when a visit finishes. Members can also check stamps on /card or the Expo app.',
      },
      {
        question: 'How do you compare Search Console growth fairly?',
        answer:
          'We compare equal 90-day windows. As of Dec 1, 2026, Glitz logged 266 clicks and 11,851 impressions (Sep 1 – Nov 29) vs 249 clicks and 6,670 impressions in the prior 90d (+77.7% impr, +6.8% clicks), up from 53 clicks in May.',
      },
      {
        question: 'What happens when Kitty 2.0 hits a hard bridal question?',
        answer:
          'Staff watch live threads in /admin/chats and flip manual takeover (isTakenOver) anytime. That mutes AI replies right away and keeps full chat history in one view.',
      },
      {
        question: 'Why use a 7-stage (29-step) contract wizard instead of a PDF?',
        answer:
          'Flat PDFs break on phones and miss initials. Our EN/ES wizard guides brides through 31 clauses and 23 tap-to-initial checks, computes 50% retainers, and saves signed PDFs to MinIO S3.',
      },
      {
        question: 'How do you price a custom booking, Wallet, and SEO build?',
        answer:
          'New builds ship under a written fixed quote agreed up front. Optional SEO or care runs on a flat [monthly plan](/pricing) with zero hourly billing. See our [software cost guide](/blog/how-much-does-custom-software-development-cost).',
      },
    ],
    verificationNotes: [
      'Search metrics reflect Dec 1, 2026 GSC exports (Sep 1 – Nov 29 90d window + URL Inspection) and the Nov 12 Screaming Frog crawl.',
      'Wallet push, !booking.stampAwarded checks, and 7-stage (29-step) contract routes match glitzandglamourmvp source code.',
      'Deferred helpers (mobile Google Sign-In and unused review/email scripts) stay outside claimed live automation.',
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
