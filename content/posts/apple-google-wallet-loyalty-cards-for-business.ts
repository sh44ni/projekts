import type { BlogPost } from '../types';

export const walletLoyaltyPost: BlogPost = {
  slug: 'apple-google-wallet-loyalty-cards-for-business',
  title: 'Apple & Google Wallet loyalty cards for business: Build vs SaaS',
  seoTitle: 'Apple & Google Wallet Loyalty Cards | Projekts Vision',
  metaDescription:
    'Replace monthly loyalty SaaS with custom Apple Wallet (.pkpass + APNs) and Google Wallet (RS256) cards backed by idempotent stampAwarded logic.',
  excerpt:
    'Why recurring third-party loyalty apps create checkout friction—and how owning native Apple Wallet (.pkpass + APNs) and Google Wallet (RS256) passes tied to completed bookings removes subscription fees.',
  category: 'Mobile & AI',
  cluster: 'Wallet loyalty',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-11-27',
  image: '/case-studies/glitz/loyalty-wallet-pass.webp',
  ctaLabel: 'Scope an owned Wallet loyalty build',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'custom-software-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  takeaways: [
    'Native Apple Wallet and Google Wallet passes live on your customer’s lock screen without forcing a separate app install or login.',
    'Triggering stamps directly from completed appointments with an idempotent `stampAwarded` flag eliminates manual register QR scans and duplicate credits.',
    'Building first-party PassKit (`.pkpass` + APNs) and Google Wallet (`RS256`) sync under a written fixed project quote eliminates ongoing loyalty SaaS fees.',
  ],
  diagram: {
    title: 'Automated Booking-to-Wallet Stamp Pipeline',
    status: 'Production architecture',
    steps: [
      { code: '01', title: 'Appointment Completed', detail: 'Front desk marks booking COMPLETE in admin console' },
      { code: '02', title: 'Idempotent Ledger Write', detail: 'PostgreSQL checks `stampAwarded` inside transaction' },
      { code: '03', title: 'Dual Wallet Push', detail: 'Apple APNs `.pkpass` refresh + Google RS256 PATCH' },
      { code: '04', title: 'Omnichannel Sync', detail: 'Lock screen, web `/card`, and Expo app stay identical' },
    ],
  },
  // CONFIRM: Add exact prior monthly third-party loyalty SaaS vendor fee and total Wallet passes issued once owner-approved.
  body: [
    {
      type: 'callout',
      tone: 'tip',
      title: 'The hidden tax inside rented loyalty apps',
      text: 'Most local service businesses pay recurring monthly loyalty SaaS fees for a system that still forces cashiers to scan clunky barcodes at checkout. When your booking system and Wallet passes share one backend, stamps update automatically the moment a visit is marked completed.',
    },
    {
      type: 'p',
      text: 'Repeat customers rarely forget a business because they disliked the service. They drift because loyalty lives inside a forgotten paper punch card, a slow mobile browser tab, or yet another standalone app they refuse to download at the register. Putting your brand directly inside **Apple Wallet** and **Google Wallet** solves distribution immediately—both apps are already installed on virtually every iPhone and Android device.',
    },
    {
      type: 'p',
      text: 'Yet renting a generic third-party Wallet SaaS plugin introduces its own headaches: recurring per-location or per-pass fees, awkward manual QR scanning during rush hours, and loyalty balances that never quite match your booking database. Through our [mobile app development](/services/mobile-app-development) and [custom software development](/services/custom-software-development) practice, we build first-party Wallet integrations you own outright—without monthly SaaS lock-in.',
    },
    {
      type: 'h2',
      id: 'why-native-wallets-beat-browser-cards-and-apps',
      text: 'Why Apple & Google Wallet passes outperform standalone apps and QR portals',
    },
    {
      type: 'p',
      text: 'Ask a salon, clinic, or car-detailing client at checkout to download a brand-new App Store app just to collect one stamp, and most will politely decline. Ask them to tap one "Add to Apple Wallet" or "Save to Google Wallet" link on their booking confirmation screen, and the pass sits two power-button clicks away on their lock screen before they leave the chair.',
    },
    {
      type: 'table',
      caption: 'Comparing loyalty delivery architectures for repeat service businesses',
      columns: ['Dimension', 'Third-party loyalty SaaS', 'Standalone mobile app only', 'Owned Apple & Google Wallet + web `/card`'],
      rows: [
        ['Customer onboarding friction', 'Moderate — often needs SMS app link or kiosk tablet', 'High — App Store / Play Store download + login', 'Minimal — one tap saves pass directly to native Wallet'],
        ['Front-desk checkout speed', 'Manual barcode or phone-number lookup at register', 'Requires customer to open app while paying', 'Zero manual scan — auto-stamps on appointment completion'],
        ['Data & source ownership', 'Vendor controls pass templates and customer export', 'Owned if custom-built, but higher store upkeep', 'Full PostgreSQL ledger, `.pkpass` certs & codebase ownership'],
        ['Ongoing cost structure', 'Recurring monthly SaaS subscription scales with volume', 'Store developer accounts + OS dependency updates', 'Fixed build quote up front; pay only direct server hosting'],
        ['Web & mobile parity', 'Disconnected from custom booking workflows', 'Lives inside app unless paired with web portal', 'Syncs native Wallets, web `/card`, and optional Expo app'],
      ],
    },
    {
      type: 'h2',
      id: 'how-apple-passkit-and-google-wallet-work',
      text: 'How Apple PassKit and Google Wallet work under the hood',
    },
    {
      type: 'p',
      text: 'Underneath the clean lock-screen card UI, iOS and Android follow two completely different update mechanisms. Understanding both early prevents silent sync failures once customers start collecting rewards.',
    },
    {
      type: 'h3',
      id: 'apple-passkit-apns-architecture',
      text: '1. Apple Wallet: cryptographic `.pkpass` bundles and silent APNs refreshes',
    },
    {
      type: 'p',
      text: 'An Apple Wallet card is a signed ZIP archive (`.pkpass`) containing `pass.json`, artwork assets, a SHA manifest, and a PKCS#7 signature created with your Apple Pass Type ID certificate. When a customer adds the card, iOS registers their device token against your **PassKit Web Service** endpoints (such as `/api/apple-wallet/v1/*`).',
    },
    {
      type: 'p',
      text: 'Whenever your backend awards a new stamp, it sends an empty silent push notification over **HTTP/2 APNs** to registered Apple devices. iOS wakes quietly in the background, calls your web service to fetch the updated pass serial, and refreshes the stamp count right on the lock screen without forcing the customer to tap anything.',
    },
    {
      type: 'h3',
      id: 'google-wallet-rs256-architecture',
      text: '2. Google Wallet: signed `RS256` JWT links and REST `PATCH` updates',
    },
    {
      type: 'p',
      text: 'Google Wallet skips downloadable archives in favor of REST objects (`LoyaltyClass` and `LoyaltyObject`) managed via Google Cloud service-account credentials. On the save button, your server signs a compact **RS256 JWT** (for example using `jose`) referencing the customer’s object ID. When a stamp increments later, your backend issues an authenticated `PATCH` call to Google Wallet REST APIs, and Google handles propagating the updated card state to Android devices automatically.',
    },
    {
      type: 'h2',
      id: 'idempotent-stamp-ledger-pattern',
      text: 'Preventing duplicate stamps with idempotent `stampAwarded` transactions',
    },
    {
      type: 'p',
      text: 'The fastest way to ruin a digital loyalty program is letting staff accidentally double-credit visits when toggling booking statuses—or letting network retries fire two stamps for one appointment. The cure is keeping the **stamp ledger inside PostgreSQL**, enforcing an idempotent `stampAwarded` boolean inside a database transaction, and treating Wallet notifications as downstream side effects.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Transactional idempotency pattern before pushing Apple APNs and Google Wallet updates',
      code: `export async function completeAppointmentAndStamp(bookingId: string) {
  const result = await db.$transaction(async (tx) => {
    const booking = await tx.booking.findUniqueOrThrow({ where: { id: bookingId } });

    const updated = await tx.booking.update({
      where: { id: bookingId },
      data: { status: 'COMPLETED' },
    });

    if (booking.stampAwarded) {
      return { shouldPushWallet: false, customerId: booking.customerId };
    }

    await tx.booking.update({
      where: { id: bookingId },
      data: { stampAwarded: true },
    });

    await tx.loyaltyAccount.update({
      where: { customerId: booking.customerId },
      data: { stamps: { increment: 1 } },
    });

    return { shouldPushWallet: true, customerId: updated.customerId };
  });

  if (result.shouldPushWallet) {
    await Promise.allSettled([
      pushApplePassKitApns(result.customerId),
      patchGoogleWalletObject(result.customerId),
    ]);
  }
}`,
    },
    {
      type: 'p',
      text: 'Notice how resilient this structure stays under real front-desk chaos: if a receptionist marks an appointment completed, switches it back to fix a service note, and completes it again, `stampAwarded` stays `true` so the client never receives an unintended second stamp. And if an upstream Apple or Google push endpoint hiccups momentarily, the database ledger stays accurate while web `/card` reflects the true count immediately.',
    },
    {
      type: 'h2',
      id: 'glitz-production-wallet-case-study',
      text: 'Shipped proof: how Glitz & Glamour Studio eliminated loyalty SaaS',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour Studio 10-stamp digital loyalty pass synced with Apple Wallet and Google Wallet',
      caption:
        'Production 10-stamp card in Glitz & Glamour Studio: completing a booking triggers idempotent `stampAwarded` logic across Apple PassKit, Google Wallet, web `/card`, and the Expo mobile app.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Before partnering with Projekts Vision, [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos and Vista, CA was paying a recurring third-party loyalty app fee that still forced front-desk staff to scan QR barcodes by hand at checkout. During busy weekend shifts, cashiers occasionally missed scans—leaving returning clients frustrated when their stamp totals fell behind.',
    },
    {
      type: 'p',
      text: 'We replaced that disconnected vendor tool directly inside their owned Next.js 16 and PostgreSQL platform:',
    },
    {
      type: 'ul',
      items: [
        '**First-party Apple PassKit & APNs:** Custom `/api/apple-wallet/v1/*` endpoints sign `.pkpass` cards and issue silent HTTP/2 APNs lock-screen refreshes whenever appointments complete.',
        '**Google Wallet REST with `RS256`:** Android passes sign cleanly via `jose` and update server-to-server without requiring customers to install extra software.',
        '**Idempotent completion & omnichannel parity:** The `stampAwarded` guard updates stamps once per finished appointment across native Wallets, the web `/card` view, and the optional Expo React Native (`0.81.5`) member app (`com.glitzandglamours.member`).',
        '**Built-in retention hooks:** Exact-day birthday spin rewards and `GLAM-XXXXXX` referral codes run inside the same PostgreSQL ledger—completely eliminating third-party loyalty vendor subscriptions.',
      ],
    },
    {
      type: 'h2',
      id: 'beyond-stamps-memberships-events-referrals',
      text: 'Other business pass types beyond 10-stamp punch cards',
    },
    {
      type: 'p',
      text: 'Once your PassKit signing pipeline and Google Wallet class definitions live inside your codebase, issuing additional pass types requires minimal extra effort:',
    },
    {
      type: 'ol',
      items: [
        '**Recurring service memberships:** Show remaining monthly washes, facial credits, or VIP renewal dates right on the back and front fields of the card.',
        '**Prepaid packages & gift vouchers:** Display live remaining balance updates after partial redemptions without printing disposable gift slips.',
        '**Event & appointment passes:** Deliver QR check-in passes showing exact arrival time, studio address, and pre-appointment prep notes right on the lock screen.',
        '**Referral & birthday rewards:** Surface unique referral codes (`GLAM-XXXXXX` style) or time-bounded birthday perks directly inside Wallet pass fields alongside deep links back to your booking calendar.',
      ],
    },
    {
      type: 'h2',
      id: 'wallet-only-vs-expo-mobile-companion',
      text: 'When Wallet passes alone are enough vs adding an Expo mobile app',
    },
    {
      type: 'p',
      text: 'Do you need a full App Store and Play Store binary just to run digital loyalty? Almost never on day one. If your core need is repeat stamp visibility, lock-screen convenience, and fast mobile booking in Safari or Chrome, pairing Apple & Google Wallet with a responsive web portal covers nearly every customer touchpoint.',
    },
    {
      type: 'p',
      text: 'When your roadmap expands into persistent push campaigns, rich photo-inspo browsing, or deeper member accounts, adding a cross-platform Expo React Native app on top of the exact same REST API and PostgreSQL ledger keeps business logic unified. We break down that decision step by step in our [Flutter vs React Native / Expo guide](/blog/flutter-vs-react-native-which-should-you-choose), or compare managed loyalty subscriptions against an owned build in the [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator).',
    },
    {
      type: 'h2',
      id: 'wallet-implementation-checklist-and-pricing',
      text: 'Pre-launch Wallet checklist & how fixed-quote pricing works',
    },
    {
      type: 'ul',
      items: [
        '**Own your developer accounts directly:** Register your Apple Developer Pass Type ID certificate and Google Wallet Issuer ID under your company entity—never an agency account.',
        '**Pair every Wallet card with a web fallback (`/card`):** Customers on older devices or shared work phones should still inspect stamps and referrals cleanly in any mobile browser.',
        '**Test certificate rotation and pass voids early:** Document certificate expiration reminders and cleanly handle voided or refunded bookings inside your admin console.',
        '**Lock scope with a fixed project quote:** Custom Wallet integrations are scoped individually under a written [fixed project quote](/pricing) tied to clear milestones, with zero hourly billing and full source code handover—plus optional monthly contracts only if you want ongoing feature care.',
      ],
    },
    {
      type: 'cta',
      title: 'Stop renting clunky third-party loyalty apps',
      text: 'Tell us how your team tracks visits or memberships today. We will scope an owned Apple & Google Wallet integration with clean database sync.',
      ctaLabel: 'Scope your Wallet loyalty pass',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Do customers have to download an app to use Apple or Google Wallet loyalty cards?',
      answer:
        'No. Apple Wallet is built into iOS and Google Wallet is standard across Android devices. Customers tap one link on your booking page or confirmation screen to save the pass directly, while a web `/card` view covers any browser fallback.',
    },
    {
      question: 'How do loyalty stamps update automatically without scanning QR codes at checkout?',
      answer:
        'When front-desk staff mark an appointment completed in your booking backend, an idempotent `stampAwarded` transaction increments the customer’s PostgreSQL balance once and triggers silent Apple APNs and Google Wallet REST `PATCH` refreshes automatically.',
    },
    {
      question: 'Who owns the Apple PassKit certificates and Google Wallet Issuer account?',
      answer:
        'Your business owns the Apple Developer organization, Pass Type ID certificates, Google Cloud service account, and full application source code—so you never face vendor lock-in or per-pass SaaS markups.',
    },
    {
      question: 'Can Wallet loyalty passes run alongside an existing booking website or Expo mobile app?',
      answer:
        'Yes. Because stamp logic lives in your shared backend API and database, web `/card` views, native Apple/Google Wallet cards, and an optional React Native / Expo app stay synchronized automatically.',
    },
    {
      question: 'How much does a custom Apple & Google Wallet loyalty build cost?',
      answer:
        'Every build is scoped individually depending on whether we are wiring Wallet passes into an existing booking system or building a full booking + loyalty platform—always under a written fixed project quote with zero hourly billing.',
    },
  ],
  published: true,
};
