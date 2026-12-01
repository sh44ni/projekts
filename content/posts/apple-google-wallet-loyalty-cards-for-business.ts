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
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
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
  image: '/case-studies/glitz/loyalty-wallet-pass.webp',
  ctaLabel: 'Scope an owned Wallet loyalty build',
  relatedServiceSlug: 'mobile-app-development',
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
      text: '**Wallet loyalty cards for business** put live stamp, point, or membership counts right inside Apple Wallet and Google Wallet with zero app download. Rent a SaaS pass builder for simple counter scans, or build an owned server ledger when rewards must sync on their own from bookings or POS sales.',
    },
    {
      type: 'p',
      text: 'Paper punch cards get lost in coat pockets. Single-store apps face steep rejection at checkout. Few buyers will pause at the register to search an app store, wait on cell data, and make a password just to earn one stamp. Because Apple Wallet and Google Wallet ship on modern phones out of the box, one tap places your card right next to the buyer’s debit cards.',
    },
    {
      type: 'p',
      text: 'Still, picking phone wallets solves only half the puzzle. You also must decide who owns the client database, how staff handle refunds during rush hours, and when monthly SaaS rent costs more than custom code. Drawing on our [Apple & Google Wallet development](/services/apple-google-wallet-development) and [mobile app development](/services/mobile-app-development) work, this guide covers how both wallets work, build-vs-buy math, client proof, and cohort tracking.',
    },
    {
      type: 'h2',
      id: 'how-wallet-loyalty-cards-work',
      text: 'How Wallet loyalty cards for business work on iPhone and Android',
    },
    {
      type: 'p',
      text: 'To your buyer, saving a card feels instant. They tap a link, preview the pass, and press Add. Behind that screen, iOS and Android run two very different systems. Knowing how they differ saves you from painful vendor surprises.',
    },
    {
      type: 'p',
      text: 'On iPhones, [Apple Wallet setup docs](https://developer.apple.com/wallet/get-started/) define each pass as a `.pkpass` file. That file is a signed ZIP bundle holding `pass.json`, card art, file hashes, and a signature from your Apple Pass Type ID. When a buyer earns a stamp, your server sends a silent push over HTTP/2 APNs. The iPhone then wakes up and calls your [PassKit update service](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) to pull the fresh `.pkpass` file.',
    },
    {
      type: 'p',
      text: 'On Android phones, [Google Wallet loyalty docs](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) skip file downloads. Your server stores shared brand art in a `LoyaltyClass` and keeps each buyer’s live count in a [Google `LoyaltyObject`](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject). Buyers tap an `RS256`-signed JWT link to tie that object to their Google account. Later, your server sends a `PATCH` call to Google’s REST API, and Google pushes the change to the phone.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'One rule keeps both wallets honest.',
      text: 'Neither Apple Wallet nor Google Wallet decides whether a visit earned a reward. Your server database must hold the one true count and project that count out to iOS, Android, and your web fallback page.',
    },
    {
      type: 'p',
      text: 'If your developers need exact route contracts, `PUT` vs `PATCH` array traps, and annual cert renewal steps, read our technical deep-dive on [Apple Wallet vs Google Wallet loyalty implementation](/blog/apple-wallet-vs-google-wallet-loyalty-implementation).',
    },
    {
      type: 'h2',
      id: 'build-vs-saas-comparison',
      text: 'Build vs SaaS comparison for Wallet loyalty cards for business',
    },
    {
      type: 'p',
      text: 'Most search results for digital punch cards sell no-code SaaS tools priced from $29 to $199 per shop each month. Those tools have a real place. If you run one coffee cart or pop-up shop with no POS API and want to test an 8-stamp card today, renting a SaaS builder is the smart move.',
    },
    {
      type: 'p',
      text: 'Rented pass tools struggle once your business runs on booked slots, deposits, multiple sites, or custom referral rules. Cashiers hate scanning QR codes on a second tablet during peak lines. Balances drift away from your booking calendar. Worse, per-site and per-member SaaS tiers grow every year while the vendor holds your pass templates.',
    },
    {
      type: 'image',
      src: '/diagrams/apple-google-wallet-loyalty-cards-for-business-matrix.svg',
      alt: 'Decision matrix comparing managed SaaS, custom Wallet loyalty cards for business, and companion apps',
      caption:
        'Three loyalty paths: rented QR SaaS for quick counter tests, owned first-party Wallet passes for POS and booking sync, and companion apps for rich repeat tasks.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Comparing paper cards, rented Wallet SaaS, owned Wallet builds, and native apps.',
      columns: [
        'Criteria',
        'Paper card or web QR',
        'Rented Wallet SaaS',
        'Owned Wallet + web `/card`',
        'Standalone loyalty app',
      ],
      rows: [
        [
          'Sign-up speed.',
          'Instant, but easy to lose.',
          'Fast 1-tap web form.',
          'Fast 1-tap save inside checkout.',
          'Slow store install and login.',
        ],
        [
          'Desk staff work.',
          'Ink stamp; zero audit log.',
          'Manual QR scan on staff tablet.',
          'Zero clicks; fires from POS or booking.',
          'Buyer must open app at till.',
        ],
        [
          'Custom rules.',
          'None.',
          'Fixed vendor templates.',
          'Stamps, tiers, spins, and referrals.',
          'Full control, high UI upkeep.',
        ],
        [
          'Key ownership.',
          'No client list saved.',
          'Vendor holds pass certs.',
          'You own Apple/Google keys and code.',
          'You own store accounts and code.',
        ],
        [
          '24-month spend.',
          'Print cost plus fraud loss.',
          'Monthly tier and text fees.',
          'Fixed quote + $99/yr Apple + server.',
          'Highest build and store upkeep.',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Want to check where your own break-even line sits? Plug your shop count, monthly SaaS quote, and member volume into our [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator) to view a 24-month cost split.',
    },
    {
      type: 'h2',
      id: 'five-business-pass-formats',
      text: 'Five useful pass formats beyond basic punch cards',
    },
    {
      type: 'p',
      text: 'Once your server signs `.pkpass` files and updates Google `LoyaltyObject` records, you can run far more than "buy nine, get one free." Different margins call for different card layouts:',
    },
    {
      type: 'ol',
      items: [
        '**Visit stamp cards:** Great for hair salons, nail bars, barbers, med-spas, and car washes where service margins stay steady. Stamp strips show clear progress on the front of the card.',
        '**Spend points and VIP tiers:** Built for clinics, specialty shops, and dining groups where ticket sizes swing from $30 to $400. Higher tiers can grant priority booking slots.',
        '**Monthly club & credit passes:** Fits wash clubs, blowout bars, and wellness plans where members get 2 or 4 prepaid visits each month and check left-over credits on their lock screen.',
        '**Prepaid bundles & gift cards:** Swaps paper slips for a live dollar or session balance that drops safely after each visit.',
        '**Referral & event check-in cards:** Puts a buyer’s personal referral code on the back of the pass next to arrival times and map links.',
      ],
    },
    {
      type: 'h2',
      id: 'linking-bookings-and-pos-to-wallet-updates',
      text: 'Linking bookings and POS orders to automatic lock-screen updates',
    },
    {
      type: 'p',
      text: 'The best part of an owned Wallet system is dropping the checkout scanner. When your booking system, web cart, or POS marks an order completed, your server logs the reward and updates the phone on its own.',
    },
    {
      type: 'p',
      text: 'That speed needs strong database guards. Webhooks retry when networks lag. Desk staff also flip bookings from `COMPLETED` back to `CONFIRMED` to fix a note, then close them again. Without a database lock, one visit can award two or three stamps by mistake.',
    },
    {
      type: 'p',
      text: 'In production, we wrap every earn and redeem step inside an ACID SQL transaction. We check a unique `(booking_id, event_kind)` key or `stampAwarded` flag, save the new count once, and send Apple APNs and Google REST calls from a retry queue. When a buyer gets a refund later, an admin logs a signed reversal row instead of deleting past records. Read our full guide on [automatic loyalty stamps after appointment completion](/blog/automatic-loyalty-stamps-after-appointment-completion) for the SQL schema and terminal lock code.',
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
      caption:
        'Live 10-stamp VIP card at Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA). Completed bookings update PostgreSQL, Apple Wallet, Google Wallet, web /card, and the Expo app.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'You can inspect a live build of this system in our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) (and browse six more shipped client builds on our [case studies hub](/case-studies)). The studio works by appointment at 935 W San Marcos Blvd, Suite 101 in San Marcos, California, with mobile bridal teams serving North County from Oceanside. Before working with us, they paid monthly fees for a separate loyalty app that forced staff to scan QR codes during busy weekend shifts.',
    },
    {
      type: 'p',
      text: 'We replaced that rented tool inside their owned Next.js `16.1.1` and PostgreSQL platform. That backend links 28 hair, nail, pedicure, waxing, and facial services straight to client phone wallets:',
    },
    {
      type: 'ul',
      items: [
        '**Owned PassKit & Google REST sync:** Custom `/api/apple-wallet/v1/*` routes sign `.pkpass` bundles with `passkit-generator` and send silent HTTP/2 APNs pushes (`@parse/node-apn`). Android passes sign `RS256` JWT links with `jose` against `walletobjects.googleapis.com`.',
        '**Safe 10-stamp & spin engine:** Marking a visit `COMPLETED` checks `!booking.stampAwarded`, adds 1 to `currentStamps` (`% 10`, unlocking `spinAvailable` at 10 stamps) and `lifetimeStamps`, sets `stampAwarded: true`, and grants referral perks.',
        '**Four synced client views:** Clients see the exact same stamp count, birthday spin state, and `GLAM-*` referral code across Apple Wallet, Google Wallet, the browser `/card` page, and the Expo `~54.0.0` app (`com.glitzandglamours.member`).',
        '**Verified search results:** Alongside cutting out monthly loyalty SaaS fees, the studio’s unified site earned **266 clicks** and **11,851 impressions** in Google Search Console over 90 days through November 29, 2026 (verified December 1, 2026). **64 of 69** current sitemap URLs sit indexed after a November 28 URL cleanup.',
      ],
    },
    {
      type: 'p',
      text: 'If you run a salon, med-spa, or clinic, visit our [salon loyalty software](/solutions/salon-loyalty-software) page to see how chair schedules, deposits, and desk exceptions fit together.',
    },
    {
      type: 'h2',
      id: 'measuring-wallet-loyalty-cohorts-honestly',
      text: 'Measuring Wallet loyalty cohorts without vanity metrics',
    },
    {
      type: 'p',
      text: 'Vendor sales pages love bold lines like "wallet cards lift repeat visits by 40%." Treat loose uplift numbers with care. Buyers who join a rewards club already like your shop and visit more often than one-time guests. Comparing members with non-members mostly measures self-selection, not what the card caused.',
    },
    {
      type: 'p',
      text: 'An honest loyalty report splits button clicks from real phone installs and tracks fixed monthly cohorts:',
    },
    {
      type: 'image',
      src: '/diagrams/apple-google-wallet-loyalty-cards-for-business-measurement.svg',
      alt: 'Cohort measurement funnel for Wallet loyalty cards for business showing enrolment, saves, and repeat visits',
      caption:
        'Illustrative 60-day cohort funnel. Show clear denominators, split link clicks from device saves, and never call raw return rates a causal lift.',
      width: 1200,
      height: 675,
    },
    {
      type: 'ul',
      items: [
        '**Split link clicks from saved cards:** Tapping "Add to Wallet" does not prove the pass stayed on the phone. On iOS, count `POST /registrations` callbacks minus `DELETE` removals and APNs `410 Gone` codes. If a platform lacks an install callback, label that number as a save-click proxy.',
        '**Group cohorts by join month:** Track everyone who joined in one calendar month (say, `N = 100` October sign-ups) over the exact same 60-day or 90-day window.',
        '**Report counts next to totals:** **Illustrative cohort example:** Suppose 100 new members yield 68 active pass saves, 35 repeat visits in 60 days, and 12 used rewards. Report **35 of 100 (35%) with a 60-day repeat visit**. Do not call that a "35% lift" without a pre-launch baseline or holdout test.',
        '**Keep analytics lean:** Per [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization), track cohort events by internal member ID and keep names, phones, and service notes inside locked admin tables.',
      ],
    },
    {
      type: 'table',
      caption: 'Clean loyalty cohort metrics vs common reporting mistakes.',
      columns: ['Metric', 'Server event to log', 'Mistake to avoid'],
      rows: [
        [
          'Enrolled.',
          'Member account saved with terms.',
          'Counting page views as members.',
        ],
        [
          'Saved pass.',
          'Device callback minus removals.',
          'Calling button clicks active installs.',
        ],
        [
          'Repeat visit.',
          'Paid visit within 60 or 90 days.',
          'Claiming causal lift without a baseline.',
        ],
        [
          'Redeemed perk.',
          'Server-verified reward on closed bill.',
          'Counting unused perks as new sales.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'wallet-only-vs-companion-app',
      text: 'Choosing between a Wallet-only launch and a companion app',
    },
    {
      type: 'p',
      text: 'Many owners ask whether they should skip Wallet cards and build a native iOS and Android app—or build both on day one. For most shops and service brands, shipping **Wallet passes plus a fast mobile web portal (`/card` and `/book`)** first wins on speed, budget, and sign-up rate.',
    },
    {
      type: 'p',
      text: 'A pass does one job well: showing live points, surfacing a lookup QR code, and refreshing on the lock screen. When a buyer needs to move an appointment or sign a waiver, a tap on the back of the pass opens your web portal right away with zero App Store delay.',
    },
    {
      type: 'p',
      text: 'A native React Native / Expo app earns its cost in Phase 2 when members repeat rich tasks between visits—like uploading multiple inspo photos, chatting with stylists, or filling offline forms. Because both views share one PostgreSQL database, you never migrate balances later. Read our full guide on [Wallet passes vs a loyalty app](/blog/wallet-passes-vs-loyalty-app) to pick the right Phase 1 scope.',
    },
    {
      type: 'h2',
      id: 'account-custody-security-and-checklist',
      text: 'Account custody, security, and pre-launch checklist',
    },
    {
      type: 'p',
      text: 'Before launching any business Wallet program, check five core safeguards:',
    },
    {
      type: 'ul',
      items: [
        '**Own your issuer accounts:** Register your Apple Developer account (`$99/year`) and Google Wallet Console under your own company name so you control every Pass Type ID and `LoyaltyClass`.',
        '**Use random barcode tokens:** Never put raw emails, phone numbers, or simple counters (`id=14`) inside a pass QR code. Use random tokens and check reward rights on your server.',
        '**Ship a web `/card` backup:** Give buyers without Apple Wallet or Google Play—and anyone with a new phone—a browser page showing the same stamps and a fresh save link.',
        '**Track annual cert dates:** Apple Pass Type ID certs expire every year. Set a 30-day alert and test updates on a real iPhone so saved cards never freeze.',
        '**Lock scope with a fixed quote:** Every custom Wallet build we ship uses a written [fixed project quote](/pricing) with clear milestones, zero hourly billing, and 100% code handover.',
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
        '[Apple Developer — Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/) — Pass Type IDs and signed bundles.',
        '[Apple Developer — Adding a Web Service to Update Passes](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) — Device callbacks and APNs refresh.',
        '[Google for Developers — How Google Wallet Loyalty Classes and Objects Work](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) — Shared classes vs member objects.',
        '[Google for Developers — LoyaltyObject REST Reference](https://developers.google.com/wallet/reference/rest/v1/loyaltyobject) — Points, barcodes, and state fields.',
        '[W3C — Privacy Principles: Data Minimization](https://www.w3.org/TR/privacy-principles/#data-minimization) — Keeping pass and cohort data minimal.',
      ],
    },
    {
      type: 'cta',
      title: 'Scope an owned Apple & Google Wallet loyalty system.',
      text: 'Tell us how your team books visits or rings up orders today. We will map out a fixed-quote Wallet integration with clean database sync.',
      ctaLabel: 'Request your written Wallet scope',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Do customers need to install an app to save Apple or Google Wallet loyalty cards?',
      answer:
        'No. Apple Wallet is built into iPhones, and Google Wallet comes on Android phones with Google Play. Buyers tap one save link on a booking page, receipt, or text, while a web `/card` view covers any other phone.',
    },
    {
      question: 'When should a business rent a Wallet SaaS tool instead of building custom passes?',
      answer:
        'Rent a monthly SaaS tool when you want to test a basic punch card at one counter in a few days and do not mind scanning QR codes by hand. Build an owned system when stamps must fire from bookings or POS sales, or when multi-shop SaaS fees top a one-time build.',
    },
    {
      question: 'How do Apple Wallet and Google Wallet cards update when a customer earns a stamp?',
      answer:
        'Your server saves the new stamp count in PostgreSQL first. It then sends a silent HTTP/2 APNs push so iPhones pull the fresh `.pkpass` file, and sends a REST `PATCH` call to update the buyer’s Google `LoyaltyObject`.',
    },
    {
      question: 'Can someone fake a reward by showing a screenshot of a full stamp card?',
      answer:
        'Not when checkout checks the server. The card art and QR code only look up the member ID. Staff or the POS check live server stamps and mark the reward used once.',
    },
    {
      question: 'What happens to installed Apple Wallet passes if our signing certificate expires?',
      answer:
        'Cards already saved on iPhones stay visible, but your server cannot sign new `.pkpass` files or push stamp updates until you renew the Pass Type ID cert in your Apple account.',
    },
    {
      question: 'How do we measure whether Wallet loyalty cards improve customer retention?',
      answer:
        'Group sign-ups by join month and track a fixed 60-day or 90-day window. Split link clicks from real device saves, paid repeat visits, and used perks, and compare against a pre-launch baseline before claiming causal lift.',
    },
  ],
  published: true,
};
