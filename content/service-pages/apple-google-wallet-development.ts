import type { ServiceItem } from '../types';

export const walletDevelopmentService: ServiceItem = {
  slug: 'apple-google-wallet-development',
  title: 'Apple & Google Wallet development',
  h1: 'Apple & Google Wallet development for loyalty passes',
  seoTitle: 'Apple & Google Wallet Development — PassKit & Ledgers',
  ogTitle: 'Apple & Google Wallet Development — PassKit, RS256 & Ledgers',
  metaDescription:
    'Apple & Google Wallet development linking bookings or POS to 10-stamp .pkpass APNs and RS256 cards on owned SQL ledgers. Scope your pass build today.',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  reviewerId: 'umar-farooq',
  primaryKeyword: 'Apple & Google Wallet development',
  secondaryKeywords: [
    'Apple Wallet pass development',
    'Google Wallet loyalty card API',
    'PassKit APNs loyalty integration',
    'digital stamp card software',
    'custom loyalty pass cost',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  sources: [
    {
      label: 'Apple Developer: Apple Wallet Get Started',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Apple Developer Program membership, Pass Type IDs, and cryptographic .pkpass signing certificates.',
    },
    {
      label: 'Apple Developer: Wallet Passes Web Service Reference',
      url: 'https://developer.apple.com/documentation/walletpasses',
      claim: 'Device registration via webServiceURL, silent APNs push tokens, and updated pass fetches.',
    },
    {
      label: 'Google Wallet Developers: How Loyalty Classes and Objects Work',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work',
      claim: 'Shared LoyaltyClass templates, per-member LoyaltyObject balances, RS256 JWT save links, and REST updates.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/apple-google-wallet-development-flow.svg',
      note: 'Four-stage architecture diagram showing idempotent booking completion syncing PostgreSQL ledger balances to Apple PassKit APNs and Google Wallet RS256 REST.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Shipped 10-stamp Apple & Google Wallet pass for Glitz & Glamour Studio in San Marcos, CA.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified passkit-generator, @parse/node-apn HTTP/2 push, jose RS256 JWT signing, and !booking.stampAwarded idempotency guard in glitzandglamourmvp.',
    },
  ],
  pricingModel: 'project-plus-monthly',
  shortLine:
    'Link your booking, POS, or CRM rules to native iPhone and Android cards—with owned member ledgers and safe auto-stamps.',
  tags: ['Wallet passes', 'Loyalty ledger', 'CRM sync'],
  preview: 'phone',
  previewCaption:
    'Illustrative member card backed by a server ledger. Staff always check rewards against live server state.',
  workbenchH2:
    'Apple & Google Wallet development backed by an owned server ledger',
  painPointsHeading:
    'Signs your team needs custom Apple & Google Wallet development',
  whatWeBuildHeading:
    'What we build in an Apple & Google Wallet development project',
  useCasesHeading:
    'Where Apple & Google Wallet development replaces manual loyalty apps',
  heroScene: {
    src: '/services/apple-google-wallet-development.webp',
    alt: 'Apple Wallet and Google Wallet loyalty passes synced with a PostgreSQL member ledger on iOS and Android',
    contextLabel: 'PassKit APNs & Google REST sync',
    caption: 'Safe booking events update PostgreSQL first, then push to iPhone and Android passes.',
    width: 1200,
    height: 750,
  },
  proboRole: 'Wallet Architect',
  proboTip:
    'Keep your server database as the main source of truth. Treat every phone pass as a live read-only view.',
  contactScene: 'software',
  intro:
    'Our Apple & Google Wallet development service links your booking, POS, or CRM events to native iPhone and Android passes backed by a database you own. Buyers add cards in one tap with no app download. Safe webhooks update stamp or point counts under a fixed project quote.',
  painPoints: [
    {
      title: 'Front-desk staff skip manual QR scans.',
      detail:
        'Monthly SaaS tools still fail when busy staff must scan a second tablet app by hand at checkout. Good buyers leave with missing stamps.',
    },
    {
      title: 'Retry webhooks grant double stamps.',
      detail:
        'Booking and POS callbacks often fire twice when Wi-Fi drops. Without a strict event key and database lock, one visit can add two stamps.',
    },
    {
      title: 'Buyers ignore 60 MB loyalty app downloads.',
      detail:
        'Asking people to install an app and make a new password at the desk kills sign-ups. One tap on Save to Wallet takes three seconds.',
    },
    {
      title: 'SaaS lock-in traps member cards & keys.',
      detail:
        'If a vendor holds your Apple Pass Type ID or Google Issuer account, changing tools breaks every live pass saved on buyer phones.',
    },
  ],
  whatWeBuild: [
    'Signed Apple `.pkpass` Store Cards with [`webServiceURL` endpoints](https://developer.apple.com/documentation/walletpasses) and silent HTTP/2 APNs pushes.',
    'Google Wallet [`LoyaltyClass` and `LoyaltyObject`](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) REST sync with RS256 JWT save links.',
    'One-time booking or POS webhook handlers backed by a clean PostgreSQL member ledger.',
    'Staff redemption screens, stamp fix tools, lost-phone card links, and cert-renewal guides.',
  ],
  deliverables: [
    'Written scope covering stamp rules, rewards, refunds, staff roles, and API retry paths.',
    'Client-owned Apple Pass Type ID and Google Issuer setup with 100% source code handover.',
    'Test logs proving duplicate-event blocks, stale-card fixes, and live push updates on real phones.',
    'Runbook for annual Apple cert renewal, webhook alerts, and optional monthly care.',
  ],
  useCases: [
    {
      title: 'Auto stamps when bookings finish.',
      body:
        'Grant a stamp the moment staff mark a visit complete. No desk QR scanner and no extra app needed.',
      example:
        'Shipped for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA (Suite 101): marking a visit `COMPLETED` checks `!booking.stampAwarded`, updates the 10-stamp loop (`spinAvailable` at 10), adds `GLAM-*` referral perks, and updates both Wallets—see [salon loyalty software](/solutions/salon-loyalty-software).',
    },
    {
      title: 'VIP member & tier cards.',
      body:
        'Show live tier status, expiry dates, and perks on the lock screen while keeping reward checks on your server.',
      example:
        'See when passes beat a full app in our [Wallet loyalty cards business guide](/blog/apple-google-wallet-loyalty-cards-for-business).',
    },
    {
      title: 'POS, booking & custom CRM sync.',
      body:
        'Connect reward counts to your checkout API or [custom software build](/services/custom-software-development), with safe retries if a vendor goes down.',
      example:
        'Read the webhook rules in our [auto loyalty stamps guide](/blog/automatic-loyalty-stamps-after-appointment-completion).',
    },
    {
      title: 'One ledger across web, Wallet & app.',
      body:
        'Launch fast with Wallet cards first. A later [mobile app](/services/mobile-app-development) can read the exact same PostgreSQL ledger.',
      example:
        'On Glitz, web `/card`, Apple & Google Wallet passes, and the Expo app (`com.glitzandglamours.member`) share one database.',
    },
  ],
  comparison: {
    title: 'Managed loyalty SaaS vs custom Apple & Google Wallet development',
    intro:
      'A SaaS plan works well when basic stamp rules fit your shop. Custom code wins when auto triggers and full account control matter.',
    columns: ['Factor', 'Managed loyalty SaaS', 'Custom Wallet build'],
    rows: [
      [
        'Stamp & point rules.',
        'Fixed preset stamp or point templates.',
        'Built for your exact booking states, deposits, tiers, and referrals.',
      ],
      [
        'Key & cert control.',
        'Cards often run on the vendor’s keys.',
        'Issued under your own Apple and Google accounts.',
      ],
      [
        'Upfront vs monthly cost.',
        'Low setup fee; monthly per-shop fees grow with scale.',
        'Higher fixed build cost; low server cost plus $99/yr Apple fee.',
      ],
      [
        'Data & CRM access.',
        'Exports depend on vendor plan tiers.',
        'Full PostgreSQL ledger shared across web, CRM, and mobile.',
      ],
    ],
  },
  bodySections: [
    {
      id: 'wallet-platform-boundaries',
      h2: 'How do Apple PassKit APNs and Google Wallet REST updates differ?',
      paragraphs: [
        'Apple Wallet signs a `.pkpass` bundle with your Pass Type ID certificate and uses silent HTTP/2 APNs pushes so iPhones fetch fresh pass versions from your `webServiceURL`. Google Wallet stores a shared `LoyaltyClass` template and per-member `LoyaltyObject` records, saving via RS256 JWT links and updating balances directly over REST `PATCH`.',
        'On iOS, [Apple Wallet setup](https://developer.apple.com/wallet/get-started/) signs a `.pkpass` file with your Pass Type ID cert. When a buyer adds the pass, the iPhone sends its push token to your `webServiceURL` (`/api/apple-wallet/v1/*`). When stamps change, your server sends a silent HTTP/2 APNs ping (`@parse/node-apn`), and the iPhone pulls a fresh `.pkpass` bundle.',
        'On Android, [Google Wallet classes and objects](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) split card style (`LoyaltyClass`) from each buyer’s count (`LoyaltyObject`). Users save cards via an RS256 JWT link (`jose`), and your server pushes new counts to `walletobjects.googleapis.com` via REST `PATCH`. See our [Apple vs Google Wallet code guide](/blog/apple-wallet-vs-google-wallet-loyalty-implementation).',
      ],
    },
    {
      id: 'wallet-scope-redemption-recovery',
      h2: 'How do security, stamp recovery, and SaaS migration risks get handled?',
      paragraphs: [
        'We keep your PostgreSQL database as the sole authority for balances, using signed certificates, unique webhook idempotency keys (`!stampAwarded`), and server-side redemption checks to block double stamps or screenshot fraud. Standard barcode passes never grant unverified offline claims—staff redeem rewards against live server state before the phone card refreshes.',
        'Migrating away from a closed loyalty SaaS requires careful risk handling because passes issued on a vendor’s Pass Type ID cannot be re-signed by another provider. We plan dual-run cutovers, CSV balance reconciliation, and re-save campaigns under your own Apple and Google issuer accounts so zero members lose earned stamps.',
      ],
      h3s: [
        {
          title: 'Security & issuer key custody',
          text: 'Store `.pkpass` signing certs and Google RS256 service-account keys in encrypted server secrets under your own company accounts—never inside third-party vendor dashboards.',
        },
        {
          title: 'Migration & vendor-lock risk',
          text: 'Export historical member balances, verify stamp totals on staging, and run a staged email/SMS re-save link for passes trapped on an old SaaS vendor’s signing keys.',
        },
        {
          title: 'Duplicate-event & refund guard',
          text: 'Check unique booking or POS event keys inside one SQL transaction so retried webhooks, cancelled visits, and double taps never corrupt loyalty balances.',
        },
        {
          title: 'Certificate expiry & recovery',
          text: 'Monitor annual Apple Pass Type ID certificate dates with automated alerts; saved cards stay visible during renewal and resume silent pushes once updated.',
        },
      ],
    },
    {
      id: 'wallet-development-cost-comparison',
      h2: 'How much does Apple & Google Wallet development cost?',
      paragraphs: [
        'Illustrative Phase 1 planning bands for custom Apple and Google Wallet development run **$6,000–$15,000** for the owned PostgreSQL ledger, booking or POS webhooks, `.pkpass` APNs pipeline, Google REST sync, and staff redemption view—final price is a written fixed quote after scoping. You also pay Apple’s $99/year fee directly; Google Wallet charges zero per-pass issuer fees.',
        '**When SaaS still wins vs custom:** For a single-chair shop, a low-tier **SaaS loyalty tool** is often cheaper over 24 months once you add up initial build and hosting costs. Model setup, monthly fees, hosting, and manual staff check time in our [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator). Custom code wins when multi-chair volume, multi-location fees, or auto CRM stamps beat manual SaaS work.',
        'Test your own numbers in our free [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator) and read our [Wallet loyalty buyer guide](/blog/apple-google-wallet-loyalty-cards-for-business). You can also check [fixed quotes and monthly care](/pricing) or ask for a scope via [contact](/contact?service=apple-google-wallet-development).',
      ],
      h3s: [
        {
          title: 'Price the workflow first.',
          text: 'Check if your POS or booking app sends clean completion webhooks or needs a sync bridge.',
        },
        {
          title: 'Plan yearly cert care.',
          text: 'Name an owner for yearly Apple Pass Type ID cert renewal, webhook logs, and backups.',
        },
      ],
    },
  ],
  stack: [
    {
      name: 'Apple PassKit & HTTP/2 APNs.',
      why: 'Signs `.pkpass` files (`passkit-generator`) and pings iPhones silently when stamps change.',
    },
    {
      name: 'Google Wallet REST & RS256.',
      why: 'Issues `LoyaltyObject` passes via `jose` tokens and updates counts over Google REST APIs.',
    },
    {
      name: 'PostgreSQL master ledger.',
      why: 'Keeps one clean record of stamps, reward claims, referrals, and staff audit logs.',
    },
    {
      name: 'Client-owned issuer keys.',
      why: 'Keeps Apple Developer and Google Cloud accounts in your company name from day one.',
    },
  ],
  timeline: [
    {
      label: 'Stage 01.',
      title: 'Rules, keys & API check.',
      body: 'Lock stamp rules, set up Apple & Google accounts, and inspect POS or booking webhooks.',
    },
    {
      label: 'Stage 02.',
      title: 'Ledger & safe webhooks.',
      body: 'Build the PostgreSQL ledger, duplicate-event locks, and staff redemption tools.',
    },
    {
      label: 'Stage 03.',
      title: 'PassKit & Google sync.',
      body: 'Wire `.pkpass` signing, `webServiceURL` APNs pings, and Google REST updates.',
    },
    {
      label: 'Stage 04.',
      title: 'Phone QA & handover.',
      body: 'Test retries, refunds, and lock-screen pushes on real iPhones and Android phones.',
    },
  ],
  costDrivers: {
    title: 'What shapes Apple & Google Wallet development scope and budget',
    status: 'Illustrative $6k–$15k (+ care)',
    steps: [
      {
        code: '01',
        title: 'Reward rules.',
        detail: 'Simple 10-stamp card vs tiers, points, referrals, and refund clawbacks.',
      },
      {
        code: '02',
        title: 'Event source.',
        detail: 'Owned Next.js/PostgreSQL app vs older third-party POS webhooks.',
      },
      {
        code: '03',
        title: 'Staff check UI.',
        detail: 'One button inside your current admin panel vs a standalone scan view.',
      },
      {
        code: '04',
        title: 'Post-launch care.',
        detail: 'In-house tech team vs optional monthly monitoring and yearly cert care.',
      },
    ],
  },
  processSummary: [
    'Lock stamp rules, accounts, POS hooks, and pass checks in a written scope.',
    'Build the server ledger, duplicate locks, and Wallet sync on staging.',
    'Test retries, refunds, expired certs, and live pushes on iOS and Android.',
    'Hand over code, client-owned keys, and yearly cert renewal steps.',
  ],
  proofPillarId: 'wallet-loyalty',
  proofScreens: ['glitz-wallet-dual-passes', 'glitz-admin-bookings-stamps'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: [
    'mobile-app-development',
    'custom-software-development',
    'ai-automation',
    'web-application-development',
  ],
  relatedPostSlugs: [
    'apple-google-wallet-loyalty-cards-for-business',
    'apple-wallet-vs-google-wallet-loyalty-implementation',
    'automatic-loyalty-stamps-after-appointment-completion',
    'how-much-does-it-cost-to-build-a-mobile-app',
  ],
  faqs: [
    {
      question: 'How is Apple & Google Wallet development priced?',
      answer:
        'Illustrative Phase 1 planning bands run $6,000–$15,000 for the PostgreSQL ledger, POS or booking sync, and Apple/Google Wallet pipeline under a written fixed project quote after scoping—zero hourly billing. Optional monitoring and cert care use a monthly plan, and you pay Apple’s $99/year fee directly—see [fixed quotes and monthly plans](/pricing).',
    },
    {
      question: 'Do buyers need to install an app to use Wallet passes?',
      answer:
        'No. Apple Wallet is built into iPhones, and Google Wallet comes on Android phones. Buyers tap one link or scan one QR code to save the card in seconds.',
    },
    {
      question: 'Who owns the Apple Pass Type ID, Google account, and code?',
      answer:
        'Your company owns 100% of the Apple Developer account, Pass Type ID certs, Google Issuer console, database, and source code.',
    },
    {
      question: 'How do cards update when a customer completes a visit?',
      answer:
        'Your server updates PostgreSQL first. Next, it sends a silent HTTP/2 APNs ping so iPhones pull a fresh `.pkpass`, and it sends a REST `PATCH` to Google Wallet for Android.',
    },
    {
      question: 'How do you stop double stamps when a webhook fires twice?',
      answer:
        'Each event checks a unique key and a database flag (like `!booking.stampAwarded` in our Glitz build) inside one transaction before adding a stamp.',
    },
    {
      question: 'When is a loyalty SaaS tool better than custom code?',
      answer:
        'If a cheap SaaS tool already fits your POS and stamp rules, pick SaaS—its 24-month cost is often lower for one small shop. Custom wins when you need auto booking/CRM stamps, custom rules, or zero per-shop fees.',
    },
    {
      question: 'Does a barcode pass include tap-to-pay style NFC readers?',
      answer:
        'Standard passes use QR or PDF417 codes (or staff lookup) checked against your live server. Apple VAS and Google Smart Tap NFC need extra reader hardware and vendor approval.',
    },
    {
      question: 'What happens if our Apple Pass Type ID cert expires?',
      answer:
        'Saved cards stay visible on iPhones, but silent APNs updates pause until you renew the cert. We include expiry alerts and a clear renewal guide at handover.',
    },
  ],
  published: true,
};
