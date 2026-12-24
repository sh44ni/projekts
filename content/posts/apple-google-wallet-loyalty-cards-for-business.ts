import type { BlogPost } from '../types';

export const walletLoyaltyPost: BlogPost = {
  slug: 'apple-google-wallet-loyalty-cards-for-business',
  title: 'Apple & Google Wallet Loyalty Cards for Business: Build vs SaaS',
  seoTitle: 'Wallet Loyalty Cards for Business: Build vs SaaS Guide',
  metaDescription:
    'Compare custom vs SaaS Wallet loyalty cards for business across Apple PassKit, Google Wallet REST, 10-stamp Glitz proof, and TCO math. Plan your launch.',
  ogTitle: 'Apple & Google Wallet Loyalty Cards for Business: Build vs SaaS',
  excerpt:
    'Wallet loyalty cards for business put live stamp, point, or membership balances inside Apple Wallet and Google Wallet with zero app download. Rent a SaaS pass tool for simple counter scans, or build an owned ledger when rewards must sync from completed bookings and POS orders.',
  category: 'Mobile & AI',
  cluster: 'Wallet loyalty',
  isPillar: true,
  readingTime: '13 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  author: 'zeeshan-khan',
  reviewedBy: 'bilal-ahmed',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'Wallet loyalty cards for business',
  secondaryKeywords: [
    'Apple and Google Wallet loyalty cards',
    'digital wallet stamp cards',
    'PassKit vs Google Wallet loyalty',
    'custom loyalty pass vs SaaS',
    'Wallet loyalty cohort retention',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  image: '/blog/covers/wallet-pass-architecture.webp',
  ctaLabel: 'Scope an owned Wallet loyalty build',
  relatedServiceSlug: 'apple-google-wallet-development',
  relatedServiceSlugs: [
    'apple-google-wallet-development',
    'mobile-app-development',
    'custom-software-development',
  ],
  relatedSolutionSlug: 'salon-loyalty-software',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  sources: [
    {
      label: 'Apple Developer — Apple Wallet Get Started.',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Apple Wallet passes use signed .pkpass bundles issued under an Apple Developer Pass Type ID.',
    },
    {
      label: 'Apple Developer — Adding a Web Service to Update Passes.',
      url: 'https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes',
      claim: 'Updatable iOS passes register device push tokens and pull refreshed packages after an APNs signal.',
    },
    {
      label: 'Google for Developers — How Google Wallet Loyalty Classes and Objects Work.',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work',
      claim: 'Google Wallet separates shared LoyaltyClass configuration from per-member LoyaltyObject records.',
    },
    {
      label: 'Google for Developers — LoyaltyObject REST Reference.',
      url: 'https://developers.google.com/wallet/reference/rest/v1/loyaltyobject',
      claim: 'Member points, tier status, and barcodes live on LoyaltyObject resources mutated via REST.',
    },
    {
      label: 'W3C — Privacy Principles: Data Minimization.',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Loyalty tracking and device-visible cards should collect and expose only necessary member identifiers.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Production 10-stamp digital loyalty pass shipped for Glitz & Glamour Studio in San Marcos, CA (Suite 101).',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/apple-google-wallet-loyalty-cards-for-business-matrix.svg',
      note: 'Build vs managed SaaS vs companion app decision diagram for business Wallet loyalty programs.',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/apple-google-wallet-loyalty-cards-for-business-measurement.svg',
      note: 'Cohort funnel separating member enrolment and verified pass saves from 60-day repeat visits and redemptions.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio GSC results (266 clicks and 11,851 impressions over 90 days through Nov 29, 2026; 64/69 sitemap URLs indexed as of Dec 1, 2026) and PassKit/Google Wallet codebase evidence.',
    },
  ],
  takeaways: [
    'Wallet loyalty cards sit inside built-in iPhone and Android wallets, so buyers never stall at an app store prompt.',
    'Rented SaaS pass builders fit quick counter punch tests. Owned ledgers win when stamps must fire from bookings or POS orders.',
    'Honest retention tracking uses fixed monthly cohorts and verified device saves instead of treating button clicks as proof.',
  ],
  diagram: {
    title: 'End-to-End Business Wallet Pass Flow',
    status: 'Pillar guide',
    steps: [
      { code: '01', title: 'One-Tap Save', detail: 'Buyer saves signed pass from receipt, SMS, or booking page.' },
      { code: '02', title: 'Server Write', detail: 'Finished order or visit commits once in PostgreSQL.' },
      { code: '03', title: 'Phone Sync', detail: 'Apple APNs pull refresh and Google LoyaltyObject PATCH.' },
      { code: '04', title: 'Cohort Check', detail: 'Measure verified saves, 60-day return visits, and redemptions.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: '**Wallet loyalty cards for business** put live stamps, points, or credits inside Apple Wallet and Google Wallet. Buyers add a card with zero app download. Rent a SaaS pass builder for quick counter scans. Build an owned ledger when bookings or POS orders must sync rewards automatically.',
    },
    {
      type: 'p',
      text: 'Paper cards get lost in pockets. Single-store apps stall at checkout. Few buyers pause at the register to search an app store. Even fewer wait on cell data or pick a password for one stamp. Built-in phone wallets drop that wall. One tap puts your card beside payment cards. Your brand stays visible on the lock screen every day. From our [Apple & Google Wallet development](/services/apple-google-wallet-development) and [mobile app development](/services/mobile-app-development) work, this guide covers both APIs, build-vs-buy math, shipped proof, and honest cohort tracking.',
    },
    {
      type: 'h2',
      id: 'how-wallet-loyalty-cards-work',
      text: 'How Wallet loyalty cards for business work on iPhone and Android',
    },
    {
      type: 'p',
      text: 'On iOS, [Apple Wallet docs](https://developer.apple.com/wallet/get-started/) define each pass as a signed `.pkpass` ZIP archive. It holds `pass.json`, card art, file hashes, and a Pass Type ID signature. After a stamp change, your server sends a silent HTTP/2 APNs push. The iPhone then calls your [PassKit update service](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) to pull the fresh file.',
    },
    {
      type: 'p',
      text: 'On Android, [Google Wallet docs](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) skip file downloads completely. Shared branding lives in a `LoyaltyClass`. Each member balance lives in a [`LoyaltyObject`](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject). Buyers save the pass through a server-signed `RS256` JWT link. Your backend then sends REST `PATCH` updates straight to Google.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'One rule keeps both wallets honest.',
      text: 'Your server database holds the sole truth for reward balances and projects updates to iOS, Android, and your web `/card` backup.',
    },
    {
      type: 'p',
      text: 'For route contracts, `PUT` vs `PATCH` traps, and cert renewal, read [Apple Wallet vs Google Wallet loyalty implementation](/blog/apple-wallet-vs-google-wallet-loyalty-implementation).',
    },
    {
      type: 'h2',
      id: 'build-vs-saas-comparison',
      text: 'Build vs SaaS comparison for Wallet loyalty cards for business',
    },
    {
      type: 'p',
      text: 'No-code pass SaaS tools cost $29 to $199 per shop each month. They fit solo counters testing a basic punch card with zero API work. They break down once bookings, deposits, or POS triggers must update passes on their own. Manual tablet scans slow down peak rush lines. Monthly seat and SMS fees also climb every year. Meanwhile, the vendor keeps control of your pass templates and signing keys.',
    },
    {
      type: 'image',
      src: '/diagrams/apple-google-wallet-loyalty-cards-for-business-matrix.svg',
      alt: 'Decision matrix comparing managed SaaS, custom Wallet loyalty cards for business, and companion apps',
      caption: 'Three paths: rented QR SaaS, owned Wallet passes synced to POS/bookings, and companion apps.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Paper cards vs rented Wallet SaaS vs owned Wallet builds vs native apps.',
      columns: ['Criteria', 'Paper / QR', 'Rented SaaS', 'Owned Wallet + /card', 'Loyalty app'],
      rows: [
        ['Sign-up', 'Instant; easily lost', '1-tap web form', '1-tap inside checkout', 'Slow store install'],
        ['Desk work', 'Ink; no log', 'Manual tablet scan', 'Auto from POS/booking', 'Open app at till'],
        ['Rules', 'None', 'Fixed templates', 'Stamps, tiers, spins, refs', 'Full; high UI upkeep'],
        ['Custody', 'No list', 'Vendor holds certs', 'You own keys & code', 'You own store & code'],
        ['24-mo cost', 'Print + loss', 'Monthly + SMS fees', 'Fixed + $99/yr + host', 'Highest build & OS'],
      ],
    },
    {
      type: 'p',
      text: 'Model your break-even with the [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator).',
    },
    {
      type: 'h2',
      id: 'five-business-pass-formats',
      text: 'Five useful pass formats beyond basic punch cards',
    },
    {
      type: 'ol',
      items: [
        '**Visit stamp cards:** Salons, nail bars, barbers, med-spas, and car washes with steady margins.',
        '**Spend points & VIP tiers:** Clinics and dining groups where tickets swing from $30 to $400.',
        '**Monthly club passes:** Prepaid 2- or 4-visit plans showing remaining credits on the lock screen.',
        '**Prepaid bundles & gift cards:** Live balances replacing paper slips after each visit.',
        '**Referral & event cards:** Personal referral codes next to arrival times and map links.',
      ],
    },
    {
      type: 'h2',
      id: 'linking-bookings-and-pos-to-wallet-updates',
      text: 'Linking bookings and POS orders to automatic lock-screen updates',
    },
    {
      type: 'p',
      text: 'Webhook retries and edited bookings double-award stamps without database locks. Staff often reopen a finished visit to edit notes, then mark it done again. Wrap every earn and redeem write inside one ACID SQL transaction. Key that write by `(booking_id, event_kind)`. Queue APNs and Google REST calls after commit. Record refunds as signed reversal rows instead of deleting history. Read [automatic loyalty stamps after appointment completion](/blog/automatic-loyalty-stamps-after-appointment-completion) for the retry worker design.',
    },
    {
      type: 'code',
      lang: 'sql',
      caption: 'Idempotent PostgreSQL stamp guard blocking duplicate webhook or double-click awards.',
      code: `CREATE TABLE wallet_stamp_events (
  id BIGSERIAL PRIMARY KEY,
  member_id UUID NOT NULL,
  booking_id UUID NOT NULL,
  event_kind TEXT NOT NULL CHECK (event_kind IN ('EARN', 'REVERSAL', 'REDEEM')),
  delta_stamps INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (booking_id, event_kind)
);

INSERT INTO wallet_stamp_events (member_id, booking_id, event_kind, delta_stamps)
VALUES ($1, $2, 'EARN', 1)
ON CONFLICT (booking_id, event_kind) DO NOTHING
RETURNING id;`,
    },
    {
      type: 'h2',
      id: 'glitz-production-case-study',
      text: 'Shipped proof: Glitz & Glamour Studio in San Marcos, CA',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour Studio 10-stamp digital loyalty pass synced with Apple Wallet and Google Wallet',
      caption: 'Live 10-stamp VIP card at Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA).',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) (see all [case studies](/case-studies)) replaced a monthly QR loyalty app inside their Next.js `16.1.1` + PostgreSQL platform across 28 services at Suite 101, San Marcos, CA:',
    },
    {
      type: 'ul',
      items: [
        '**PassKit & Google sync:** `/api/apple-wallet/v1/*` signs `.pkpass` files (`passkit-generator`, `@parse/node-apn`); Android uses `jose` `RS256` JWTs against `walletobjects.googleapis.com`.',
        '**Idempotent 10-stamp engine:** `COMPLETED` checks `!booking.stampAwarded`, increments `currentStamps` (`% 10`, unlocking `spinAvailable`) and `lifetimeStamps`, and locks `stampAwarded: true`.',
        '**Four synced views:** Same balance, spin state, and `GLAM-*` code across Apple Wallet, Google Wallet, web `/card`, and Expo `~54.0.0` (`com.glitzandglamours.member`).',
        '**Search proof:** **266 clicks** and **11,851 impressions** over 90 days through Nov 29, 2026 (verified Dec 1, 2026); **64 of 69** sitemap URLs indexed after Nov 28 cleanup.',
      ],
    },
    {
      type: 'p',
      text: 'See front-desk workflows on [salon loyalty software](/solutions/salon-loyalty-software).',
    },
    {
      type: 'h2',
      id: 'measuring-wallet-loyalty-cohorts-honestly',
      text: 'Measuring Wallet loyalty cohorts without vanity metrics',
    },
    {
      type: 'p',
      text: 'Vendor claims like "40% repeat lift" ignore self-selection. Loyal regulars join rewards clubs more often than one-time guests. Separate save-button clicks from real phone installs. Track fixed monthly cohorts over identical windows. Compare results against a clear pre-launch baseline before claiming any causal lift.',
    },
    {
      type: 'image',
      src: '/diagrams/apple-google-wallet-loyalty-cards-for-business-measurement.svg',
      alt: 'Cohort measurement funnel for Wallet loyalty cards for business showing enrolment, saves, and repeat visits',
      caption: 'Illustrative 60-day cohort funnel separating save clicks from device saves and repeat visits.',
      width: 1200,
      height: 675,
    },
    {
      type: 'ul',
      items: [
        '**Real saves vs clicks:** On iOS, count `POST /registrations` minus `DELETE` and APNs `410 Gone`. Label lacking callbacks as click proxies.',
        '**Fixed monthly cohorts:** Track join-month cohorts (e.g., `N = 100`) over 60 or 90 days. Illustrative example: 68 active saves, 35 repeats, 12 redemptions -> report **35/100 (35%)**, never "35% lift" without a baseline.',
        '**Data minimization:** Per [W3C rules](https://www.w3.org/TR/privacy-principles/#data-minimization), log cohorts by internal ID without PII.',
      ],
    },
    {
      type: 'table',
      caption: 'Clean loyalty cohort metrics vs reporting mistakes.',
      columns: ['Metric', 'Server event', 'Mistake to avoid'],
      rows: [
        ['Enrolled', 'Account saved with terms', 'Counting page views'],
        ['Saved pass', 'Device callback minus removals', 'Treating clicks as installs'],
        ['Repeat visit', 'Paid visit in 60 or 90 days', 'Claiming lift without baseline'],
        ['Redeemed', 'Verified perk on closed bill', 'Counting unused perks as sales'],
      ],
    },
    {
      type: 'h2',
      id: 'wallet-only-vs-companion-app',
      text: 'Choosing between a Wallet-only launch and a companion app',
    },
    {
      type: 'p',
      text: 'Most service brands should ship **Wallet passes plus a fast mobile web portal (`/card`, `/book`)** first. A pass shows live points and a lookup QR code. It also refreshes right on the lock screen. Back-of-pass links open `/book` or waivers with zero App Store delay. Add an Expo companion app only when weekly tasks outgrow a card. Examples include photo uploads, chat threads, or offline field forms. Keep both clients on one API via a [shared web and mobile backend](/solutions/web-mobile-shared-backend).',
    },
    {
      type: 'table',
      caption: 'Buyer-task decision matrix: smallest mobile surface that works.',
      columns: ['Buyer task', 'Wallet pass only', 'Pass + web (/card & /book)', 'Pass + companion app'],
      rows: [
        ['5-second checkout join', 'Great (1 tap, no install)', 'Great + browser backup', 'Drop-off if app forced'],
        ['Check stamps/credits', 'Great on lock screen', 'Same in Safari/Chrome', 'Must open app'],
        ['Book or pay deposit', 'No calendar UI', 'Back link opens /book', 'Native weekly tabs'],
        ['Photo upload / waivers', 'Not supported', 'Web wizard fits well', 'Best for weekly use'],
        ['Offline field sync', 'Not supported', 'Weak offline storage', 'Local queue & sync'],
      ],
    },
    {
      type: 'h2',
      id: 'account-custody-security-and-checklist',
      text: 'Account custody, security, and pre-launch checklist',
    },
    {
      type: 'ul',
      items: [
        '**Own issuer accounts:** Register Apple Developer (`$99/yr`) and Google Wallet Console under your company.',
        '**Random barcode tokens:** Never encode emails, phones, or sequential IDs in QR payloads.',
        '**Web `/card` backup:** Support non-Wallet phones and device switches.',
        '**Cert renewal alerts:** Alert 30 days before annual Pass Type ID expiry and test updates on iOS.',
        '**Fixed milestone quote:** See [fixed project quotes](/pricing)—zero hourly billing, 100% code handover.',
      ],
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/)',
        '[PassKit Web Service Updates](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes)',
        '[Google Wallet Classes & Objects](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work)',
        '[Google LoyaltyObject REST](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject)',
        '[W3C Data Minimization](https://www.w3.org/TR/privacy-principles/#data-minimization)',
      ],
    },
    {
      type: 'cta',
      title: 'Scope an owned Apple & Google Wallet loyalty system.',
      text: 'Share your booking or POS setup for a written fixed-quote Wallet scope.',
      ctaLabel: 'Request your written Wallet scope',
      href: '/contact?service=apple-google-wallet-development',
    },
  ],
  faqs: [
    {
      question: 'Do customers need to install an app to save Wallet loyalty cards?',
      answer:
        'No. Apple Wallet and Google Wallet ship on iPhone and Android. Buyers save via one link, with web `/card` covering other phones.',
    },
    {
      question: 'When should a business rent Wallet SaaS instead of building custom passes?',
      answer:
        'Rent SaaS for a fast solo-counter punch card with manual scans. Build custom when bookings/POS must sync automatically or multi-site SaaS fees overtake a fixed build.',
    },
    {
      question: 'How do Apple and Google Wallet cards update after a stamp?',
      answer:
        'PostgreSQL commits the new count first, then triggers a silent HTTP/2 APNs pull on iOS and a REST `PATCH` to the Google `LoyaltyObject`.',
    },
    {
      question: 'Can someone fake a reward with a screenshot?',
      answer:
        'No. QR tokens only look up the member ID; staff or POS verify the live server balance and redeem once.',
    },
    {
      question: 'What happens if the Apple Pass Type ID certificate expires?',
      answer:
        'Saved cards stay visible on iPhones, but new passes and updates fail until you renew under the same Pass Type ID.',
    },
    {
      question: 'How do we measure Wallet retention honestly?',
      answer:
        'Track join-month cohorts over 60 or 90 days, separating clicks from real device saves, repeat visits, and redemptions against a baseline.',
    },
  ],
  published: true,
};
