import type { Solution } from './index';

export const salonLoyaltySoftwareSolution: Solution = {
  slug: 'salon-loyalty-software',
  title: 'Salon Loyalty Software With Apple & Google Wallet Cards',
  seoTitle: 'Salon Loyalty Software | Auto-Stamped Wallet Passes',
  metaDescription:
    'Salon loyalty software that auto-awards 10-stamp Apple and Google Wallet passes on completed visits—proven at Glitz & Glamour Studio. Scope your build.',
  ogTitle: 'Salon Loyalty Software With Owned Apple & Google Wallet Cards',
  group: 'industry',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  primaryKeyword: 'salon loyalty software',
  secondaryKeywords: [
    'beauty salon loyalty program software',
    'digital stamp card for salons',
    'Apple Wallet salon loyalty card',
    'automatic salon appointment rewards',
    'hair and nail studio loyalty system',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  intro:
    'Custom salon loyalty software links your booking schedule to Apple Wallet and Google Wallet cards so clients earn stamps the moment a visit ends. Your server owns every balance, referral code, and reward rule with zero monthly SaaS fees or barcode scans at checkout.',
  visual: {
    src: '/case-studies/glitz/wallet-dual-passes.webp',
    alt: 'Glitz & Glamour Studio Apple Wallet and Google Wallet 10-stamp loyalty passes',
    caption:
      'Dual Apple Wallet and Google Wallet 10-stamp loyalty passes shipped for Glitz & Glamour Studio in San Marcos, CA, syncing automatically when visits complete.',
    width: 1200,
    height: 750,
  },
  service: 'apple-google-wallet-development',
  study: 'glitz-and-glamour-studio',
  workflow: [
    {
      title: 'One-tap pass save.',
      text: 'Clients add their card to Apple Wallet or Google Wallet from the booking page with zero app download.',
    },
    {
      title: 'Chair visit ends.',
      text: 'Marking a salon visit completed writes one database stamp and blocks duplicate webhooks.',
    },
    {
      title: 'Lock-screen sync.',
      text: 'Silent Apple APNs pushes and Google Wallet REST updates refresh the phone and web /card.',
    },
    {
      title: 'Server check at desk.',
      text: 'Staff check the live server balance before applying a free service, spin perk, or referral credit.',
    },
  ],
  questions: [
    'Which hair, nail, brow, or spa services earn stamps, and how do refunds change a balance?',
    'Should rewards track visit counts (like a 10-stamp card) or service plus retail spend?',
    'Who holds the Apple Pass Type ID, Google Wallet Issuer account, and client export rights?',
  ],
  risks: [
    [
      'Double completion clicks.',
      'A stampAwarded database check ensures one visit earns at most one stamp.',
    ],
    [
      'Screenshot spoofing.',
      'Staff check the live database rather than trusting a static phone image.',
    ],
    [
      'Refunded visits.',
      'A signed reversal logs the staff user and reason before updating the pass.',
    ],
  ],
  example:
    'At Glitz & Glamour Studio (San Marcos, CA, Suite 101), marking a booking COMPLETED checks !booking.stampAwarded, adds one stamp toward a 10-stamp spin, and updates Apple and Google Wallet.',
  guides: [
    'apple-google-wallet-loyalty-cards-for-business',
    'apple-wallet-vs-google-wallet-loyalty-implementation',
    'automatic-loyalty-stamps-after-appointment-completion',
  ],
  sources: [
    {
      label: 'Apple Wallet developer setup and Pass Type IDs.',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Issuing signed .pkpass cards requires an Apple Developer Program account and Pass Type ID certificate.',
    },
    {
      label: 'Google Wallet loyalty classes and member objects.',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work',
      claim: 'Google Wallet models shared program branding in LoyaltyClass and individual balances in LoyaltyObject.',
    },
    {
      label: 'OWASP Authorization Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Reward redemptions and balance reversals must enforce server-side staff role checks.',
    },
    {
      label: 'W3C Privacy Principles: Data Minimization.',
      url: 'https://www.w3.org/TR/privacy-principles/#data-minimization',
      claim: 'Device-visible pass fields and barcodes should expose opaque tokens rather than personal contact details.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Production 10-stamp VIP loyalty card shipped for Glitz & Glamour Studio in San Marcos, CA (Suite 101).',
    },
    {
      type: 'diagram',
      ref: 'public/diagrams/salon-loyalty-software-workflow.svg',
      note: 'Salon loyalty workflow from online booking and chair completion to Apple/Google Wallet sync and redemption.',
    },
    {
      type: 'metric',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio GSC data (266 clicks and 11,851 impressions over 90 days as of Dec 1, 2026; 64/69 sitemap URLs indexed) and !booking.stampAwarded code path.',
    },
  ],
  body: [
    {
      type: 'p',
      text: 'Salon loyalty software links finished hair, nail, brow, and spa visits to an owned database ledger. That ledger updates Apple Wallet and Google Wallet cards on its own when a visit ends. You skip monthly SaaS rent, ditch front-desk QR scans, and own every client record outright.',
    },
    {
      type: 'h2',
      id: 'why-studios-outgrow-rented-salon-loyalty-tools',
      text: 'Why beauty studios outgrow rented salon loyalty software',
    },
    {
      type: 'p',
      text: 'Most beauty studios start with one of two rented tools. All-in-one booking suites bundle basic points into monthly seat plans. Standalone punch apps rent digital cards for a flat monthly fee. Both options work fine when you want generic rules with zero setup work.',
    },
    {
      type: 'p',
      text: 'Cracks show up once your chairs stay booked. Standalone punch apps force desk staff to grab a tablet and scan barcodes while clients pay. During tight weekend turnarounds, staff skip scans and stamp counts fall behind. Regulars quickly lose trust when earned visits go missing.',
    },
    {
      type: 'p',
      text: 'All-in-one suites create a second trap. Your client reward counts stay locked inside a closed calendar that charges extra for texts and add-ons. If you move to an owned booking site later, every saved punch card breaks.',
    },
    {
      type: 'h2',
      id: 'glitz-and-glamour-studio-salon-loyalty-proof',
      text: 'Shipped proof: Glitz & Glamour Studio in San Marcos, CA',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour Studio 10-stamp card built with custom salon loyalty software for Apple and Google Wallet',
      caption:
        'Shipped 10-stamp VIP card for Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA). Stamps, birthday spins, and referrals sync from finished bookings.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'We built this system for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) at 935 W San Marcos Blvd, Suite 101 in San Marcos, California. Their mobile bridal team also serves North County out of Oceanside. Before this build, the studio paid a monthly loyalty app fee and still scanned QR codes by hand at checkout.',
    },
    {
      type: 'p',
      text: 'Today, their owned Next.js `16.1.1` and PostgreSQL platform runs 28 hair, nail, pedicure, waxing, and facial services across 5 hubs. Loyalty stamps run straight off live booking status:',
    },
    {
      type: 'ul',
      items: [
        '**One-stamp guard on completion:** Marking a booking `COMPLETED` checks `!booking.stampAwarded`, adds 1 to `currentStamps` (`% 10`) and `lifetimeStamps`, sets `stampAwarded: true`, and opens `spinAvailable` at 10 stamps.',
        '**Native iPhone and Android cards:** The server signs `.pkpass` files via `passkit-generator` and sends silent HTTP/2 APNs pushes (`@parse/node-apn`) on `/api/apple-wallet/v1/*`. Android cards use Google Wallet `RS256` JWT save links (`jose`) and REST updates.',
        '**Referrals and browser parity:** Each member gets a `GLAM-*` referral link (`/refer/[code]`), birthday spin access, a web `/card` view, and sync with the Expo `~54.0.0` app (`com.glitzandglamours.member`).',
        '**Verified search growth:** Pairing owned booking and loyalty with local SEO earned **266 clicks** and **11,851 impressions** in Google Search Console over 90 days through November 29, 2026 (verified December 1, 2026). **64 of 69** sitemap URLs sit indexed after a November 28 URL cleanup.',
      ],
    },
    {
      type: 'h2',
      id: 'how-booking-linked-salon-loyalty-software-works',
      text: 'How booking-linked salon loyalty software works from chair to phone',
    },
    {
      type: 'p',
      text: 'A phone card should never decide on its own whether a client earned a free blowout. Your PostgreSQL database holds the true count. The phone wallet simply shows that count on the lock screen.',
    },
    {
      type: 'image',
      src: '/diagrams/salon-loyalty-software-workflow.svg',
      alt: 'Salon loyalty software workflow diagram from appointment completion to Apple and Google Wallet sync',
      caption:
        'Four salon steps: one-tap Wallet save, safe completion stamp, silent PassKit and Google REST sync, and server check at redemption.',
      width: 1200,
      height: 675,
    },
    {
      type: 'ol',
      items: [
        '**Save during booking:** After booking on `/book` or opening `/card`, the client taps "Add to Apple Wallet" or "Save to Google Wallet." Per [Apple Wallet setup docs](https://developer.apple.com/wallet/get-started/) and [Google Wallet class-object docs](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work), neither wallet needs an App Store install.',
        '**Credit once when finished:** When staff mark the visit `COMPLETED`, one SQL write checks `!stampAwarded`, adds the stamp, and locks `stampAwarded` to `true`. No-shows and cancelled slots earn zero stamps.',
        '**Refresh the lock screen:** A queue worker sends an empty HTTP/2 APNs push so iPhones pull the new `.pkpass` file. It also sends a REST `PATCH` to update the client’s Google `LoyaltyObject`.',
        '**Check the server at checkout:** When a client hits 10 stamps or claims a referral perk, staff confirm the live count in the admin view instead of trusting a screenshot.',
      ],
    },
    {
      type: 'h2',
      id: 'salon-features-mapped-to-front-desk-pains',
      text: 'Salon loyalty features mapped to front-desk pain points',
    },
    {
      type: 'p',
      text: 'Salons do not run on daily coffee rhythms. Clients return every 3 to 8 weeks for root touch-ups, gel fills, brow shaping, or facials. Many also book group bridal dates or refer friends.',
    },
    {
      type: 'ul',
      items: [
        '**Realistic stamp targets:** Set 5-stamp, 8-stamp, or 10-stamp goals—or award bonus stamps on full color packages—so regulars earn perks within a few months.',
        '**Paid-visit referrals:** Give each client a personal referral link that pays out only after the friend finishes a paid visit. Fake sign-ups earn nothing.',
        '**Birthday & add-on perks:** Open birthday spins or quick chair add-ons (like a hair mask or nail art accent) right on the card and `/card` page.',
        '**Mobile web `/card` backup:** Clients on work phones or non-Google Android devices can check the exact same stamp count in Safari or Chrome.',
      ],
    },
    {
      type: 'h2',
      id: 'front-desk-stamper-and-regional-rebooking',
      text: 'Front-desk stamper workflow and US or GCC rebooking cycles',
    },
    {
      type: 'p',
      text: 'If your salon still uses a walk-in ledger without booking webhooks, start with a fast browser-based **staff stamper view** on the front-desk tablet. Receptionists search by name or scan the pass QR token, click **Add 1 stamp**, and leave an immutable staff audit log—then upgrade to automatic `COMPLETED` triggers later without reissuing client passes.',
    },
    {
      type: 'ul',
      items: [
        '**US salon rhythm (3–6 week rebooking):** Automated lock-screen prompts fit root touch-ups, gel fills, lash refills, and bridal trial reminders—paired with bilingual EN/ES back-of-pass links where studios serve both languages.',
        '**GCC salon & spa rhythm (Oman, UAE, Saudi):** Support bilingual EN/AR RTL `/card` screens, pre-Ramadan and Eid peak-slot reminders, and WhatsApp or SMS save links for ladies-only salons where privacy keeps walk-in sign-ups fast.',
      ],
    },
    {
      type: 'h2',
      id: 'comparing-salon-loyalty-software-options',
      text: 'Comparing salon suites, QR apps, and owned salon loyalty software',
    },
    {
      type: 'p',
      text: 'Rented software fits well when you want preset rules and low day-one spend. Custom [Apple & Google Wallet development](/services/apple-google-wallet-development) wins when you want automatic booking sync, custom referral rules, and zero monthly SaaS bills.',
    },
    {
      type: 'table',
      caption: 'Comparing three ways to run a beauty salon loyalty program.',
      columns: [
        'Factor',
        'All-in-one salon suite',
        'Rented QR stamp app',
        'Owned Wallet loyalty build',
      ],
      rows: [
        [
          'Checkout work.',
          'Tied to vendor POS only.',
          'Manual barcode or phone scan.',
          'Zero extra clicks on COMPLETED visit.',
        ],
        [
          'Client phone view.',
          'SMS text or vendor login.',
          'Wallet card or extra app.',
          'Apple/Google Wallet + web `/card`.',
        ],
        [
          'Custom perks.',
          'Preset point tiers only.',
          'Simple punch counts only.',
          'Stamps, spins, packages, and referrals.',
        ],
        [
          'Account custody.',
          'Vendor owns pass templates.',
          'Vendor holds signing keys.',
          'You own certs, database, and code.',
        ],
        [
          'Cost model.',
          'Monthly seat and add-on fees.',
          'Monthly fee per studio tier.',
          'Fixed build quote + $99/yr Apple fee.',
        ],
      ],
    },
    {
      type: 'table',
      caption: 'Illustrative 24-month TCO comparison (matching Wallet Loyalty Cost Calculator assumptions; not a binding quote).',
      columns: ['Cost line (24 months)', 'Rented SaaS (1 studio)', 'Rented SaaS (3 studios)', 'Owned Wallet build'],
      rows: [
        ['Monthly license / pass tier', '$1,176–$3,096 ($49–$129/mo)', '$3,528–$9,288 (per site)', '$0 SaaS license fee'],
        ['Initial custom build (illustrative)', '$0–$500 setup', '$0–$1,500 setup', '$8,000–$18,000 fixed quote'],
        ['Apple Developer account', 'Included under vendor key', 'Included under vendor key', '$198 ($99/yr, client-owned)'],
        ['Cloud hosting & light push/APNs', 'Included', 'Included', '$480–$1,200 ($20–$50/mo)'],
        ['Data & cert ownership', 'Vendor holds pass certs', 'Vendor holds pass certs', '100% client-owned'],
      ],
    },
    {
      type: 'p',
      text: 'Test your own studio math in our free [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator) to compare 24-month SaaS fees against an owned build.',
    },
    {
      type: 'h2',
      id: 'handling-refunds-no-shows-and-redemptions',
      text: 'Handling refunds, no-shows, and counter redemptions safely',
    },
    {
      type: 'p',
      text: 'Busy salon desks hit edge cases every week. A bride moves a trial date, a clerk clicks the wrong row, or a guest gets a refund. Without strict database rules, stamp totals drift fast.',
    },
    {
      type: 'p',
      text: 'We pair every [custom booking platform](/solutions/custom-booking-platform) and loyalty ledger with role checks based on [OWASP authorization rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html). Only studio admins can mark visits completed, redeem perks, or log a refund reversal. Each reversal records the staff ID, time, and reason instead of wiping history. See the SQL details in our guide on [automatic loyalty stamps after appointment completion](/blog/automatic-loyalty-stamps-after-appointment-completion).',
    },
    {
      type: 'h2',
      id: 'integrations-privacy-and-issuer-ownership',
      text: 'Integrations, data privacy, and issuer account ownership',
    },
    {
      type: 'p',
      text: 'We can wire Wallet cards to your current booking webhooks (such as Square or Stripe) or build an owned booking and loyalty app from scratch. Either way, your salon holds the keys. You open your own Apple Developer account (`$99/year`) and Google Wallet Console so no agency locks you in.',
    },
    {
      type: 'p',
      text: 'Following [W3C data minimization rules](https://www.w3.org/TR/privacy-principles/#data-minimization), pass barcodes hold a random token instead of client phone numbers, emails, or health notes. Sensitive allergy forms and inspo photos stay locked on your server. For deeper technical detail, read our [Wallet loyalty cards for business pillar guide](/blog/apple-google-wallet-loyalty-cards-for-business), our [Apple Wallet vs Google Wallet loyalty breakdown](/blog/apple-wallet-vs-google-wallet-loyalty-implementation), and our [shared web and mobile backend architecture](/solutions/web-mobile-shared-backend).',
    },
    {
      type: 'h2',
      id: 'delivery-phases-and-fixed-quote-scoping',
      text: 'Typical delivery phases and fixed-quote scoping',
    },
    {
      type: 'p',
      text: 'Most salon Wallet builds ship in four clear steps over 3 to 6 weeks:',
    },
    {
      type: 'ol',
      items: [
        '**Week 1 — Rules and issuer keys:** Set qualifying services, stamp counts, refund rules, Apple Pass Type IDs, and Google `LoyaltyClass` art.',
        '**Weeks 2–3 — Database and webhooks:** Build PostgreSQL stamp tables, completion guards, `/card` web backup, and staff redemption tools.',
        '**Weeks 3–4 — Wallet pass sync:** Connect `.pkpass` signing, HTTP/2 APNs pushes, `RS256` Save JWT links, and real iPhone and Android tests.',
        '**Launch and handover:** Train desk staff, set annual cert alerts, and hand over 100% of your code.',
      ],
    },
    {
      type: 'p',
      text: 'Every build ships under a written [fixed project quote](/pricing) with milestone billing, zero hourly timesheets, and full code ownership. [Share your salon workflow](/contact?service=apple-google-wallet-development) to receive a written scope in one business day.',
    },
  ],
  faqs: [
    {
      question: 'Do salon clients need to download an app to collect stamps?',
      answer:
        'No. Apple Wallet is built into iPhones, and Google Wallet comes standard on Android phones. Clients tap one button after booking to save the card, while a browser `/card` page covers any other phone.',
    },
    {
      question: 'How do stamps update without scanning a QR code at the salon desk?',
      answer:
        'Your booking calendar and loyalty database share one server. Marking a visit COMPLETED writes one stamp in PostgreSQL and sends silent Apple APNs and Google Wallet updates right away.',
    },
    {
      question: 'What happens if a client no-shows, cancels, or gets a refund?',
      answer:
        'Cancelled slots and no-shows never add a stamp. If you refund a finished service later, an admin logs a reversal with a reason, and both phone passes drop to the new count.',
    },
    {
      question: 'Can we reward client referrals and birthdays on the same card?',
      answer:
        'Yes. In our Glitz & Glamour Studio build, one PostgreSQL ledger runs 10-stamp VIP progress, birthday reward spins, and referral links that pay out after the friend finishes a paid visit.',
    },
    {
      question: 'Can custom Wallet cards connect to our current booking or POS tool?',
      answer:
        'Yes, if your booking or POS software sends webhooks when visits finish or refund. If your current vendor blocks API access, we can scope an owned booking calendar alongside the pass.',
    },
    {
      question: 'Who owns the Apple and Google accounts and client database?',
      answer:
        'Your salon owns the Apple Developer account, Pass Type ID certificate, Google Wallet Console, PostgreSQL database, and full source code from day one.',
    },
    {
      question: 'When is a monthly SaaS stamp app better than custom salon loyalty software?',
      answer:
        'If you run one solo chair, do not mind scanning QR codes by hand, and only want a basic punch card, a low-tier monthly SaaS punch-card tool costs less in year one.',
    },
  ],
  published: true,
};
