import { GLITZ_RESULTS, RISE_RESULTS } from './case-results';
import type { CaseStudy } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export type CaseStudyWithMeta = CaseStudy & {
  publishedAt?: string;
  updatedAt?: string;
  author?: string;
  editorId?: string;
  claimIds?: string[];
  atAGlance?: {
    liveStatus: string;
    externalUrlLabel?: string;
    deliveredSummary: string;
  };
  whatWeBuilt?: {
    title: string;
    intro: string;
    modules: {
      audience: string;
      title: string;
      summary: string;
      bullets: string[];
      statusNote?: string;
    }[];
  };
  workflowDiagram?: {
    title: string;
    src: string;
    alt: string;
    width: number;
    height: number;
    caption: string;
    steps: { label: string; detail: string }[];
  };
  businessImpact?: {
    title: string;
    measuredTitle: string;
    measuredBullets: string[];
    enablementTitle: string;
    enablementBullets: string[];
    scopeNote: string;
  };
  ownershipCost?: {
    title: string;
    removedTitle: string;
    removedBullets: string[];
    ongoingTitle: string;
    ongoingBullets: string[];
  };
  relatedSolutions?: { slug: string; label: string }[];
  relatedTools?: { slug: string; label: string }[];
  serviceAnchors?: Record<string, string>;
};

export const CASE_STUDIES: CaseStudyWithMeta[] = [
  {
    slug: 'glitz-and-glamour-studio',
    kind: 'full',
    title: GLITZ_RESULTS.title,
    seoTitle: 'Glitz & Glamour | 314 Organic Booking Requests',
    metaDescription: 'See how Glitz generated 314 organic booking requests, registered 69 clients and replaced a $120 monthly loyalty subscription with a custom salon platform.',
    ogTitle: 'How Glitz generated 314 organic booking requests',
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
    lastReviewedAt: '2026-12-16',
    review: 'pending-sme',
    claimIds: [
      'glitz-organic-bookings',
      'glitz-subscription-cost',
    ],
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
        ref: 'glitz-organic-bookings',
        note: 'Bookings and clients dashboards, December 16, 2026. Aggregate results confirmed by Projekts.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Next.js 16.1.1, PostgreSQL, PassKit APNs, Google Wallet RS256, 7-stage (29-step) EN/ES wizard, and Kitty 2.0 AI.',
      },
      {
        type: 'screenshot',
        ref: GLITZ_RESULTS.screens[0].src,
        note: GLITZ_RESULTS.screens[0].alt,
      },
      {
        type: 'screenshot',
        ref: GLITZ_RESULTS.screens[1].src,
        note: GLITZ_RESULTS.screens[1].alt,
      },
    ],
    headline: GLITZ_RESULTS.headline,
    cardHeadline: GLITZ_RESULTS.cardHeadline,
    cardSummary: GLITZ_RESULTS.cardSummary,
    ctaTitle: 'Want more people who find your salon to book?',
    ctaDescription: 'Tell us how you take appointments today, what clients need to choose and which subscriptions you want to replace. We’ll map the first booking flow and outline a build you can price.',
    industry: 'Beauty & Salon Studio',
    location: 'San Marcos, CA (Suite 101)',
    client: 'Glitz & Glamour Studio',
    clientLogoFile: 'glitzandglamour.svg',
    domain: 'glitzandglamours.com',
    services: [
      'custom-software-development',
      'web-application-development',
      'apple-google-wallet-development',
      'mobile-app-development',
      'ai-automation',
      'search-engine-optimization',
    ],
    serviceAnchors: {
      'custom-software-development': 'Explore custom booking and business software',
      'web-application-development': 'See customer portal and web app development',
      'apple-google-wallet-development': 'Explore Apple and Google Wallet loyalty development',
      'mobile-app-development': 'Read about Expo iOS and Android companion apps',
      'ai-automation': 'Explore AI assistants with staff takeover',
      'search-engine-optimization': 'Review local and small business SEO services',
    },
    relatedSolutions: [
      { slug: 'salon-loyalty-software', label: 'Read the salon loyalty software blueprint' },
      { slug: 'bilingual-contract-signing', label: 'See bilingual event contract signing flows' },
    ],
    relatedTools: [
      { slug: 'wallet-loyalty-cost-calculator', label: 'Model Apple and Google Wallet loyalty costs' },
      { slug: 'custom-software-tco-calculator', label: 'Compare software subscriptions vs owned builds' },
    ],
    tags: [
      'Booking Platform',
      'Apple & Google Wallet',
      'AI Style Assistant',
      'Local SEO',
      'Bilingual Contracts',
      'Member Mobile App',
    ],
    atAGlance: {
      liveStatus: 'Live in daily studio use at 935 W San Marcos Blvd, Suite 101.',
      externalUrlLabel: 'Visit glitzandglamours.com',
      deliveredSummary:
        'Appointment booking site, automatic Apple and Google Wallet stamps, Kitty 2.0 vision chat with staff takeover, 7-stage (29-step) EN/ES bridal contracts, Expo app, and local SEO.',
    },
    problem:
      'Glitz & Glamour Studio paid a monthly loyalty app fee while desk staff still scanned QR codes by hand. Only 7 of 45 sitemap URLs were indexed in May 2026, and bilingual bridal forms used flat PDFs.',
    approach:
      'We unified booking, [web portals](/services/web-application-development), an Expo [mobile app](/services/mobile-app-development), and [salon loyalty software](/solutions/salon-loyalty-software) in PostgreSQL. Finished visits auto-stamp Wallet passes. [Guarded AI](/services/ai-automation) inspects style photos against live slots, and [custom software](/services/custom-software-development) runs EN/ES contracts.',
    result: '314 organic booking requests, 69 registered clients and $1,440 in annual loyalty subscription costs avoided.',
    beforeDayCopy: {
      title: 'Before: front-desk friction and low local visibility',
      paragraphs: [
        'At the San Marcos studio (Suite 101), every service runs by appointment. Before launch, desk staff juggled split tools. Guests noticed missing stamps when a busy stylist missed scanning a separate QR app at checkout.',
        'Bridal and quinceanera bookings took days over email. Staff sent flat English PDFs, texted 50% deposit math, and waited for scans. Meanwhile, only 7 of 45 sitemap URLs appeared on Google in May 2026, holding back local North County search clicks.',
      ],
    },
    whatWeBuilt: {
      title: 'What we built for salon guests and studio staff',
      intro:
        'One shared schedule and customer record powers online booking, Wallet stamps, bilingual contracts, and reception tools.',
      modules: [
        {
          audience: 'For salon guests',
          title: 'Online booking and Kitty 2.0 style assistant',
          summary:
            'Visitors browse 28 services and pick open 15-minute slots from any phone.',
          bullets: [
            'Guests upload up to 4 inspiration photos in Kitty 2.0 while 10 live database tools verify Pacific-time slots.',
            'Bridal and quinceanera clients submit event requests through a 3-step quote quiz.',
          ],
        },
        {
          audience: 'For returning members',
          title: 'Automatic Apple and Google Wallet loyalty stamps',
          summary:
            'Stamp cards sit inside Apple Wallet and Google Wallet with zero extra app downloads.',
          bullets: [
            'Completed visits award one stamp automatically across Apple Wallet, Google Wallet, web /card, and mobile with a !booking.stampAwarded guard.',
            'Members track 10th-visit rewards, birthday spins, and personal GLAM referral codes.',
          ],
        },
        {
          audience: 'For bridal clients and staff',
          title: '7-stage (29-step) bilingual EN/ES contract wizard',
          summary:
            'Event clients read terms in English or Spanish and sign on phones instead of zooming flat PDFs.',
          bullets: [
            'Four active templates (GGS-SVC-001, 002, 001ES, 002ES) walk signers across 31 clauses and 23 initial checkpoints while calculating 50% retainers.',
            'Studio countersignature saves signed PDFs to private MinIO S3 storage with audit logs.',
          ],
        },
        {
          audience: 'For studio management',
          title: 'Admin queue, human chat takeover, and Expo mobile app',
          summary:
            'Staff manage daily appointments, client intake forms, and live AI threads from one console.',
          bullets: [
            'Receptionists monitor Kitty 2.0 threads in /admin/chats and toggle isTakenOver to take over live conversations.',
            'The Expo iOS and Android member app shares booking and loyalty APIs alongside cookieless page metrics.',
          ],
          statusNote:
            'Scope honesty: Apple Sign-In and email OTP are live in mobile; native mobile Google Sign-In stays marked Coming Soon.',
        },
      ],
    },
    workflowDiagram: {
      title: 'How booking, Wallet stamps, contracts, and staff takeover work together',
      src: '/diagrams/salon-loyalty-software-workflow.svg',
      alt: 'Workflow diagram showing Glitz & Glamour guest booking, Kitty AI with staff takeover, visit completion, and automatic Apple and Google Wallet stamp updates',
      width: 1200,
      height: 675,
      caption:
        'A single PostgreSQL record links online search discovery, Kitty 2.0 booking, visit completion, and Wallet updates.',
      steps: [
        {
          label: '1. Search landing & booking',
          detail: 'Guests find San Marcos service pages and pick slots or upload style photos to Kitty 2.0.',
        },
        {
          label: '2. EN/ES event signing',
          detail: 'Event clients complete the 7-stage (29-step) wizard with 23 initials and 50% retainer math.',
        },
        {
          label: '3. Staff queue & takeover',
          detail: 'Desk staff run daily appointments and step into any AI thread in one click.',
        },
        {
          label: '4. Auto Wallet stamp',
          detail: 'Finished visits push silent Apple PassKit APNs and Google Wallet balance updates.',
        },
      ],
    },
    businessImpact: {
      title: 'What changed for the studio',
      measuredTitle: 'From local discovery to booking requests',
      measuredBullets: [
        'Organic traffic brought in 314 appointment requests. The total includes requests that were later cancelled.',
        '69 clients registered for an account with a digital loyalty card. Guests can still request appointments without signing up.',
        'The studio replaced a $120 monthly third-party loyalty plan, equivalent to $1,440 a year.',
      ],
      enablementTitle: 'A single action at the front desk',
      enablementBullets: [
        'When a client calls about an appointment, the desk can see the service, the requested time and any notes in the same record.',
        'Marking an eligible visit complete adds one stamp. Staff can check the balance without opening another loyalty tool.',
        'Clients can see their next reward on their phone and save the card to Apple Wallet or Google Wallet.',
      ],
      scopeNote: 'The booking total counts requests, including repeat bookings. The fee comparison covers the replaced subscription only. Hosting, messaging and developer costs remain separate.',
    },
    ownershipCost: {
      title: 'Ownership and ongoing cost implications',
      removedTitle: 'Removed monthly fees and manual steps',
      removedBullets: [
        'Removed the prior monthly third-party loyalty software subscription via owned PassKit and Google Wallet cards.',
        'Stopped manual desk QR scanning so guests keep stamps consistently across code, database, keys, and Search Console owned by the studio.',
      ],
      ongoingTitle: 'Remaining ongoing operating costs',
      ongoingBullets: [
        'Apple Developer Program membership ($99/yr) stays required for PassKit certificates and iOS app signing.',
        'Cloud VPS hosting, database backups, MinIO storage, and metered Kitty 2.0 AI / messaging usage remain ongoing bills.',
      ],
    },
    saasComparison: {
      title: 'Why build a custom salon platform instead of stacking separate subscriptions',
      columns: ['Area.', 'Split third-party subscriptions.', 'Owned Glitz Next.js & Wallet platform.'],
      rows: [
        [
          'Loyalty & checkout.',
          'Monthly loyalty SaaS fee plus manual QR scans at the desk.',
          'Direct Apple PassKit & Google Wallet cards auto-stamped on visit completion.',
        ],
        [
          'Bilingual contracts.',
          'Flat English PDFs chased over email and text threads.',
          '7-stage (29-step) EN/ES [product-designed](/services/product-design) wizard computing 50% retainers & archiving PDFs.',
        ],
        [
          'After-hours booking.',
          'Missed DMs or plain forms with no live slot lookup.',
          'Kitty 2.0 vision AI reads up to 4 photos, checks slots, and supports staff takeover.',
        ],
      ],
    },
    metrics: GLITZ_RESULTS.metrics,
    stack: [
      'Next.js 16.1.1 & React 19.2.3',
      'PostgreSQL & Prisma 6',
      'Apple PassKit & APNs',
      'Google Wallet REST (RS256)',
      'Expo ~54 & React Native 0.81',
      'MinIO S3 Storage',
      'Claude Vision AI (10 Tools)',
      'Technical SEO & JSON-LD',
    ],
    heroVisual: { ...GLITZ_RESULTS.screens[0], captionTitle: 'Glitz & Glamour', status: 'Demo clients' },
    showcaseScreens: GLITZ_RESULTS.screens,
    pillars: [
      {
        id: 'wallet-loyalty',
        kicker: 'Module 01 · PassKit & Google Wallet Architecture.',
        title: 'Cryptographic .pkpass Signing, APNs Push & RS256 Google JWTs.',
        summary:
          'Direct pass signing replaces third-party loyalty software while keeping idempotent stamps inside PostgreSQL.',
        highlights: [
          '[Apple PassKit](https://developer.apple.com/documentation/walletpasses) routes (/api/apple-wallet/v1/*) sign .pkpass cards via passkit-generator@^3.5.7 and push APNs updates via @parse/node-apn@^7.1.0.',
          '[Google Wallet Loyalty API](https://developers.google.com/wallet/retail/loyalty-cards) signs RS256 JWTs via jose@^6.1.3 while PATCH /api/admin/bookings enforces !booking.stampAwarded before incrementing stamps (% 10), spinAvailable, and GLAM referrals.',
        ],
      },
      {
        id: 'seo-visibility',
        kicker: 'Module 02 · Next.js 16.1.1 Indexation & Crawl Remediation.',
        title: 'URL Consolidation, Single-H1 Fixes & Structured Local Hubs.',
        summary:
          'Server metadata, canonical cleanup, and Nov 28 URL consolidation fixed May 2026 indexation gaps.',
        highlights: [
          'Live [Google URL Inspection](https://support.google.com/webmasters/answer/9012289) rose from 7/45 URLs (May 7) to 64/69 sitemap URLs indexed as of Dec 1, 2026 — see our [local SEO checklist](/blog/programmatic-local-seo-nextjs-technical-checklist).',
          'Matched 90d GSC (Sep 1 – Nov 29) hit 266 clicks and 11,851 impressions (+77.7% impressions vs prior 90d), with 80/80 single-H1 pages clean on Nov 12.',
        ],
        guardrailNote:
          'Measurement honesty: Aug 17 PageSpeed logged 7.0s mobile LCP before SSR fixes; 5 service URLs remain pending as of Dec 1.',
      },
      {
        id: 'contract-wizard',
        kicker: 'Module 03 · Bilingual Event Contract State Machine.',
        title: '7-Stage (29-Step) EN/ES Wizard with Server Retainer Math.',
        summary:
          'Structured steps and Prisma audit logs replace flat bridal PDFs with mobile signing.',
        highlights: [
          'Templates (GGS-SVC-001, 002, 001ES, 002ES) run 7 stages / 29 steps across 31 clauses and 23 SPECIAL_EVENT_INIT_IDS checks.',
          'Server routes compute 50% retainers (/api/contracts/sign/[token]/*) and archive signed PDFs to private MinIO S3.',
        ],
      },
      {
        id: 'crm-mobile',
        kicker: 'Module 04 · Guarded Vision AI & Expo Companion Stack.',
        title: 'Kitty 2.0 (4 Photos, 10 Tools, isTakenOver) & Expo Member App.',
        summary:
          'Claude tool calls inspect MinIO photos against PostgreSQL slots with one-click staff takeover.',
        highlights: [
          'Kitty 2.0 inspects up to 4 MinIO photos and runs 10 typed tools against Booking, BlockedDate, and ManualBlock tables.',
          'Staff toggle ChatConversation.isTakenOver in /admin/chats per our [AI guardrails guide](/blog/ai-workflow-automation-human-in-the-loop-guardrails); Expo (~54.0.0) member app shares APIs.',
        ],
        guardrailNote:
          'Audit note: PageTracker waits 12s or interaction; native mobile Google Sign-In remains Coming Soon.',
      },
    ],
    gallery: GLITZ_RESULTS.screens,
    nextStepsBacklog: [
      'Lower mobile LCP from the Aug 17 7.0s baseline and index the remaining 5 service URLs.',
      'Add native mobile Google Sign-In in Expo alongside Apple Sign-In and email OTP if requested.',
    ],
    idealFor: [],
    faqs: [
      {
        question: 'Do guests need an app to collect Glitz loyalty stamps?',
        answer:
          'No. Cards live in Apple Wallet and Google Wallet and update via PassKit APNs and RS256 tokens when a visit finishes.',
      },
      {
        question: 'What counts as one of the 314 bookings?',
        answer: 'Each request counts when someone submits a service and time for the desk to review. An appointment that later changes or gets cancelled still began as a request. The total can include multiple visits from one client.',
      },
      {
        question: 'What ongoing costs remain after removing the loyalty SaaS app?',
        answer:
          'Monthly loyalty SaaS fees were removed, while cloud hosting, AI and SMS usage, and the $99/yr Apple Developer membership remain separate. See our [software cost guide](/blog/how-much-does-custom-software-development-cost).',
      },
    ],
    verificationNotes: [
      'The studio’s December 16, 2026 booking and client dashboards supply the aggregate counts. Projekts confirmed the organic source of the requests.',
      'The studio saves the former monthly loyalty fee. The annual figure uses twelve payments of $120 and excludes operating costs.',
      'The example card shows two states of the same fictional account. Native Wallet passes and web cards use the same loyalty balance.',
    ],
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-16',
    editorId: 'zeeshan-khan',
    featured: true,
    sample: false,
    published: true,
  },
  {
    slug: 'rise-up-construction',
    kind: 'full',
    title: RISE_RESULTS.title,
    seoTitle: 'Rise Up Roofing | 16 Organic Google Leads in 90 Days',
    metaDescription: 'See how Rise Up got 16 roofing leads from organic Google Search in 90 days and manages 21 active deals worth over $150,000 across all sources in one CRM.',
    ogTitle: 'Rise Up Roofing | Organic leads and a $150K+ pipeline',
    author: 'umar-farooq',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'roofing and construction CRM',
    secondaryKeywords: [
      'custom roofing CRM case study',
      '15-stage enquiry to job pipeline',
      'AI roofing proposal PDF software',
      'California roofing local SEO case study',
    ],
    searchIntent: 'commercial',
    publishedAt: '2026-12-01',
    updatedAt: '2026-12-16',
    lastReviewedAt: '2026-12-16',
    review: 'pending-sme',
    claimIds: [
      'riseup-google-leads',
      'riseup-active-pipeline',
    ],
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
        ref: 'riseup-google-leads',
        note: 'Web & Marketing and active sales pipeline, December 16, 2026. Aggregate results confirmed by Projekts.',
      },
      {
        type: 'code',
        ref: 'A:\\Riseup Roofing Main Dir\\backend\\app\\api\\admin\\pipeline.py#L81-L101',
        note: '5-macro / 15-stage enquiry-to-job pipeline paired with 24h–168h SLA timers in backend/app/services/sla.py#L5-L11.',
      },
      {
        type: 'code',
        ref: 'A:\\Riseup Roofing Main Dir\\backend\\app\\core\\rbac_seed.py#L9-L78',
        note: '53 granular RBAC permissions across 17 resource keys, 3 default roles, and 30% default margin_pct clamped 5%–60% in calculator.py.',
      },
      {
        type: 'data',
        ref: 'A:\\Riseup Roofing Main Dir\\qa\\proposal-studio\\phase-10-report.md',
        note: 'Proposal Studio Phase 10 PASS across 13 scenarios and 103 Letter PDF pages, with 145 backend and 44 frontend tests passing.',
      },
      {
        type: 'screenshot',
        ref: RISE_RESULTS.screens[0].src,
        note: RISE_RESULTS.screens[0].alt,
      },
      {
        type: 'diagram',
        ref: '/diagrams/roofing-construction-crm-pipeline.svg',
        note: 'Enquiry-to-job workflow diagram connecting local search pages, estimates, contracts, and crew scheduling.',
      },
    ],
    headline: RISE_RESULTS.headline,
    cardHeadline: RISE_RESULTS.cardHeadline,
    cardSummary: RISE_RESULTS.cardSummary,
    ctaTitle: 'Where does your roofing team lose track of a lead?',
    ctaDescription: 'Show us how you assign calls, prepare estimates and pass work to the crew. We’ll identify the first handoff to fix and outline what a CRM build would involve.',
    industry: 'Construction & Roofing',
    location: 'California, USA',
    team: ['Umar Farooq', 'Zeeshan Khan', 'Christian Lavalle', 'Bilal Ahmed'],
    client: 'Rise Up Roofing & Construction',
    clientLogoFile: 'logo.svg',
    domain: 'riseuprac.com',
    services: ['custom-software-development', 'ai-automation', 'search-engine-optimization'],
    serviceAnchors: {
      'custom-software-development': 'Explore custom CRM and contractor software development',
      'ai-automation': 'See guarded AI document and estimating automation',
      'search-engine-optimization': 'Review local SEO for regional service businesses',
    },
    relatedSolutions: [
      { slug: 'roofing-construction-crm', label: 'Explore the roofing and construction CRM blueprint' },
      { slug: 'spreadsheet-to-custom-crm', label: 'See how teams move from spreadsheets to custom CRM' },
      { slug: 'crm-lead-qualification-automation', label: 'Review automated CRM enquiry routing and SLAs' },
    ],
    relatedTools: [
      { slug: 'custom-software-tco-calculator', label: 'Compare per-seat CRM fees vs owned software' },
    ],
    tags: [
      'Enquiry-to-Job CRM',
      'Proposal Studio PDF',
      'Role-Locked Margins',
      'Digital Contracts',
      'Local City SEO',
    ],
    atAGlance: {
      liveStatus: 'Live website and core CRM in production; Proposal Studio Phase 10 verified for rollout.',
      externalUrlLabel: 'Visit riseuprac.com',
      deliveredSummary:
        'Public 81-URL California roofing site, organized 15-stage enquiry-to-job CRM with automated follow-up clocks, Proposal Studio multi-page PDF quotes, 7-page e-sign contracts, and warranty portals.',
    },
    problem:
      'Roof replacements, solar detach-and-reset scopes, and ADU builds across Southern California involve long multi-step sales cycles. When enquiries, drone photos, pricing baselines, and contracts live in separate tools, follow-ups slow down and cost margins become hard to protect.',
    approach:
      'Through [custom software development](/services/custom-software-development), we connected the public Next.js website directly to a private FastAPI and PostgreSQL CRM. Leads enter an organized enquiry-to-job pipeline with automated response clocks, role-protected pricing rules, [AI-assisted proposal drafting](/services/ai-automation), and [local city search hubs](/services/search-engine-optimization).',
    result: '16 Google organic leads and 31 clicks to call in 90 days. Rise Up manages 21 active deals worth more than $150,000 across all sources.',
    beforeDayCopy: {
      title: 'Before: fragmented lead handoffs and unprotected estimate math',
      paragraphs: [
        'Roofing jobs rarely follow a straight line. A homeowner may book a drone scan first, compare tile against metal, add solar detach work, and check 60-month payment options. When call notes, roof photos, and quotes sit in separate tools, follow-ups slow down.',
        'Sharing broad admin logins also exposes wholesale material costs and profit margins. Rise Up needed one [roofing CRM workflow](/solutions/roofing-construction-crm) where web leads arrive spam-checked, response clocks stay visible, margins stay locked, and homeowners open quotes without passwords.',
      ],
    },
    whatWeBuilt: {
      title: 'What we built for homeowners and roofing staff',
      intro:
        'We separated live public site and CRM tools from gated Proposal Studio rollout items so every team works in clear stages.',
      modules: [
        {
          audience: 'Live public site & homeowner portals',
          title: 'Local city pages, ballpark check, and token portals',
          summary:
            'California homeowners find city roofing pages and open inspections or warranties online.',
          bullets: [
            'The Next.js site publishes 81 canonical pages across 32 California city hubs and 16 service verticals.',
            'Public forms use Cloudflare Turnstile spam checks before routing enquiries straight into Lead Gen.',
            'Homeowners open inspections (/inspection/[id]), quotes (/proposal/[id]), and warranties (/warranty/[id]) via private links.',
          ],
        },
        {
          audience: 'Live staff CRM pipeline',
          title: 'Organized 15-stage enquiry-to-job pipeline with response clocks',
          summary:
            'Office managers and estimators track every job across 5 clear phases and 15 stages.',
          bullets: [
            'Automated timers (24h, 48h, 72h, 48h, 168h) display green, warning, or overdue badges on cards.',
            'Field crews log 4K drone scans, thermal checks, permits, and coastal weather delays.',
            'Closing creates a 7-page digital contract with client e-signature and company countersignature.',
          ],
        },
        {
          audience: 'Protected estimating & margins',
          title: 'Role-based pricing rules that lock company margins',
          summary:
            'Sales reps build multi-material roof estimates without seeing private cost baselines.',
          bullets: [
            'Prices shingle, concrete tile, clay tile, 60-mil TPO, and standing seam metal across pitch and stories.',
            'Applies a 30% default margin (clamped 5%–60% on the server) plus 60-month payment math.',
            'Only owner and finance roles edit cost tables or view net margins.',
          ],
        },
        {
          audience: 'Proposal Studio (Phase 10 QA verified)',
          title: 'AI-assisted and manual multi-page Letter proposals',
          summary:
            'Estimators author Letter-format roofing proposals with roof photos and annotated maps.',
          bullets: [
            'Pairs optional OpenAI drafting with manual page editing and versioned price catalogs.',
            'Issued homeowner links stay locked so newer drafts never alter an accepted quote.',
            'Passed Phase 10 Estimates-only QA across 13 scenarios with 145 backend and 44 frontend tests.',
          ],
          statusNote:
            'Rollout separation: Proposal Studio passed Phase 10 QA (Estimates-only scope) and stays feature-flagged until migration rollout.',
        },
      ],
    },
    workflowDiagram: {
      title: 'How customer enquiries move through estimates, contracts, and job delivery',
      src: '/diagrams/roofing-construction-crm-pipeline.svg',
      alt: 'Workflow diagram showing Rise Up Roofing customer enquiry capture, 15-stage CRM pipeline, Proposal Studio quoting, and job dispatch',
      width: 1200,
      height: 675,
      caption:
        'Public local pages route enquiries into the 15-stage CRM, linking inspections, quotes, contracts, and crew dispatch.',
      steps: [
        {
          label: '1. City page & intake',
          detail: 'Homeowners submit spam-checked enquiries into Lead Gen with a 24-hour response clock.',
        },
        {
          label: '2. Contact & drone scan',
          detail: 'Reps claim leads within 48 hours, run 21-point drone checks, and upload roof photos.',
        },
        {
          label: '3. Quote & Proposal Studio',
          detail: 'Estimators build margin-protected quotes and Letter proposals inside the 72-hour window.',
        },
        {
          label: '4. Contract & crew job',
          detail: 'Signed 7-page contracts launch permit tracking, crew dispatch, and 30/10-year warranties.',
        },
      ],
    },
    businessImpact: {
      title: 'What the office can see after a homeowner makes contact',
      measuredTitle: 'Website inquiries over 90 days',
      measuredBullets: [
        'All 16 website leads came through organic Google Search. Homeowners could use the estimator or a contact form.',
        'The site also recorded 31 clicks on phone links. A visitor may call and send a form, so the two figures stay separate.',
        'On December 16, the CRM showed 21 active deals across all sources with a combined pipeline value above $150,000.',
      ],
      enablementTitle: 'One job history for the office and crew',
      enablementBullets: [
        'Client 360 combines the first inquiry, inspection notes and proposal history. A colleague can answer a callback without asking the homeowner to explain everything again.',
        'The job record shows who leads the crew, when work is scheduled and which milestones remain.',
        'A field update about a delayed delivery stays with the job so the office can give the homeowner an informed answer.',
      ],
      scopeNote: 'Pipeline value describes opportunities across all sources on the snapshot date. It includes work at different sales stages. Signed contracts and collected payments are separate measures.',
    },
    ownershipCost: {
      title: 'Ownership and ongoing cost implications',
      removedTitle: 'Avoided per-seat limits and tool sprawl',
      removedBullets: [
        'Avoided per-user seat fees across estimators, office managers, crew leads, and warranty staff.',
        'Removed per-document proposal surcharges by rendering Letter PDFs inside the company backend.',
        'Rise Up holds full ownership of customer data, pricing formulas, and local city pages.',
      ],
      ongoingTitle: 'Remaining ongoing operating costs',
      ongoingBullets: [
        'Cloud hosting for PostgreSQL, Redis workers, FastAPI, and MinIO photo storage stays monthly.',
        'OpenAI token usage applies when estimators use AI drafting inside Proposal Studio.',
        'Domain renewal, email delivery, and any optional SEO or ad campaigns remain separate.',
      ],
    },
    saasComparison: {
      title: 'Why build an owned roofing CRM instead of per-seat contractor templates',
      columns: ['Operational area.', 'Generic per-seat SaaS.', 'Owned Rise Up FastAPI & Next.js build.'],
      rows: [
        [
          'Pipeline & follow-ups.',
          'Fixed four-column boards with limited follow-up alerts.',
          '5-macro / 15-stage pipeline with 24h–168h SLA clocks and ok, warning, or breached badges.',
        ],
        [
          'Pricing & margin locks.',
          'Coarse admin toggles or offline spreadsheet math.',
          'Server-enforced 30% default margin (5%–60% bounds) locked behind finance and estimator roles.',
        ],
        [
          'Proposals & contracts.',
          'Per-report fees or web previews that break in print.',
          'OpenAI + Playwright Letter PDF Proposal Studio (13 QA scenarios) plus 7-page digital contracts.',
        ],
        [
          'Search lead capture.',
          'Disconnected landing pages and third-party form glue.',
          '81 canonical Next.js URLs (24,081 GSC impressions as of Oct 11, 2026) with Turnstile spam checks.',
        ],
      ],
    },
    metrics: RISE_RESULTS.metrics,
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
    heroVisual: { ...RISE_RESULTS.screens[0], captionTitle: 'Rise Up Roofing', status: 'Demo projects' },
    showcaseScreens: RISE_RESULTS.screens,
    pillars: [
      {
        id: 'pipeline-sla',
        kicker: 'Appendix 01 · Stage Mapping & SLA Enforcement.',
        title: '5-Macro / 15-Kanban Pipeline with Automated Response Clocks.',
        summary:
          'Every Kanban transition maps through STAGE_TO_MACRO (pipeline.py) with stage SLA limits enforced in sla.py.',
        highlights: [
          'Macro 01 Lead Gen (24h SLA) and Macro 02 Initial Contact (48h SLA) track claims and raise warning/breached badges.',
          'Macro 03 Site Visit (72h SLA), Macro 04 Closing (48h SLA), and Macro 05 Completion (168h SLA) guide jobs end to end.',
        ],
      },
      {
        id: 'rbac-pricing',
        kicker: 'Appendix 02 · 53 RBAC Permissions & Margin Protection.',
        title: '53 Granular RBAC Permissions Across 17 Resources & 30% Margin Math.',
        summary:
          'Every FastAPI route checks role scopes on the server per [OWASP authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) to lock margins.',
        highlights: [
          'rbac_seed.py seeds 53 granular RBAC permissions across 17 resource keys and 3 system roles (Owner, Administrator, Warranty Issuer) plus principal separation.',
          'calculator.py prices shingle, tile, TPO, and metal roofs using 30% default margin_pct (clamped 5%–60%) locked behind estimator_settings.edit and finances.view.',
        ],
      },
      {
        id: 'proposal-contracts',
        kicker: 'Appendix 03 · Proposal Studio 103-Page PDF Parity & Contracts.',
        title: 'Playwright Letter PDFs (13 Scenarios / 103 Pages), 7-Page Contracts & Warranties.',
        summary:
          'Proposal Studio combines OpenAI drafting with Playwright Letter PDF rendering verified across 103 pages in Phase 10 QA.',
        highlights: [
          'Phase 10 QA (qa/proposal-studio/phase-10-report.md) verified 13 scenarios across 103 Letter PDF pages plus 145 backend and 44 frontend tests.',
          'Token portals (/inspection/[id], /proposal/[id], /warranty/[id])—like our [customer portals](/solutions/customer-self-service-portal)—pair with 7-page e-sign contracts.',
        ],
        guardrailNote:
          'Scope boundary: Proposal Studio Phase 10 QA verified Estimates-only scope and stays gated until migration rollout.',
      },
      {
        id: 'local-seo-field',
        kicker: 'Appendix 04 · 81-URL Sitemap, Security & Field Ops.',
        title: 'Next.js 16.3.3 Sitemap, Turnstile Spam Shield & Field Safety.',
        summary:
          'The public Next.js frontend routes California search demand into FastAPI with CSP, CSRF, and Turnstile protections.',
        highlights: [
          'website/app/sitemap.ts lists 81 canonical URLs (32 city hubs, 16 services, 13 static pages, 9 guides, 11 projects; /careers/[slug] noIndex).',
          'Oct 11 [Search Console export](https://support.google.com/webmasters/answer/7576553) logged 68 clicks and 24,081 impressions; field.py tracks 4K drone, FLIR, and Tramex checks.',
        ],
      },
    ],
    gallery: RISE_RESULTS.screens,
    nextStepsBacklog: [
      'Improve click-through rates on commercial (3,910 impr) and industrial roofing (3,601 impr) pages.',
      'Complete production database migration so Proposal Studio creation can turn on for all estimators.',
    ],
    idealFor: [],
    faqs: [
      {
        question: 'Does the $150K+ pipeline come from those 16 leads?',
        answer: 'The 16 leads measure organic Google inquiries received over 90 days. The $150K+ figure covers all 21 active deals in the CRM on December 16, 2026, regardless of source or when the inquiry arrived.',
      },
      {
        question: 'How does the 15-stage enquiry-to-job pipeline keep roofing leads from stalling?',
        answer:
          'Every stage maps to one of five macro phases in pipeline.py with sla.py timers (24h, 48h, 72h, 48h, 168h) showing live ok, warning, or breached badges.',
      },
      {
        question: 'How does Rise Up protect company profit margins when reps build estimates?',
        answer:
          'calculator.py applies a 30% default margin (clamped 5%–60%). Reps create quotes while only estimator_settings.edit and finances.view roles edit cost tables or view margins.',
      },
      {
        question: 'How was Proposal Studio PDF formatting tested before release?',
        answer:
          'Phase 10 QA (Nov 30, 2026) verified Playwright Letter PDFs across 13 scenarios and 103 pages alongside 145 backend and 44 frontend tests.',
      },
      {
        question: 'Do homeowners need a login password to view roof photos or sign contracts?',
        answer:
          'No. Homeowners open unique token links for /inspection/[id], /proposal/[id], 7-page digital contracts, and /warranty/[id], and accepted quotes stay locked.',
      },
    ],
    verificationNotes: [
      'Projekts confirmed the acquisition channel for the 16 website leads in the 90-day Web & Marketing report. Phone clicks measure intent to call.',
      'The seven-column dashboard summarizes a more detailed 15-stage workflow. Five columns contained active deals on December 16, 2026.',
      'Projekts supplied the combined value of the active pipeline. Customer names, addresses, and individual job amounts in the walkthrough are fictional.',
    ],
    editorId: 'umar-farooq',
    featured: false,
    sample: false,
    published: true,
  },
  {
    slug: 'telal-al-bidaya',
    kind: 'full',
    title: 'Bringing property contracts, rental records and invoicing into one business system.',
    seoTitle: 'Telal Al-Bidaya: Bilingual Property ERP & 5% VAT',
    metaDescription:
      'See how Telal Al-Bidaya in Muscat moved rental records, bilingual EN/AR contracts, 0.001 OMR ledgers, and 5% VAT invoicing into one owned system.',
    ogTitle: 'Telal Al-Bidaya: EN/AR Property ERP, OMR Ledgers & 5% VAT',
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
    updatedAt: '2026-12-03',
    lastReviewedAt: '2026-12-03',
    review: 'pending-sme',
    claimIds: [
      'telal-v2-fastapi-sqlite',
      'telal-en-ar-rtl-omr-vat',
      'telal-puppeteer-pdf-contracts',
    ],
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
        type: 'screenshot',
        ref: '/case-studies/telal/showcase-bilingual-hero.webp',
        note: 'Sanitized EN/AR RTL Telal Al-Bidaya v2 showcase interface rendered with synthetic demo records (zero live tenant PII).',
      },
      {
        type: 'diagram',
        ref: '/diagrams/case-study-telal-architecture.svg',
        note: 'Sanitized 1200x675 architecture and workflow SVG diagrams documenting v2 modules without exposing internal tenant records.',
      },
    ],
    headline:
      'Telal Al-Bidaya in Muscat moved away from spreadsheets and Word templates into one English and Arabic property system. Staff set up multi-unit buildings fast, track rent due dates, generate bilingual rental and sale PDFs, and run 0.001 OMR ledgers with 5% VAT invoice math.',
    cardHeadline:
      'Bilingual EN/AR RTL property ERP, 3-decimal OMR ledger, 5% Oman VAT & Puppeteer PDF contracts.',
    cardSummary:
      'Internal Muscat property ERP on Next.js, FastAPI, and SQLite WAL with 5-section rental and 7-section sale contract tools, 5% VAT invoice math, and a secure file vault.',
    industry: 'Property Management ERP',
    location: 'Muscat, Sultanate of Oman',
    team: ['Zeeshan Khan', 'Umar Farooq'],
    client: 'Telal Al-Bidaya',
    clientLogoFile: 'telalalbidaya.svg',
    services: ['custom-software-development', 'web-application-development'],
    serviceAnchors: {
      'custom-software-development': 'Explore custom business ERP and ledger software',
      'web-application-development': 'See bilingual web portal and internal tool development',
    },
    relatedSolutions: [
      { slug: 'property-management-erp', label: 'Read the property management ERP blueprint' },
      { slug: 'bilingual-contract-signing', label: 'Explore bilingual EN/AR contract workflows' },
    ],
    relatedTools: [
      { slug: 'custom-software-tco-calculator', label: 'Model per-unit SaaS fees vs owned ERP software' },
    ],
    tags: [
      'Bilingual EN/AR RTL',
      'Rent & Lease Ledgers',
      '3-Decimal OMR & 5% VAT',
      'Rental & Sale PDFs',
      'Secure Document Vault',
    ],
    atAGlance: {
      liveStatus: 'Internal staff ERP in Muscat (portal link kept private pending owner sign-off).',
      deliveredSummary:
        'Bilingual EN/AR RTL portal, bulk building setup, 14-day overdue rent tracker, 5-section rental & 7-section sale PDF contracts, 0.001 OMR ledgers, 5% VAT math, and a 25 MB file vault.',
    },
    problem:
      'Running villa leases, apartment blocks, installment sales, owner payouts, and bilingual contracts in Excel and Word caused re-entry errors. Western property tools charged per unit, rounded Omani Rials to two decimals, and missed Arabic RTL layouts.',
    approach:
      'Through [custom software](/services/custom-software-development) and [web apps](/services/web-application-development), we built the v2 staff system on Next.js, FastAPI, and SQLite WAL. It joins a [property ledger](/solutions/property-management-erp) with [bilingual contract tools](/solutions/bilingual-contract-signing) and a locked file vault.',
    result:
      'Muscat staff now add whole buildings in one step and watch 14-day overdue lease flags. Built-in ledger tools run 0.001 OMR math and 5% VAT TaxInvoice records with void logs, render bilingual PDFs, and export Excel owner payouts with no per-unit fees.',
    beforeDayCopy: {
      title: 'Before: spreadsheet re-entry, Word files, and OMR rounding errors',
      paragraphs: [
        'Property teams in Muscat manage monthly rent rolls beside multi-year unit sales. When staff update spreadsheets and retype Arabic and English Word contracts by hand, one wrong digit in a Civil ID, CR number, or baisa total breaks receipts and owner statements.',
        'Staff also collect iPhone .heic scans of passports, labour cards, and deeds that must stay behind staff logins. Moving units, contracts, rent ledgers, and scans into one bilingual tool cut out double typing and per-unit fees.',
      ],
    },
    whatWeBuilt: {
      title: 'What we built for Muscat property staff and managers',
      intro:
        'Every internal screen sits behind staff login sessions so tenant IDs, leases, and owner payouts stay private.',
      modules: [
        {
          audience: 'For leasing staff',
          title: 'English & Arabic RTL workspace with bulk building setup',
          summary:
            'Staff flip cleanly between English and Arabic RTL views across units, tenants, owners, and leases.',
          bullets: [
            'The Register Building form adds a whole multi-floor block and creates individual units in one step.',
            'Leases sort into paid, pending (up to 14 days), overdue (past 14 days), and ended states.',
            'Staff send one-click bilingual rent reminder emails via Resend or open WhatsApp notice links.',
          ],
        },
        {
          audience: 'For contract prep',
          title: '5-section rental and 7-section installment sale PDF tools',
          summary:
            'Staff enter tenant, buyer, and unit fields once to create clean English and Arabic PDF contracts.',
          bullets: [
            'The 5-section rental dialog (RNT-YYYY-XXXX) records landlord CR/Civil ID, tenant IDs, unit terms, and signatures.',
            'The 7-section sale dialog (SLE-YYYY-XXXX) tracks Wilaya/plot data, installment rows, and witness fields.',
            'Built-in Arabic text math converts OMR rial and baisa totals into Arabic words automatically.',
          ],
        },
        {
          audience: 'For accounts & payouts',
          title: '0.001 OMR ledgers, owner payouts, and 5% VAT invoice math',
          summary:
            'Ledger tools handle 3-decimal OMR sums and keep permanent audit logs for every change.',
          bullets: [
            'Built-in invoice rules compute owner commission splits and 5% Oman VAT TaxInvoice (INV-YYXXXX) totals.',
            'Voiding a mistake keeps the row with a required reason and drops it from active sums.',
            'Period reports export occupancy, building income, unit status, and expiring leases to Excel (.xlsx) and PDF.',
          ],
          statusNote:
            'Scope note: 5% VAT and TaxInvoice math are built software tools, not tax or legal compliance advice.',
        },
        {
          audience: 'For tenant & deed files',
          title: 'Locked 25 MB file vault supporting iPhone .heic scans',
          summary:
            'ID scans, sponsor cards, and deeds sit inside a path-locked vault open only to logged-in staff.',
          bullets: [
            'Takes iPhone .heic and .heif photos directly alongside PDFs, images, and Office files up to 25 MB.',
            'Blocks script files like .svg, .html, and .js while forcing safe file headers.',
            'Every staff route checks login cookies with rate limits on sign-in calls.',
          ],
        },
      ],
    },
    workflowDiagram: {
      title: 'How building setup, bilingual contracts, rent tracking, and VAT math connect',
      src: '/diagrams/property-management-erp-ledger.svg',
      alt: 'Workflow diagram showing Telal Al-Bidaya building setup, 5-section rental and 7-section sale contracts, 0.001 OMR rent ledger, and 5% VAT invoicing',
      width: 1200,
      height: 675,
      caption:
        'Clean workflow showing how Muscat staff run buildings, leases, bilingual PDFs, and 0.001 OMR ledgers in one tool.',
      steps: [
        {
          label: '1. Add building & units',
          detail: 'Staff set up multi-unit buildings in one pass and attach owner fee rates and ID scans.',
        },
        {
          label: '2. Create EN/AR PDF contract',
          detail: 'Staff fill the 5-section rental or 7-section sale form with Arabic words and Puppeteer PDF output.',
        },
        {
          label: '3. Track rent & due dates',
          detail: 'New leases mark units rented and flag paid, 14-day pending, and overdue rent with alerts.',
        },
        {
          label: '4. Log 0.001 OMR & 5% VAT',
          detail: 'Payments update 3-decimal ledgers, owner payouts, void logs, and Excel/PDF reports.',
        },
      ],
    },
    businessImpact: {
      title: 'Business impact: built ERP features vs scope limits',
      measuredTitle: 'Verified built system & workflow scope',
      measuredBullets: [
        '12 FastAPI /api/v1/ modules run on SQLite WAL across properties, owners, leases, contracts, accounts, files, and reports.',
        'Money math runs to 3-decimal OMR (0.001 OMR) with Arabic word conversion and TaxInvoice (INV-YYXXXX) numbering.',
        'Both 5-section rental contracts and 7-section sale contracts output EN/AR PDFs and period Excel (.xlsx) sheets.',
        'Lease checks sort paid, <=14-day pending, >14-day overdue, and ended units cleanly.',
      ],
      enablementTitle: 'Daily operational wins for Muscat staff',
      enablementBullets: [
        'Staff type tenant, owner, and unit facts once instead of copying numbers across Excel tabs and Word files.',
        'English and Arabic RTL views let bilingual staff work in either language on the same live records.',
        'Direct iPhone .heic uploads remove manual image conversion steps at the desk.',
        'Soft-cancel logs keep clear history whenever an entry needs a fix.',
      ],
      scopeNote:
        'Privacy & scope note: Telal Al-Bidaya is a staff-only ERP with no public site or repair-ticket queue. Unit counts, revenue figures, screens, and domain links stay private pending owner sign-off.',
    },
    ownershipCost: {
      title: 'Ownership and ongoing cost implications',
      removedTitle: 'Avoided per-unit fees and manual prep',
      removedBullets: [
        'Avoided Western per-unit SaaS fees that climb as new buildings and flats are added.',
        'Removed external PDF contract add-ons and manual Arabic Word formatting workarounds.',
        'Company owns the source code, SQLite database file, and tenant document archive.',
      ],
      ongoingTitle: 'Remaining ongoing operating costs',
      ongoingBullets: [
        'Single-node Linux VPS hosting and encrypted database backups stay monthly operating tasks.',
        'Resend email notices carry metered API usage above free tiers.',
        'Future role splits or feature updates are scoped cleanly only when needed.',
      ],
    },
    saasComparison: {
      title: 'Why build an owned bilingual property ERP instead of per-unit SaaS',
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
          'Exact 3-decimal OMR (0.001 baisa) math, commission splits, and 5% VAT INV-YYXXXX TaxInvoice features.',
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
        shortLabel: 'Oman VAT Feature.',
        delta: 'INV-YYXXXX invoices.',
        label: 'Implemented 5% Oman VAT TaxInvoice calculation with net-before-tax, VAT, and soft-cancel audit trails.',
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
      src: '/case-studies/telal/showcase-bilingual-hero.webp',
      alt: 'Telal Al-Bidaya v2 bilingual English and Arabic RTL property management ERP showcase interface',
      width: 1200,
      height: 750,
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
        id: 'bilingual-overview',
        label: 'EN/AR Portal',
        route: 'Next.js 16.3.3 · dir="rtl"/"ltr"',
        src: '/case-studies/telal/showcase-bilingual-hero.webp',
        alt: 'Telal Al-Bidaya v2 bilingual English and Arabic RTL property management workspace',
        caption: 'Sanitized EN/AR RTL workspace uniting building registers, lease states, and 0.001 OMR ledgers.',
        width: 1200,
        height: 750,
      },
      {
        id: 'rent-collection',
        label: 'Rent & Leases',
        route: 'rentals.py · 14-day overdue tracker',
        src: '/case-studies/telal/dashboard-rent-collection.webp',
        alt: 'Sanitized rent collection dashboard tracking paid, 14-day pending, and overdue unit leases',
        caption: 'Lease status board sorting paid, 14-day pending, overdue, and ended units with instant reminders.',
        width: 1200,
        height: 750,
      },
      {
        id: 'bilingual-contracts',
        label: 'EN/AR Contracts',
        route: 'RentalContractDialog · SaleContractDialog',
        src: '/case-studies/telal/contracts-bilingual-wizard.webp',
        alt: 'Bilingual 5-section rental and 7-section sale contract wizard with Arabic words conversion',
        caption: '5-section rental and 7-section sale wizards converting 0.001 OMR totals into Arabic legal prose.',
        width: 1200,
        height: 750,
      },
      {
        id: 'omr-vat-ledger',
        label: 'OMR & 5% VAT',
        route: 'models/transaction.py · INV-YYXXXX',
        src: '/case-studies/telal/accounts-vat-ledger.webp',
        alt: 'Sanitized 3-decimal OMR accounting ledger with owner payout splits and 5% Oman VAT invoices',
        caption: '0.001 OMR accounting ledger tracking owner splits, 5% Oman VAT TaxInvoices, and void reasons.',
        width: 1200,
        height: 750,
      },
    ],
    gallery: [
      {
        id: 'telal-bilingual-hero',
        src: '/case-studies/telal/showcase-bilingual-hero.webp',
        alt: 'Telal Al-Bidaya v2 bilingual English and Arabic RTL property ERP overview',
        caption: 'Sanitized EN/AR RTL overview linking properties, leases, bilingual contracts, and OMR accounts.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-rent-collection',
        src: '/case-studies/telal/dashboard-rent-collection.webp',
        alt: 'Sanitized rent collection view tracking paid, 14-day pending, and overdue leases',
        caption: '14-day lease overdue tracker pairing status badges with one-click email and WhatsApp notices.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-contracts-wizard',
        src: '/case-studies/telal/contracts-bilingual-wizard.webp',
        alt: 'Bilingual 5-section rental and 7-section installment sale contract dialog with Puppeteer PDF output',
        caption: '5-section rental and 7-section sale wizards with numberToArabicWords() and Puppeteer PDF export.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-vat-ledger',
        src: '/case-studies/telal/accounts-vat-ledger.webp',
        alt: 'Sanitized 3-decimal OMR ledger with owner commission payouts and 5% VAT INV-YYXXXX invoices',
        caption: '3-decimal OMR ledger computing owner commission payouts, 5% VAT TaxInvoices, and cancel logs.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-register-building',
        src: '/case-studies/telal/properties-register-building.webp',
        alt: 'Sanitized Register Building bulk unit setup form and 25 MB document vault preview',
        caption: 'Bulk Register Building setup creating multi-floor units and linking the 25 MB .heic file vault.',
        width: 1200,
        height: 750,
      },
      {
        id: 'telal-omr-vat-diagram',
        src: '/diagrams/case-study-telal-omr-vat-ledger.svg',
        alt: '3-decimal OMR baisa accounting ledger, owner commission settlements, and 5% Oman VAT TaxInvoice diagram',
        caption: 'Architecture flow for 0.001 OMR math, landlord commission splits, and 5% VAT INV-YYXXXX invoices.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-contracts-diagram',
        src: '/diagrams/case-study-telal-bilingual-contracts.svg',
        alt: 'Diagram comparing 5-section rental and 7-section sale contract dialogs',
        caption: 'Wizard state map for 5-section rental and 7-section sale contracts with Arabic prose math.',
        width: 1200,
        height: 675,
      },
      {
        id: 'telal-system-arch-diagram',
        src: '/diagrams/case-study-telal-architecture.svg',
        alt: 'System diagram of Telal Al-Bidaya Next.js, FastAPI, and SQLite WAL stack',
        caption: 'Sanitized v2 stack uniting EN/AR RTL views, 12 FastAPI modules, and SQLite WAL storage.',
        width: 1200,
        height: 675,
      },
    ],
    pillars: [
      {
        id: 'fastapi-sqlite-wal',
        kicker: 'Appendix 01 · Single-Tenant ERP Core.',
        title: 'Next.js 16.3.3, FastAPI & SQLite WAL Across 12 Modules.',
        summary:
          'We rebuilt v2 onto Python FastAPI and [SQLite WAL](https://www.sqlite.org/wal.html) for internal Muscat staff.',
        highlights: [
          'database.py sets PRAGMA journal_mode=WAL, synchronous=NORMAL, and foreign_keys=ON across 12 /api/v1/ router groups.',
          'commit_with_code_retry issues PRP-YYXXXX, RNT-YYXXXX, TRX-YYXXXX, INV-YYXXXX, RNT-YYYY-XXXX, and SLE-YYYY-XXXX codes; register-building generates unit records in one pass.',
        ],
        guardrailNote:
          'Architecture honesty: v2 is an auth-gated internal ERP with no public SEO site and no repair-ticket queue.',
      },
      {
        id: 'omr-vat-accounting',
        kicker: 'Appendix 02 · GCC Precision Finance.',
        title: '3-Decimal OMR Baisa Math, Owner Settlements & 5% Oman VAT Feature.',
        summary:
          'Every sum respects Oman’s 1,000-baisa format and keeps permanent void logs.',
        highlights: [
          'Computes 0.001 OMR amounts, owner commission_rate splits, and sequential INV-YYXXXX 5% VAT TaxInvoice fields (software math, not tax advice).',
          'Cancelling an entry sets status = "cancelled" with a mandatory cancel_reason and excludes it from active totals.',
        ],
      },
      {
        id: 'bilingual-pdf-wizards',
        kicker: 'Appendix 03 · Bilingual Legal Documents.',
        title: '5-Section Rental Wizard vs 7-Section Installment Sale Wizard.',
        summary:
          'Staff fill English and Arabic ([W3C RTL](https://www.w3.org/International/questions/qa-html-dir)) forms once and export Puppeteer PDFs.',
        highlights: [
          'RentalContractDialog (5 sections) and SaleContractDialog (7 sections) capture CR/Civil ID, Passport, Wilaya/plot, and installment rows.',
          'numberToArabicWords() turns rials and baisa into Arabic legal prose before Puppeteer renders bilingual PDFs.',
        ],
      },
      {
        id: 'storage-lease-security',
        kicker: 'Appendix 04 · Lease State & File Vault Hardening.',
        title: '14-Day Overdue Engine, 4-in-1 Reports & Path-Confined Storage.',
        summary:
          'Lease checks track due dates while strict upload checks guard IDs per [OWASP upload rules](https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html).',
        highlights: [
          '_calculate_rental_status() sorts paid, <=14d pending, >14d overdue, and terminated leases while setting Property.status = "Rented".',
          '/api/v1/storage caps uploads at 25 MB inside upload_root, allows .heic/.heif, sends nosniff, and blocks .svg/.html/.js behind HS256 JWT cookies.',
        ],
      },
    ],
    nextStepsBacklog: [
      'Add granular role scopes if Telal expands beyond a unified internal staff team.',
      'Add automated off-site encrypted backups of telal.db WAL snapshots and document archives.',
    ],
    idealFor: [],
    faqs: [
      {
        question: 'Why does Telal Al-Bidaya v2 use SQLite WAL instead of a multi-node database cluster?',
        answer:
          'Telal v2 is an internal single-VPS ERP. SQLite WAL gives fast concurrent reads, simple file backups, and low overhead while SQLAlchemy keeps future SQL migration open.',
      },
      {
        question: 'How do the 5-section rental dialog and 7-section sale contract wizard differ?',
        answer:
          'RentalContractDialog (5 sections) covers recurring leases, while SaleContractDialog (7 sections) adds project subtypes, Wilaya/plot fields, Arabic legal totals, and installment milestones.',
      },
      {
        question: 'How does the ERP handle 3-decimal OMR amounts and 5% Oman VAT?',
        answer:
          'Values format to 0.001 OMR with Arabic legal text conversion, and taxable entries issue sequential INV-YYXXXX 5% VAT TaxInvoice records as built software features.',
      },
      {
        question: 'How are uploaded iPhone .heic ID scans and PDF deeds secured?',
        answer:
          '/api/v1/storage requires HS256 JWT login, confines paths to upload_root, caps files at 25 MB, allows .heic/.heif directly, sends nosniff, and blocks scripts.',
      },
    ],
    verificationNotes: [
      'Stack, 12 FastAPI router groups, and SQLite WAL pragmas trace to A:\\PROJEKTS\\telal\\propertymanagement-v2\\backend\\app\\core\\database.py and frontend/package.json (Next.js 16.3.3).',
      '3-decimal OMR math, 5% VAT TaxInvoice fields (software calculation features, not tax compliance assurance), 5-section RentalContractDialog, 7-section SaleContractDialog, and .heic/.heif nosniff storage rules trace to transaction.py, RentalContractDialog.tsx, SaleContractDialog.tsx, arabicWords.ts, and storage.py.',
      'Public domain linking, live tenant records, internal unit/revenue counts, and client quote stay withheld pending written owner release sign-off (BLOCKED-OWNER). Visuals show sanitized synthetic-data showcase screens and architecture SVG diagrams.',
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
    domain: undefined,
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
