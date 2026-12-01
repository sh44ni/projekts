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
  {
    slug: 'rise-up-construction',
    kind: 'full',
    title: 'Rise Up Roofing & Construction: roofing and construction CRM, Proposal Studio & local SEO',
    seoTitle: 'Rise Up: Roofing and Construction CRM & 24K Impressions',
    metaDescription:
      'See how Rise Up shipped a custom roofing and construction CRM with 15 Kanban stages, Proposal Studio PDFs, and 24,081 Google impressions. View the build.',
    ogTitle: 'Rise Up Roofing & Construction — 15-Stage CRM, Proposal Studio & Local SEO',
    author: 'umar-farooq',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'roofing and construction CRM',
    secondaryKeywords: [
      'custom roofing CRM case study',
      '15-stage Kanban roofing pipeline',
      'AI roofing proposal PDF software',
      'California roofing local SEO case study',
    ],
    searchIntent: 'commercial',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'OWASP Authorization Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
        claim: 'Server routes must check user roles and object scopes on every request rather than hiding UI buttons.',
      },
      {
        label: 'PostgreSQL 16 Documentation — JSONB & Numeric Types',
        url: 'https://www.postgresql.org/docs/16/datatype-json.html',
        claim: 'Typed Numeric columns and JSONB arrays store exact cost math alongside flexible estimate add-ons.',
      },
      {
        label: 'Google Search Central — Search Performance Report',
        url: 'https://support.google.com/webmasters/answer/7576553',
        claim: 'Search Console tracks verified organic clicks, impressions, queries, and landing pages by date range.',
      },
    ],
    evidence: [
      {
        type: 'metric',
        ref: 'A:\\Riseup Roofing Main Dir\\search_console_reports\\11-oct-2026\\Chart.csv',
        note: '68 clicks and 24,081 impressions across Sep 5 – Oct 8, 2026 (as of Oct 11, 2026) plus 81 canonical URLs in website/app/sitemap.ts.',
      },
      {
        type: 'code',
        ref: 'A:\\Riseup Roofing Main Dir\\backend\\app\\api\\admin\\pipeline.py#L81-L101',
        note: '5-macro / 15-Kanban STAGE_TO_MACRO pipeline paired with 24h–168h SLA timers in backend/app/services/sla.py#L5-L11.',
      },
      {
        type: 'code',
        ref: 'A:\\Riseup Roofing Main Dir\\backend\\app\\core\\rbac_seed.py#L9-L78',
        note: '53 granular RBAC permissions across 17 resource keys, 3 default roles, and 30% default margin_pct clamped 5%–60% in calculator.py#L140-L148.',
      },
      {
        type: 'data',
        ref: 'A:\\Riseup Roofing Main Dir\\qa\\proposal-studio\\phase-10-report.md',
        note: 'Proposal Studio Phase 10 PASS across 13 scenarios and 103 Letter PDF pages, with 145 backend and 44 frontend tests passing.',
      },
      {
        type: 'screenshot',
        ref: '/case-studies/riseup/storefront-hero.webp',
        note: 'Public riseuprac.com San Diego roofing storefront and 10-second ballpark range bar.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/case-study-riseup-pipeline.svg',
        note: 'Architecture diagram of the 5-macro / 15-Kanban pipeline, SLA clocks, and 53-permission RBAC matrix.',
      },
    ],
    headline:
      'Rise Up Roofing & Construction runs one custom roofing and construction CRM across California. Built on Python FastAPI, PostgreSQL 16, React 19, and Next.js 16.3.3, it links 15 Kanban stages, Proposal Studio Letter PDFs, and 7-page digital contracts. Its 81-URL search site logged 24,081 Google impressions as of Oct 11, 2026.',
    cardHeadline:
      '5-macro / 15-Kanban roofing CRM, AI Proposal Studio PDFs, digital contracts & 81-URL local SEO.',
    cardSummary:
      'Unified California roofing monorepo on FastAPI, PostgreSQL 16, React 19, and Next.js 16.3.3. Ships 53 RBAC permissions, 103-page tested PDF parity, and 24,081 GSC impressions (as of Oct 11, 2026).',
    industry: 'Construction & Roofing',
    location: 'California, USA',
    team: ['Umar Farooq', 'Zeeshan Khan', 'Christian Lavalle', 'Bilal Ahmed'],
    client: 'Rise Up Roofing & Construction',
    clientLogoFile: 'logo.svg',
    domain: 'riseuprac.com',
    services: ['custom-software-development', 'ai-automation', 'search-engine-optimization'],
    tags: [
      '15-Stage Kanban CRM.',
      'Proposal Studio PDF.',
      '53 RBAC Permissions.',
      '7-Page Digital Contracts.',
      '81-URL Local SEO.',
    ],
    problem:
      'High-ticket roof replacements, solar detach-and-reset jobs, and ADU scopes in Southern California outgrew loose sheets and four-column boards. Field photos sat apart from pricing math, and reps lacked clear response clocks. Company margins needed strict role locks while local city pages needed clean Google indexing.',
    approach:
      'Through [custom software development](/services/custom-software-development), we shipped one monorepo. It unites a React 19 staff app, a FastAPI 0.115.6 + PostgreSQL 16 + Redis 7 backend, and an 81-URL Next.js 16.3.3 site. It enforces a 5-macro / 15-Kanban pipeline, 53 RBAC permissions, [guarded AI](/services/ai-automation) Proposal Studio PDFs, and [technical SEO](/services/search-engine-optimization).',
    result:
      'In Google Search Console (as of Oct 11, 2026), riseuprac.com earned 68 clicks and 24,081 impressions from Sep 5 to Oct 8, 2026 across 56 ranking pages and 81 canonical URLs. Proposal Studio passed Phase 10 QA across 13 scenarios (103 Letter pages). All 145 backend and 44 frontend tests pass with $0 per-seat SaaS fees.',
    beforeDayCopy: {
      title: 'Field-to-office gaps before our roofing and construction CRM',
      paragraphs: [
        'Roofing sales rarely move in a straight line from web form to crew truck. A coastal homeowner in Carlsbad or Oceanside may book a 21-point drone scan first. Next, they compare concrete tile against standing seam metal, add solar detach-and-reset work, and check 60-month payment math. When leads, attic photos, and Word quotes live in separate apps, deals stall.',
        'Sharing one admin login also exposes company cost baselines and profit margins to every seasonal rep. Moving web lead capture, SLA timers, role-locked pricing math, Letter proposals, and crew dispatch into one [roofing CRM blueprint](/solutions/roofing-construction-crm) gave staff one source of truth.',
      ],
    },
    saasComparison: {
      title: 'Why build an owned roofing and construction CRM instead of per-seat SaaS',
      columns: ['Operational area.', 'Per-seat contractor SaaS.', 'Owned Rise Up FastAPI & Next.js build.'],
      rows: [
        [
          'Pipeline & SLA tracking.',
          'Rigid four-column boards with weak follow-up alerts.',
          '5-macro / 15-Kanban pipeline with 24h–168h SLA clocks and ok, warning, or breached badges.',
        ],
        [
          'Pricing & margin locks.',
          'Broad admin toggles or manual spreadsheet math.',
          '30% default margin_pct (clamped 5%–60%) locked behind estimator_settings.edit and finances.view.',
        ],
        [
          'Proposals & contracts.',
          'Per-report fees or web previews that break in print.',
          'OpenAI + Playwright Proposal Studio (13 scenarios, 103 Letter pages) plus 7-page digital contracts.',
        ],
        [
          'Search lead capture.',
          'Disconnected WordPress forms and webhook glue.',
          '81 canonical Next.js 16.3.3 URLs (24,081 GSC impressions as of Oct 11, 2026) with Turnstile spam checks.',
        ],
      ],
    },
    metrics: [
      {
        value: 24081,
        shortLabel: 'GSC Impressions (34d).',
        delta: 'Sep 5 – Oct 8, 2026.',
        label: 'Google Search Console impressions across Sep 5 – Oct 8, 2026 (as of Oct 11, 2026; 68 clicks).',
      },
      {
        value: 81,
        shortLabel: 'Canonical URLs.',
        delta: '32 CA city hubs.',
        label: 'Canonical URLs in sitemap.ts (13 static, 16 services, 32 cities, 9 guides, 11 projects).',
      },
      {
        value: 15,
        shortLabel: 'Kanban Stages.',
        delta: '5 macro · 24h–168h SLA.',
        label: 'Granular Kanban CRM stages mapped across 5 macro stages with automated SLA timers.',
      },
      {
        value: 53,
        shortLabel: 'RBAC Permissions.',
        delta: '17 resource keys.',
        label: 'Seeded server-side permissions across 17 resource keys and 3 default roles.',
      },
    ],
    stack: [
      'Next.js 16.3.3',
      'React 19.0 CRM (Vite 6)',
      'Python FastAPI 0.115.6',
      'PostgreSQL 16 & SQLAlchemy 2.0',
      'Redis 7 & ARQ Workers',
      'Playwright 1.51 Letter PDF',
      'OpenAI Responses API',
      'MinIO S3 & Cloudflare Turnstile',
    ],
    heroVisual: {
      src: '/case-studies/riseup/storefront-hero.webp',
      alt: 'Rise Up Roofing & Construction storefront connected to a 15-stage roofing and construction CRM',
      width: 1440,
      height: 900,
      captionTitle: 'riseuprac.com',
      status: 'Production',
      nodes: [
        { code: 'SEO', title: '81-URL Local Search', meta: '68 clicks · 24,081 impr (Oct 11)' },
        { code: 'CRM', title: '5-Macro / 15-Kanban', meta: '24h–168h SLA · 53 RBAC keys' },
        { code: 'PDF', title: 'Proposal Studio', meta: '13 scenarios · 103 Letter pages' },
        { code: 'OPS', title: 'Contracts & Warranties', meta: '7-page e-sign · 30/10-yr portal' },
      ],
    },
    showcaseScreens: [
      {
        id: 'storefront',
        label: 'Storefront',
        route: 'riseuprac.com',
        src: '/case-studies/riseup/storefront-hero.webp',
        alt: 'Rise Up Roofing & Construction storefront connected to a 15-stage roofing and construction CRM',
        caption: 'San Diego storefront with a 10-second ballpark bar feeding leads into Macro 01 (24h SLA).',
        width: 1440,
        height: 900,
      },
      {
        id: 'drone-audit',
        label: 'Drone Audit',
        route: 'riseuprac.com · 21-Point Inspection',
        src: '/case-studies/riseup/drone-roof-audit.webp',
        alt: '21-point drone roof inspection visualizer flagging ridge peak, valleys, solar mounts, and cracked tiles',
        caption: '21-point roof inspection flow pairing 4K DJI drone scans, FLIR thermal checks, and Tramex readings.',
        width: 1440,
        height: 900,
      },
      {
        id: 'pipeline-rbac',
        label: '15-Stage CRM',
        route: 'pipeline.py · sla.py · rbac_seed.py',
        src: '/diagrams/case-study-riseup-pipeline.svg',
        alt: 'Diagram of Rise Up 5-macro and 15-Kanban stage CRM pipeline with 24h to 168h SLA timers and 53 RBAC permissions',
        caption: '5-macro / 15-Kanban stage map enforcing 24h–168h SLA badges and 53 server RBAC permissions.',
        width: 1200,
        height: 675,
      },
      {
        id: 'proposal-studio',
        label: 'Proposal Studio',
        route: 'calculator.py · /proposal/[id]',
        src: '/diagrams/case-study-riseup-proposal-studio.svg',
        alt: 'Diagram of Rise Up Proposal Studio, 30% default margin calculator, and 7-page digital contract flow',
        caption: 'Protected 30% default margin calculator, 103-page tested Playwright PDF parity, and client portals.',
        width: 1200,
        height: 675,
      },
    ],
    pillars: [
      {
        id: 'pipeline-sla',
        kicker: 'Pillar 01 · Stage Gates & SLA Timers.',
        title: '5-Macro / 15-Kanban Pipeline with Automated Response Clocks.',
        summary:
          'We modeled how roofing deals really move in STAGE_TO_MACRO (pipeline.py#L81-L101). Every macro stage runs its own live SLA clock in sla.py.',
        highlights: [
          'Macro 01 Lead Gen (24h SLA) holds cold_lead and closed_lost. Reps claim web inquiries via leads.claim, or managers route them with leads.reassign.',
          'Macro 02 Initial Contact (48h SLA) tracks initial_call. It raises an amber warning at 12 hours left and a rose breach alert past 48 hours.',
          'Macro 03 Site Visit & Estimate (72h SLA) steps deals across inspection_scheduled, estimate_scheduled, inspection_completed, estimate_building, and estimate_sent.',
          'Macro 04 Closing (48h SLA) governs follow_up, future_followup, contract_sent, and contract_signed. Macro 05 Completion (168h SLA) runs active_jobs, closed_won, and completed.',
        ],
      },
      {
        id: 'rbac-pricing',
        kicker: 'Pillar 02 · Role Security & Margin Math.',
        title: '53 Granular RBAC Permissions & Protected 30% Margin Calculator.',
        summary:
          'Every FastAPI route checks database roles on the server per [OWASP authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). That keeps company profit math private.',
        highlights: [
          'rbac_seed.py#L9-L78 seeds 53 permissions across 17 resource keys: leads, clients, pipeline, estimates, contracts, jobs, calendar, tasks, inspections, finances, reports, warranties, estimator_settings, roles, users, settings, and activity.',
          'Ships 3 default roles—Owner, Administrator, and Warranty Issuer—plus custom roles. It also enforces strict kind="user" vs kind="api_key" principal separation.',
          'calculator.py prices shingle, concrete tile, Spanish clay tile, 60-mil TPO, and standing seam metal. It factors 4:12–10:12+ pitch, 1–3 stories, tear-off layers, and 8 JSONB add-ons.',
          'Estimates default to a 30% margin_pct (server_default="30.00" in estimate.py, clamped 5%–60% in calculator.py) with 60-month payment math. Only estimator_settings.edit and finances.view control cost baselines and margins.',
        ],
      },
      {
        id: 'proposal-contracts',
        kicker: 'Pillar 03 · Proposal Studio & Token Portals.',
        title: 'OpenAI + Playwright Letter PDFs, 7-Page Contracts & Warranties.',
        summary:
          'We built Proposal Studio for fast multi-option roof quotes. Token-gated homeowner portals let clients review and sign with zero app downloads.',
        highlights: [
          'Estimators draft scopes manually or with the OpenAI Responses API. Each draft pins catalog versions, private roof photos, and annotated map uploads.',
          'Playwright renders Letter PDFs verified in phase-10-report.md across 13 scenarios and 103 Letter pages. All 145 backend and 44 frontend tests pass with zero overflow.',
          'Homeowners open token links—like our [customer self-service portals](/solutions/customer-self-service-portal)—at /inspection/[id] and /proposal/[id]. Accepting an issued quote never overwrites newer unshared drafts.',
          'Closing routes generate a 7-page digital roofing contract with client e-signature and admin countersignature. Completed jobs issue 30/10-year warranties at /warranty/[id].',
        ],
        guardrailNote:
          'Scope boundary: Proposal Studio Phase 10 covers Estimates only. The 7-page contracts, invoices, and job dispatch run on dedicated CRM modules, and the Studio flag stays gated until migration rollout.',
      },
      {
        id: 'local-seo-field',
        kicker: 'Pillar 04 · Local Search & Field Operations.',
        title: '81-URL Next.js 16.3.3 Sitemap, Drone Audits & Crew Dispatch.',
        summary:
          'The public site turns San Diego County search demand into CRM leads. Field routes track crews, permits, and coastal weather.',
        highlights: [
          'website/app/sitemap.ts lists 81 canonical URLs: 13 static pages, 16 service verticals, 32 city pages (10 primary cities at 0.8 priority), 9 guides, and 11 projects (/careers/[slug] uses noIndex).',
          'As of Oct 11, 2026 ([Search Console export](https://support.google.com/webmasters/answer/7576553) for Sep 5 – Oct 8, 2026), riseuprac.com logged 68 clicks and 24,081 impressions. US searchers drove 62 clicks and 22,960 impressions.',
          'Cloudflare Turnstile blocks bot spam on ballpark and inspection forms. Google Business Profile OAuth2 and ARQ Yelp workers sync verified reviews.',
          'Field ops (field.py, weather.py, and /team/safety) log 4K DJI drone, FLIR thermal, and Tramex moisture checks. Crews also track permits, coastal weather delays, and 6-month / 1-year check-ins.',
        ],
      },
    ],
    gallery: [
      {
        id: 'riseup-projects-map',
        src: '/case-studies/riseup/san-diego-projects-map.webp',
        alt: 'San Diego County interactive Leaflet roof replacement map on riseuprac.com showing Oceanside shingle spec',
        caption: 'Interactive Leaflet map on riseuprac.com showcasing completed San Diego County roofs by city, square footage, and build duration.',
        width: 1440,
        height: 900,
      },
      {
        id: 'riseup-drone-audit',
        src: '/case-studies/riseup/drone-roof-audit.webp',
        alt: 'Rise Up 21-point drone roof inspection interface highlighting ridge, valley, solar mount, and tile checks',
        caption: 'Public 21-point drone and attic inspection walkthrough explaining how sloped tile roofs are scanned without foot damage.',
        width: 1440,
        height: 900,
      },
      {
        id: 'riseup-pipeline-svg',
        src: '/diagrams/case-study-riseup-pipeline.svg',
        alt: 'Rise Up 5-macro and 15-Kanban stage pipeline diagram with 24h to 168h SLA timers and 53 RBAC permissions',
        caption: 'Code-verified 5-macro / 15-Kanban pipeline mapping STAGE_TO_MACRO, 24h–168h SLA clocks, and 53 RBAC permissions across 17 resources.',
        width: 1200,
        height: 675,
      },
      {
        id: 'riseup-proposal-svg',
        src: '/diagrams/case-study-riseup-proposal-studio.svg',
        alt: 'Rise Up Proposal Studio architecture diagram with 30% default margin calculator and 103-page Letter PDF QA',
        caption: 'Proposal Studio and calculator flow: 30% default margin (clamped 5%–60%), 13-scenario / 103-page Letter PDF parity, and 7-page contracts.',
        width: 1200,
        height: 675,
      },
    ],
    nextStepsBacklog: [
      'Lift click-through rates on high-impression commercial (3,910 impr) and industrial roofing (3,601 impr) pages with sharper meta titles and project proof.',
      'Complete production database migration and live S3 / email rollout so the Proposal Studio creation flag can turn on for all estimators.',
      'Add queued offline photo caching if field inspectors expand into inland mountain zones with weak cellular coverage.',
    ],
    idealFor: [
      'Roofing, solar, and exterior contractors outgrowing spreadsheets or per-seat SaaS fees — see [spreadsheet to custom CRM](/solutions/spreadsheet-to-custom-crm).',
      'Sales teams needing automated [CRM lead qualification](/solutions/crm-lead-qualification-automation) and strict 24h–168h stage SLA clocks.',
      'Multi-crew builders who must lock cost baselines and profit margins behind granular server RBAC.',
      'Regional home-service brands pairing city-hub local SEO with direct CRM intake.',
    ],
    faqs: [
      {
        question: 'How does the 5-macro and 15-Kanban stage pipeline keep roofing leads from stalling?',
        answer:
          'Every granular stage maps to one of five macro stages in pipeline.py with its own SLA timer in sla.py: 24h for Lead Gen, 48h for Initial Contact, 72h for Site Visit & Estimate, 48h for Closing, and 168h for Completion. Deal cards display live ok, warning, and breached badges automatically.',
      },
      {
        question: 'How does Rise Up protect company profit margins when reps build estimates?',
        answer:
          'calculator.py applies a 30% default margin_pct (server_default="30.00", clamped between 5% and 60%) on top of square, pitch, story, tear-off, and JSONB add-on costs. Sales reps can create and send quotes, while only roles granted estimator_settings.edit and finances.view can edit cost baselines or view company margins.',
      },
      {
        question: 'How was Proposal Studio PDF formatting tested before release?',
        answer:
          'Playwright renders the shared HTML proposal layout directly into Letter PDFs. In Phase 10 QA (Nov 30, 2026), we verified 13 scenarios spanning 103 Letter pages—including multi-service continuations, annotated roof maps, and large dollar figures—alongside 145 backend and 44 frontend tests.',
      },
      {
        question: 'Do homeowners need a login password to view roof photos or sign contracts?',
        answer:
          'No. Homeowners receive unique token links for /inspection/[id], /proposal/[id], a 7-page digital contract signing screen, and /warranty/[id]. Issued proposals stay immutable so editing a new internal draft never changes the PDF a client already opened.',
      },
      {
        question: 'What Search Console results has riseuprac.com recorded so far?',
        answer:
          'Across the 34-day Google Search Console export from Sep 5 to Oct 8, 2026 (as of Oct 11, 2026), riseuprac.com logged 68 clicks and 24,081 impressions across 56 ranking pages, backed by 81 canonical sitemap URLs.',
      },
      {
        question: 'How do you price a custom contractor CRM and local SEO engagement?',
        answer:
          'New CRM, portal, and website builds run on a written [fixed project quote](/pricing) tied to staging milestones, while ongoing SEO runs on a flat monthly plan. Read our [custom software cost guide](/blog/how-much-does-custom-software-development-cost) for scoping details.',
      },
    ],
    verificationNotes: [
      'Search metrics trace to A:\\Riseup Roofing Main Dir\\search_console_reports\\11-oct-2026\\Chart.csv and Pages.csv (Sep 5 – Oct 8, 2026, as of Oct 11, 2026). Sitemap counts match the 81 canonical URLs in website/app/sitemap.ts.',
      'Pipeline stages, 24h–168h SLAs, 53 RBAC permissions across 17 resources, and 30% default margin_pct (clamped 5%–60%) trace to pipeline.py, sla.py, rbac_seed.py, estimate.py, and calculator.py.',
      'Proposal Studio Phase 10 PASS (13 scenarios, 103 Letter pages, Estimates-only scope) traces to qa/proposal-studio/phase-10-report.md. Named owner quote and internal CRM lead counts remain pending owner sign-off (BLOCKED-OWNER).',
    ],
    editorId: 'umar-farooq',
    featured: false,
    sample: false,
    published: true,
  },
  {
    slug: 'telal-al-bidaya',
    kind: 'full',
    title: 'Telal Al-Bidaya: bilingual property management ERP with OMR ledgers, 5% VAT & PDF contracts',
    seoTitle: 'Telal Al-Bidaya: Bilingual Property Management ERP Oman',
    metaDescription:
      'Explore how Telal Al-Bidaya rebuilt its v2 bilingual property management ERP in Oman on FastAPI and SQLite WAL with 3-decimal OMR and 5% VAT ledgers.',
    ogTitle: 'Telal Al-Bidaya — Bilingual EN/AR Property ERP, 3-Decimal OMR & 5% VAT',
    author: 'zeeshan-khan',
    reviewedBy: 'umar-farooq',
    primaryKeyword: 'bilingual property management ERP',
    secondaryKeywords: [
      'Oman property management software case study',
      'Arabic English RTL real estate ERP',
      '3-decimal OMR and 5% VAT ledger',
      'bilingual Puppeteer PDF lease contracts',
    ],
    searchIntent: 'commercial',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    review: 'pending-sme',
    sources: [
      {
        label: 'SQLite Official Documentation — Write-Ahead Logging (WAL)',
        url: 'https://www.sqlite.org/wal.html',
        claim: 'WAL mode allows concurrent readers alongside writers with low operational overhead on single-node deployments.',
      },
      {
        label: 'W3C Internationalization — Structural Markup and Right-to-Left Text in HTML',
        url: 'https://www.w3.org/International/questions/qa-html-dir',
        claim: 'Explicit dir="rtl" and dir="ltr" document direction keeps bilingual Arabic and English interfaces accurate.',
      },
      {
        label: 'OWASP File Upload Cheat Sheet',
        url: 'https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html',
        claim: 'Extension allowlists, path confinement, size caps, and X-Content-Type-Options: nosniff prevent upload execution attacks.',
      },
    ],
    evidence: [
      {
        type: 'code',
        ref: 'A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\core\\database.py#L28-L37',
        note: 'Active v2 stack running Next.js 16.3.3, Python FastAPI (12 /api/v1/ router groups), and SQLite WAL (PRAGMA journal_mode=WAL, foreign_keys=ON).',
      },
      {
        type: 'code',
        ref: 'A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\models\\transaction.py#L21-L65',
        note: '3-decimal OMR (0.001 baisa) ledger, owner commission settlements, 5% Oman VAT TaxInvoice (INV-YYXXXX), and mandatory cancel_reason soft-cancellation.',
      },
      {
        type: 'code',
        ref: 'A:\\PROJEKTS\\telal\\propertymanagement-v2\\frontend\\src\\components\\contracts\\SaleContractDialog.tsx#L83-L167',
        note: '7-section SaleContractDialog installment wizard with numberToArabicWords() and signatory/attestation capture alongside the 5-section RentalContractDialog.',
      },
      {
        type: 'code',
        ref: 'A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\api\\v1\\routes\\storage.py#L26-L90',
        note: 'Hardened /api/v1/storage vault allowlisting .heic/.heif uploads without transcoding, 25 MB cap, upload-root confinement, nosniff, and SVG/HTML/JS blocking.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/case-study-telal-architecture.svg',
        note: 'Four 1200x675 architecture and workflow SVG diagrams documenting v2 modules without exposing internal tenant records.',
      },
    ],
    headline:
      'Telal Al-Bidaya runs a custom v2 bilingual property management ERP in Muscat, Sultanate of Oman. Built on Next.js 16.3.3, Python FastAPI, and SQLite WAL, the internal platform handles English and Arabic RTL workflows, 3-decimal OMR (0.001 baisa) rent ledgers, 5% Oman VAT tax invoices, and Puppeteer PDF rental and installment sale contracts.',
    cardHeadline:
      'Bilingual EN/AR RTL property ERP, 3-decimal OMR ledger, 5% Oman VAT & Puppeteer PDF contracts.',
    cardSummary:
      'Internal Muscat real estate ERP rebuilt on Next.js 16.3.3, FastAPI, and SQLite WAL with 5-section rental and 7-section sale contract wizards, 5% VAT invoices, and a 25 MB hardened file vault.',
    industry: 'Property Management ERP',
    location: 'Muscat, Sultanate of Oman',
    team: ['Zeeshan Khan', 'Umar Farooq'],
    client: 'Telal Al-Bidaya',
    clientLogoFile: 'telalalbidaya.svg',
    services: ['custom-software-development', 'web-application-development'],
    tags: [
      'Bilingual EN/AR RTL.',
      'FastAPI & SQLite WAL.',
      '3-Decimal OMR & 5% VAT.',
      'Puppeteer PDF Contracts.',
      'Hardened 25 MB Vault.',
    ],
    problem:
      'Managing multi-floor apartment blocks, villa leases, installment unit sales, landlord fees, and Omani contracts across Excel tabs and Word files caused re-entry mistakes. Western property SaaS charged per unit, rounded 3-decimal OMR figures poorly, and lacked Arabic RTL contract output.',
    approach:
      'Through [custom software development](/services/custom-software-development) and [web application engineering](/services/web-application-development), we rebuilt v2 on Next.js 16.3.3, Python FastAPI (12 router groups), and SQLite WAL. We paired a [property ERP ledger](/solutions/property-management-erp) with [bilingual contract signing](/solutions/bilingual-contract-signing) and a path-confined file vault.',
    result:
      'Staff in Muscat now add multi-unit buildings in one pass and track 14-day lease overdue states. They issue 5% Oman VAT TaxInvoice rows to 0.001 OMR precision, render EN/AR Puppeteer PDFs, and export SheetJS (.xlsx) owner statements with $0 per-unit SaaS fees.',
    beforeDayCopy: {
      title: 'Spreadsheet bottlenecks before our bilingual property management ERP',
      paragraphs: [
        'Real estate teams in Muscat run recurring rent rolls beside milestone unit sales. When staff track units in sheets and type Arabic and English contracts in Word, one typo in a Civil ID, CR number, or baisa figure breaks receipts and owner statements.',
        'Staff also collect iPhone .heic scans of passports, labour cards, and deeds. Those files must stay behind logged-in sessions instead of open folders. Putting all 12 domains into one owned bilingual property management ERP stopped double typing and per-unit fees.',
      ],
    },
    saasComparison: {
      title: 'Why build an owned bilingual property management ERP instead of per-unit SaaS',
      columns: ['ERP capability.', 'Western per-unit SaaS.', 'Owned Telal v2 FastAPI & SQLite WAL build.'],
      rows: [
        [
          'Language & layout.',
          'English-only LTR screens and external Word templates.',
          'Native EN/AR toggle with dynamic dir="rtl" / dir="ltr" and numberToArabicWords() legal text.',
        ],
        [
          'Currency & Oman VAT.',
          '2-decimal USD/EUR defaults and manual tax workarounds.',
          'Exact 3-decimal OMR (0.001 baisa) math, commission splits, and 5% VAT INV-YYXXXX TaxInvoice rows.',
        ],
        [
          'Contract workflows.',
          'Generic rental forms with no installment sale wizard.',
          '5-section RentalContractDialog plus 7-section SaleContractDialog rendered via Puppeteer PDF.',
        ],
        [
          'Database & file vault.',
          'Recurring per-unit cloud fees and vendor lock-in.',
          'Single-VPS SQLite WAL engine plus a path-confined 25 MB nosniff vault allowlisting .heic/.heif.',
        ],
      ],
    },
    metrics: [
      {
        value: 12,
        shortLabel: 'API Router Groups.',
        delta: 'FastAPI + SQLite WAL.',
        label: 'Core /api/v1/ ERP modules spanning properties, leases, contracts, VAT accounts, storage, and reports.',
      },
      {
        value: 3,
        suffix: '-Dec',
        shortLabel: 'OMR Baisa Math.',
        delta: '0.001 OMR precision.',
        label: 'Three-decimal Omani Rial (1,000 baisa = 1.000 OMR) formatting and Arabic legal word conversion.',
      },
      {
        value: 5,
        suffix: '%',
        shortLabel: 'Oman VAT Ledger.',
        delta: 'INV-YYXXXX invoices.',
        label: 'Automated 5% Oman VAT TaxInvoice calculation with net-before-tax, VAT, and soft-cancel audit trails.',
      },
      {
        value: 25,
        suffix: ' MB',
        shortLabel: 'Hardened File Vault.',
        delta: '.heic/.heif + nosniff.',
        label: 'Path-confined authenticated document vault blocking .svg, .html, and .js script uploads.',
      },
    ],
    stack: [
      'Next.js 16.3.3 & React 19.2.8',
      'TypeScript 5 & EN/AR RTL',
      'Python FastAPI & SQLAlchemy 2.0',
      'SQLite WAL (PRAGMA journal_mode=WAL)',
      'Puppeteer Core HTML-to-PDF',
      'SheetJS (.xlsx) & jsPDF Exports',
      'Resend Bilingual Emails',
      'HS256 HttpOnly JWT & Hardened Vault',
    ],
    heroVisual: {
      src: '/diagrams/case-study-telal-architecture.svg',
      alt: 'Telal Al-Bidaya v2 bilingual property management ERP architecture on FastAPI and SQLite WAL',
      width: 1200,
      height: 675,
      captionTitle: 'Telal Al-Bidaya v2 · Internal ERP',
      status: 'Internal Production',
      nodes: [
        { code: 'RTL', title: 'EN/AR Bilingual UI', meta: 'Next.js 16.3.3 · dir="rtl"/"ltr"' },
        { code: 'WAL', title: 'FastAPI + SQLite WAL', meta: '12 router groups · foreign_keys=ON' },
        { code: 'OMR', title: '3-Dec OMR & 5% VAT', meta: '0.001 baisa · INV-YYXXXX ledger' },
        { code: 'PDF', title: '5 & 7-Section Wizards', meta: 'Puppeteer PDF · Arabic words' },
      ],
    },
    showcaseScreens: [
      {
        id: 'erp-architecture',
        label: 'v2 Architecture',
        route: 'Next.js 16.3.3 · FastAPI · SQLite WAL',
        src: '/diagrams/case-study-telal-architecture.svg',
        alt: 'Telal Al-Bidaya v2 bilingual property management ERP architecture on FastAPI and SQLite WAL',
        caption: '12 FastAPI router groups and SQLite WAL persistence backing English and Arabic RTL staff views.',
        width: 1200,
        height: 675,
      },
      {
        id: 'omr-vat-ledger',
        label: 'OMR & 5% VAT',
        route: 'models/transaction.py · INV-YYXXXX',
        src: '/diagrams/case-study-telal-omr-vat-ledger.svg',
        alt: '3-decimal OMR baisa accounting ledger, owner commission settlements, and 5% Oman VAT TaxInvoice flow',
        caption: '0.001 OMR precision, landlord commission splits, 5% VAT TaxInvoice generation, and soft-cancel audit rules.',
        width: 1200,
        height: 675,
      },
      {
        id: 'bilingual-contracts',
        label: 'EN/AR Contracts',
        route: 'RentalContractDialog · SaleContractDialog',
        src: '/diagrams/case-study-telal-bilingual-contracts.svg',
        alt: '5-section RentalContractDialog and 7-section SaleContractDialog installment wizard with Puppeteer PDF output',
        caption: '5-section rental and 7-section installment sale wizards with numberToArabicWords() and Puppeteer PDFs.',
        width: 1200,
        height: 675,
      },
      {
        id: 'storage-lease-ops',
        label: 'Leases & Vault',
        route: 'rentals.py · /api/v1/storage',
        src: '/diagrams/case-study-telal-storage-lease-ops.svg',
        alt: 'Bulk building registration, 14-day lease overdue state machine, and 25 MB nosniff storage vault diagram',
        caption: 'Bulk building creation, 14-day overdue tracking, and a 25 MB vault allowlisting .heic/.heif uploads.',
        width: 1200,
        height: 675,
      },
    ],
    pillars: [
      {
        id: 'fastapi-sqlite-wal',
        kicker: 'Pillar 01 · Single-Tenant ERP Core.',
        title: 'Next.js 16.3.3, FastAPI & SQLite WAL Across 12 Modules.',
        summary:
          'We rebuilt the active v2 platform from an earlier prototype onto a lean Python FastAPI and [SQLite WAL](https://www.sqlite.org/wal.html) core tailored for internal Muscat staff.',
        highlights: [
          'database.py#L28-L37 pins relative SQLite paths to BASE_DIR with a 30-second busy timeout and enforces PRAGMA journal_mode=WAL, PRAGMA synchronous=NORMAL, and PRAGMA foreign_keys=ON on every connection.',
          'Twelve /api/v1/ router groups power auth, dashboard, projects, owners, storage, documents, properties, customers, rentals, transactions, contracts, and reports.',
          'Sequential helpers (commit_with_code_retry) issue collision-safe codes: PRP-YYXXXX, RNT-YYXXXX, TRX-YYXXXX, INV-YYXXXX, RNT-YYYY-XXXX, and SLE-YYYY-XXXX.',
          'POST /api/v1/properties/register-building (Register Building) creates an entire multi-floor building and auto-generates individual unit records across Villa, Apartment, Shop, Office, and Land types.',
        ],
        guardrailNote:
          'Architecture honesty: active v2 runs SQLite WAL as an auth-gated internal ERP (middleware.ts redirects unauthenticated traffic to /login). It has no public SEO site and no maintenance-ticket queue—only a Property.maintenance text field and a "maintenance" expense category.',
      },
      {
        id: 'omr-vat-accounting',
        kicker: 'Pillar 02 · GCC Precision Finance.',
        title: '3-Decimal OMR Baisa Math, Owner Settlements & 5% Oman VAT.',
        summary:
          'Every sum respects Oman’s 1,000-baisa currency format and keeps a permanent audit trail.',
        highlights: [
          'Computes exact 3-decimal OMR (0.001 OMR) amounts across rent rolls, JSON misc_items bills, cash/card/bank/cheque receipts, and 6-month Recharts cash-flow views.',
          'Owner payout rows apply each landlord’s commission_rate, compute commission_amount and net_amount, and link straight to owner_id and property_id.',
          'Taxable rows issue sequential INV-YYXXXX 5% Oman VAT TaxInvoice records. Each invoice stores tax_rate (5.0%), net_before_tax, vat_amount, net_after_tax, owner_tax_no, and tenant_tax_no.',
          'Voiding a mistake never deletes the row. It sets status = "cancelled", stamps cancelled_at, requires a typed cancel_reason, and removes the row from active totals.',
        ],
      },
      {
        id: 'bilingual-pdf-wizards',
        kicker: 'Pillar 03 · Bilingual Legal Documents.',
        title: '5-Section Rental Wizard vs 7-Section Installment Sale Wizard.',
        summary:
          'Staff fill out English and Arabic ([W3C RTL](https://www.w3.org/International/questions/qa-html-dir)) forms once and render clean PDFs via Puppeteer Core.',
        highlights: [
          'The 5-section RentalContractDialog (RNT-YYYY-XXXX) records Landlord CR/PO Box/Civil ID, Tenant Passport/Labour Card/Sponsor, unit details, lease timing, and party signatures.',
          'The 7-section SaleContractDialog (SLE-YYYY-XXXX) covers subtype and project, seller, buyer, Wilaya/Governorate/Phase/Plot, financial totals, dynamic SaleContractInstallment rows, and construction dates plus signatory names and attestation details.',
          'src/lib/arabicWords.ts (numberToArabicWords) turns OMR integers and 0–999 baisa decimals into Arabic legal words as staff type price, deposit, balance, or milestone sums.',
          'Puppeteer routes (/api/generate-rental-pdf and /api/generate-sale-pdf) render bilingual PDFs. Resend routes (/api/send-contract-email and /api/send-reminder-email) send EN/AR notices.',
        ],
      },
      {
        id: 'storage-lease-security',
        kicker: 'Pillar 04 · Lease State & File Vault Hardening.',
        title: '14-Day Overdue Engine, 4-in-1 Reports & Path-Confined Storage.',
        summary:
          'Daily lease checks keep rent follow-ups on track while strict file rules guard Civil IDs, passports, and deeds per [OWASP upload guidelines](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).',
        highlights: [
          '_calculate_rental_status() in rentals.py sorts leases into paid (paid_until >= today), pending (<= 14 days late), overdue (> 14 days late), or terminated. Creating a lease marks the unit Rented.',
          '/api/v1/storage streams uploads in 1 MB chunks up to a 25 MB cap with atomic file swap and Path.is_relative_to(upload_root) path confinement.',
          'The vault allowlists iPhone .heic and .heif scans as-is (zero server HEIC-to-JPEG transcoding) alongside PDFs, images, and Office docs.',
          'Blocks .svg, .html, .js, php, and executable MIME types, sends X-Content-Type-Options: nosniff behind HS256 HttpOnly JWT cookies (15m/7d, 10 req/60s login cap), and exports SheetJS (.xlsx) reports.',
        ],
      },
    ],
    gallery: [
      {
        id: 'telal-omr-vat-diagram',
        src: '/diagrams/case-study-telal-omr-vat-ledger.svg',
        alt: 'Diagram of Telal Al-Bidaya 3-decimal OMR ledger, landlord commission payouts, and 5% Oman VAT TaxInvoice',
        caption: '3-decimal OMR (0.001 baisa) transaction engine with landlord commission splits, 5% Oman VAT TaxInvoice numbering, and mandatory cancel_reason audit logs.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-contracts-diagram',
        src: '/diagrams/case-study-telal-bilingual-contracts.svg',
        alt: 'Diagram comparing the 5-section RentalContractDialog and 7-section SaleContractDialog installment wizard',
        caption: 'Side-by-side breakdown of the 5-section RentalContractDialog and 7-section SaleContractDialog with numberToArabicWords() and Puppeteer PDF output.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-storage-ops-diagram',
        src: '/diagrams/case-study-telal-storage-lease-ops.svg',
        alt: 'Diagram of bulk building registration, 14-day lease overdue tracking, and 25 MB hardened file storage vault',
        caption: 'Bulk multi-floor unit creation, 14-day overdue rent state evaluation, and the 25 MB nosniff file vault allowlisting .heic/.heif uploads.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-system-arch-diagram',
        src: '/diagrams/case-study-telal-architecture.svg',
        alt: 'System diagram of Telal Al-Bidaya Next.js 16.3.3, 12 FastAPI router groups, and SQLite WAL database',
        caption: 'End-to-end v2 stack uniting Next.js 16.3.3 EN/AR RTL screens, 12 FastAPI router groups, SQLite WAL, and 4-in-1 executive reporting.',
        width: 1200,
        height: 675,
      },
    ],
    nextStepsBacklog: [
      'Add granular role scopes if Telal expands beyond a unified internal admin team to external accountants or building supervisors.',
      'Introduce optional scoped owner or tenant read-only portals—built on our [customer self-service portal](/solutions/customer-self-service-portal) pattern—once external access is requested.',
      'Add automated off-site encrypted backups of telal.db WAL snapshots alongside document vault archives.',
    ],
    idealFor: [
      'GCC real estate developers and property managers handling 3-decimal currencies (OMR, BHD, KWD) and local VAT.',
      'Portfolios outgrowing Excel rent rolls — see our [spreadsheet to custom CRM](/solutions/spreadsheet-to-custom-crm) migration approach.',
      'Leasing and off-plan sales teams needing Arabic/English RTL contracts with automatic legal amount-in-words math.',
      'Operations leaders wanting zero per-unit SaaS fees and full custody of sensitive tenant ID and deed vaults.',
    ],
    faqs: [
      {
        question: 'Why does Telal Al-Bidaya v2 use SQLite WAL instead of a multi-node database cluster?',
        answer:
          'Telal v2 is an internal staff ERP deployed on a single VPS. Enabling PRAGMA journal_mode=WAL, synchronous=NORMAL, and foreign_keys=ON in SQLite gives fast concurrent reads during rent writes, simple single-file backups, and zero database server overhead—while SQLAlchemy 2.0 keeps future SQL migration straightforward.',
      },
      {
        question: 'How do the 5-section rental dialog and 7-section sale contract wizard differ?',
        answer:
          'RentalContractDialog (5 sections) captures Landlord CR/Civil ID, Tenant Passport/Labour Card/Sponsor, unit details, lease frequency, and signatures for recurring leases. SaleContractDialog (7 sections) adds project subtypes, Wilaya/plot data, total/deposit/remaining OMR in Arabic words, dynamic SaleContractInstallment rows, and construction dates with signatory and attestation details.',
      },
      {
        question: 'How does the ERP handle 3-decimal OMR amounts and 5% Oman VAT?',
        answer:
          'All monetary views format Omani Rial to 3 decimals (0.001 OMR = 1 baisa), and numberToArabicWords() converts both rials and baisa into Arabic legal prose. Taxable transactions generate sequential INV-YYXXXX 5% VAT TaxInvoice records tracking net_before_tax, vat_amount, and net_after_tax.',
      },
      {
        question: 'How are uploaded iPhone .heic ID scans and PDF deeds secured?',
        answer:
          '/api/v1/storage requires a valid HS256 JWT session, confines paths inside upload_root via Path.is_relative_to(), caps uploads at 25 MB, allowlists .heic and .heif directly without server transcoding, sends X-Content-Type-Options: nosniff, and blocks .svg, .html, and .js files.',
      },
      {
        question: 'Does Telal v2 include a tenant maintenance ticket portal or public property SEO?',
        answer:
          'No. We document exact code scope: v2 is an authentication-gated internal ERP with no public listing SEO and no maintenance ticketing queue. Unit repair notes live in a Property.maintenance text field, and repair bills post under the "maintenance" expense category in transactions.',
      },
      {
        question: 'How is a custom bilingual ERP scoped and priced?',
        answer:
          'Every ERP ships under a written [fixed project quote](/pricing) with milestone staging reviews and 100% source code ownership. Compare 24-month ownership against per-unit software in our [custom software vs SaaS TCO guide](/blog/custom-software-vs-off-the-shelf-saas-tco-guide).',
      },
    ],
    verificationNotes: [
      'Stack, 12 FastAPI router groups, and SQLite WAL pragmas trace to A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\core\\database.py and frontend/package.json (Next.js 16.3.3).',
      '3-decimal OMR math, 5% VAT TaxInvoice fields, 5-section RentalContractDialog, 7-section SaleContractDialog, and .heic/.heif nosniff storage rules trace to transaction.py, RentalContractDialog.tsx, SaleContractDialog.tsx, arabicWords.ts, and storage.py.',
      'Public domain linking, portal UI screenshots, internal unit/revenue counts, and client quote stay withheld pending written owner release sign-off (BLOCKED-OWNER). All 4 visuals are architecture SVG diagrams.',
    ],
    editorId: 'zeeshan-khan',
    featured: false,
    sample: false,
    published: true,
  },
  // CONFIRM: Obtain client release approval, dates, verified metrics, and screenshots before setting published: true on any snapshot below.
  {
    slug: 'al-ghawali-manpower',
    kind: 'snapshot',
    title: 'Al Ghawali Manpower: recruitment portal & bilingual SEO in Muscat',
    seoTitle: 'Al Ghawali Manpower Portal Snapshot | Projekts Vision',
    metaDescription:
      'Recruitment portal, candidate placement CRM, and bilingual search acquisition built for Al Ghawali Manpower Services in Muscat, Oman.',
    headline: 'Recruitment portal, candidate placement CRM & bilingual search acquisition in Muscat.',
    industry: 'Housemaid & Staffing Agency',
    location: 'Muscat, Oman',
    client: 'Al Ghawali Manpower Services',
    domain: 'alghawalimanpower.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['Placement CRM', 'Candidate Portal', 'Technical SEO'],
    problem:
      'Candidate onboarding files, sponsor selection requests, visa stage tracking, and bilingual search visibility in Muscat needed one web portal.',
    approach:
      'Built a recruitment web portal and candidate placement CRM paired with bilingual technical SEO structure on alghawalimanpower.com.',
    result:
      'Live in Muscat, Sultanate of Oman. Brand logo file, supported language breakdown, portal screenshots, verified metrics, and written client release sign-off remain pending owner confirmation.',
    metrics: [],
    stack: ['Candidate Portal', 'Placement CRM', 'Workflow Tracking', 'Bilingual SEO'],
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
      'Corporate guard deployment inquiries and site risk briefs across multiple cities in Pakistan needed structured SLA intake and regional organic search pages.',
    approach:
      'Built a corporate security web platform and guard-dispatch inquiry CRM paired with city-level commercial landing hubs and technical SEO on himalayasecurity.com.',
    result:
      'Live across Pakistan. Verified Search Console before/after exports, operational counts, screenshots, client quote, and written release approval remain pending owner sign-off.',
    metrics: [],
    stack: ['Web Platform', 'Lead & Dispatch CRM', 'City Landing Hubs', 'Technical SEO'],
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
      'Travel booking and multi-entry visa assistance web portal with structured document workflow CRM and destination SEO in Oman.',
    headline: 'Travel booking & multi-entry visa assistance platform with document workflow CRM and destination SEO.',
    industry: 'Travel & Visa Agency',
    location: 'Sultanate of Oman',
    client: 'Think On Trip',
    domain: 'thinkontrip.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['Visa Pipeline CRM', 'Travel Portal', 'Technical SEO'],
    problem:
      'Tourist and family visit visa document uploads, embassy stage updates, and package discovery relied on manual chat threads instead of a structured portal.',
    approach:
      'Built a travel booking and visa document-intake portal backed by embassy stage CRM tracking and destination search pages on thinkontrip.com.',
    result:
      'Live in the Sultanate of Oman. Exact automation scope details, brand logo asset, portal screenshots, verified metrics, and written client release approval remain pending owner confirmation.',
    metrics: [],
    stack: ['Travel Portal', 'Visa Pipeline CRM', 'Document Intake', 'Technical SEO'],
    featured: false,
    sample: false,
    published: false,
  },
  {
    slug: 'opulique-oman',
    kind: 'snapshot',
    title: 'Opulique Oman: mobile-first e-commerce storefront & order CRM',
    seoTitle: 'Opulique Oman E-Commerce Snapshot | Projekts Vision',
    metaDescription:
      'Mobile-first e-commerce storefront integrated with order fulfillment CRM and Product schema catalog SEO for Opulique Oman.',
    headline: 'Mobile-first e-commerce storefront integrated with order fulfillment CRM and Product schema SEO.',
    industry: 'E-Commerce & Retail CRM',
    location: 'Sultanate of Oman',
    client: 'Opulique Oman',
    clientLogoFile: 'opulique.svg',
    domain: 'opuliqueoman.com',
    services: ['web-application-development', 'search-engine-optimization'],
    tags: ['E-Commerce Store', 'Order & Buyer CRM', 'Product Schema SEO'],
    problem:
      'Mobile retail checkout in Oman needed unified order fulfillment and repeat-buyer CRM workflows alongside structured Product schema indexing.',
    approach:
      'Built a mobile-first e-commerce storefront connected to order fulfillment and buyer CRM views with structured catalog technical SEO on opuliqueoman.com.',
    result:
      'Live in the Sultanate of Oman. Ad-campaign attribution status, verified sales and Search Console exports, screenshots, client quote, and written release approval remain pending owner confirmation.',
    metrics: [],
    stack: ['E-Commerce Store', 'Order & Buyer CRM', 'Catalog Sync', 'Product Schema SEO'],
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
