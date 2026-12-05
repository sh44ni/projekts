import type { ServiceItem } from '../types';

export const mobileAppDevelopmentService: ServiceItem = {
  slug: 'mobile-app-development',
  title: 'Mobile app development',
  h1: 'Custom mobile app development for customers and teams',
  seoTitle: 'Custom Mobile App Development Services | Projekts Vision',
  ogTitle: 'Custom Mobile App Development — iOS, Android, Expo & Wallet Passes',
  metaDescription:
    'Custom mobile app development services for iOS, Android, and Wallet passes on one shared backend—fixed project quotes and owned store keys. Scope yours.',
  primaryKeyword: 'custom mobile app development services',
  secondaryKeywords: [
    'mobile app development services',
    'cross-platform mobile app development services',
    'iOS and Android app development',
    'React Native Expo app development',
    'Apple Wallet and Google Wallet integration',
  ],
  searchIntent: 'commercial',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  sources: [
    {
      label: 'Apple Developer — App Review Guidelines (§5.1.1(v) Account Deletion)',
      url: 'https://developer.apple.com/app-store/review/guidelines/',
      claim: 'Apps that let users create an account must also let them delete that account inside the app.',
    },
    {
      label: 'Apple Developer — Wallet Get Started',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Apple PassKit signs .pkpass files with your cert and pushes silent card updates over APNs.',
    },
    {
      label: 'Google Play Console Help — Prepare your app for review',
      url: 'https://support.google.com/googleplay/android-developer/answer/9859152',
      claim: 'Play Console launches need accurate Data Safety forms, current target SDKs, and test login notes.',
    },
    {
      label: 'Expo Documentation — EAS Build & Submit',
      url: 'https://docs.expo.dev/build/introduction/',
      claim: 'EAS Build compiles signed iOS IPA and Android AAB releases from one shared TypeScript repo.',
    },
  ],
  evidence: [
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio Expo ~54.0.0 / React Native 0.81.5 member app (com.glitzandglamours.member) sharing live REST routes with Next.js 16.1.1 and PassKit / Google Wallet stamping.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Live 10-stamp loyalty card synced across Apple Wallet, Google Wallet, web /card, and the Expo phone app.',
    },
  ],
  pricingModel: 'project',
  shortLine:
    'Fast iOS and Android apps, native Wallet loyalty cards, and shared web backends with full store handover.',
  tags: ['iOS & Android', 'Cross-platform', 'Store launch'],
  preview: 'phone',
  previewCaption:
    'Illustrative phone view wired to a shared REST API and server stamp ledger.',
  workbenchH2: 'Custom mobile app development built on one shared backend',
  painPointsHeading: '4 signs your product needs custom mobile app development',
  whatWeBuildHeading: 'iOS, Android, and Wallet apps we build',
  useCasesHeading: 'Phone workflows shipped with our custom mobile app development',
  heroScene: {
    src: '/services/mobile-app-development.webp',
    alt: 'Hands testing an iOS and Android build delivered by our mobile app development services in studio',
    contextLabel: 'iOS, Android & Wallet apps',
    caption: 'Built for one-hand speed, push alerts, shared APIs, and smooth store reviews.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Mobile Release Lead',
  proboTip: 'One shared TypeScript and REST setup keeps iOS, Android, Wallet cards, and staff web desks in step.',
  contactScene: 'mobile',
  intro:
    'Our custom mobile app development services deliver fast iOS and Android apps, native Apple and Google Wallet passes, and shared web backends that keep customer and team data in sync. Every build ships on a written fixed project quote with store launch help and client-owned developer accounts. When repeat buyers book slots, receive push alerts, or earn stamps each month, we build phone screens that finish the task in two taps.',
  painPoints: [
    {
      title: 'Two native codebases double your spend',
      detail:
        'Paying separate Swift and Kotlin teams forces you to build, test, and fix every screen and API field twice.',
    },
    {
      title: 'Browser tabs lose repeat client visits',
      detail:
        'Buyers forget mobile links between visits. Home-screen apps, push alerts, and lock-screen Wallet cards stay one tap away.',
    },
    {
      title: 'Split backends cause sync bugs',
      detail:
        'Putting price or stamp math inside phone code makes bookings and balances drift from your staff web desk.',
    },
    {
      title: 'Store rejections block launch week',
      detail:
        'Missing privacy forms, absent account deletion screens, or missing test logins often bounce first App Store submissions.',
    },
  ],
  whatWeBuild: [
    'Cross-platform iOS and Android apps in React Native and Expo (or Flutter when custom 2D drawing fits best).',
    'Direct [Apple and Google Wallet pass systems](/services/apple-google-wallet-development) with automatic server-pushed stamp updates.',
    'Member booking, referral, push inbox, and account apps tied to your live web platform.',
    'Field checklist and photo capture apps with local offline queues for weak cell zones.',
    'Shared PostgreSQL and REST backends serving iPhone, Android, and staff web panels together.',
  ],
  deliverables: [
    'Signed iOS (TestFlight / App Store) and Android (AAB / Google Play) code in your Git repo.',
    'Client-owned Apple and Google store setup, signing keys, APNs/FCM push keys, and EAS build scripts.',
    'Shared API routes with token auth, version checks, and server-side business rules.',
    'Store screenshots, Data Safety answers, reviewer test logins, and clear release runbooks.',
  ],
  useCases: [
    {
      title: 'Member booking & loyalty phone app',
      body:
        'Clients browse services, book visits, read push alerts, verify email OTPs, or use Apple Sign-In while staff run one web console.',
      example:
        'Shipped proof: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, CA runs an Expo ~54.0.0 and React Native 0.81.5 app (`com.glitzandglamours.member`) sharing live APIs with Next.js 16 (keeping Google Sign-In marked Coming Soon until OAuth parity is needed).',
    },
    {
      title: 'Apple & Google Wallet loyalty cards',
      body:
        'Studios skip checkout QR scanners. Completing a booking on the server pushes a fresh stamp straight to the client’s phone wallet.',
      example:
        'Shipped proof: Glitz links [salon loyalty software](/solutions/salon-loyalty-software) to Apple PassKit HTTP/2 APNs push and Google Wallet RS256 REST updates behind an idempotent `!booking.stampAwarded` guard.',
    },
    {
      title: 'Companion apps for web portals & MVPs',
      body:
        'Teams with an active [web application](/services/web-application-development) or a phone-first [startup MVP](/services/mvp-development) add iOS and Android apps on top of their current tables.',
      example:
        'System pattern: see how our [shared web and mobile backend](/solutions/web-mobile-shared-backend) unifies logins, uploads, and push alerts.',
    },
    {
      title: 'Field inspection & photo queues',
      body:
        'Crews log site notes and photos on phones during visits. Items wait safely on the device until cell or Wi-Fi signal returns.',
      example:
        'Scope rule: offline writes always lock clear conflict rules up front so two field techs never overwrite one job silently.',
    },
  ],
  comparison: {
    title: 'React Native vs Flutter vs native vs Wallet passes',
    intro:
      'Not every mobile task needs a full store download. Compare all four paths below, or read our [Flutter vs React Native guide](/blog/flutter-vs-react-native-which-should-you-choose) and [Wallet passes vs app guide](/blog/wallet-passes-vs-loyalty-app).',
    columns: ['Approach', 'Best fit', 'Code reuse', 'User install', 'Main trade-off'],
    rows: [
      ['React Native & Expo', 'Sharing TypeScript and APIs with Next.js.', 'High on iOS, Android, web.', 'App Store & Play install.', 'Custom sensors need native bridges.'],
      ['Flutter', 'Custom 2D canvas UI across devices.', 'High on iOS and Android.', 'App Store & Play install.', 'Separate Dart stack from web JS.'],
      ['Swift & Kotlin', 'Low-level BLE, ARKit, or watchOS.', 'Zero (two codebases).', 'App Store & Play install.', 'Highest cost and double upkeep.'],
      ['Wallet + Mobile Web', 'Stamp cards, tickets, and fast bookings.', '100% shared with web.', 'Two taps; no store app.', 'Compact pass layout vs full app.'],
    ],
  },
  bodySections: [
    {
      id: 'wallet-vs-standalone-app',
      h2: 'Apple and Google Wallet passes vs a full store app',
      paragraphs: [
        'Many salons, clinics, and shops get faster loyalty sign-ups from native Wallet cards than a 60 MB app install. Check 24-month math in our [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator) and read our [Wallet loyalty cards business guide](/blog/apple-google-wallet-loyalty-cards-for-business).',
        'Per [Apple Wallet setup docs](https://developer.apple.com/wallet/get-started/), we sign `.pkpass` files with your cert, push silent APNs updates, and issue RS256 Google Wallet cards. When buyers later need galleries, chat, or rebooking, we ship an [Expo EAS Build](https://docs.expo.dev/build/introduction/) iOS and Android app on the exact same PostgreSQL tables.',
      ],
    },
    {
      id: 'shared-backend-offline-stores',
      h2: 'Shared backends, offline limits, and store ownership',
      paragraphs: [
        'We keep price math, slot locks, and role rules inside one typed API shared with your [custom software](/services/custom-software-development), using version headers to warn old app builds cleanly. Every login app includes in-app account deletion per [Apple Guideline 5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/) and Data Safety forms matching the [Google Play review checklist](https://support.google.com/googleplay/android-developer/answer/9859152).',
        'Your company owns the Apple ($99/year) and Google Play (one-time developer registration) accounts directly. Read-only views cache offline right away, while offline edits to shared slots lock explicit conflict rules before code starts.',
      ],
    },
    {
      id: 'fit-limits-acceptance',
      h2: 'When a mobile app fits, upkeep costs, and device checks',
      paragraphs: [
        'Build a dedicated app when repeat member tasks, camera uploads, push alerts, or field forms beat mobile web; see our [mobile app cost guide](/blog/how-much-does-it-cost-to-build-a-mobile-app). Plan for yearly SDK bumps and push cert renewals via your own devs or an optional [monthly care plan](/pricing).',
        'Before store submission, we test four checks on real phones: denied permissions, dropped Wi-Fi mid-save, an older app build call, and password reset plus full account deletion.',
      ],
    },
    {
      id: 'sources',
      h2: 'Sources',
      paragraphs: [
        '1. [Apple App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) for account deletion and Apple Sign-In.',
        '2. [Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/) for PassKit certs and APNs updates.',
        '3. [Google Play Launch Checklist](https://support.google.com/googleplay/android-developer/answer/9859152) for Data Safety and SDK rules.',
        '4. [Expo EAS Build Docs](https://docs.expo.dev/build/introduction/) for signed iOS and Android builds.',
      ],
    },
  ],
  stack: [
    {
      name: 'React Native 0.81+ & Expo 54',
      why: 'Builds smooth iOS and Android screens from one TypeScript repo with cloud EAS builds.',
    },
    {
      name: 'Flutter (where canvas fits)',
      why: 'Strong pick when custom 2D graphics matter more than sharing code with Next.js.',
    },
    {
      name: 'Apple PassKit & Google Wallet',
      why: 'Sends signed `.pkpass` files, APNs pushes, and RS256 cards with zero per-pass SaaS fees.',
    },
    {
      name: 'PostgreSQL & REST API',
      why: 'Keeps logins, bookings, push tokens, and staff edits synced across phones and web.',
    },
  ],
  timeline: [
    {
      label: 'Phase 01',
      title: 'Scope, accounts & quote',
      body: 'We lock iOS, Android, and Wallet scope, open your store accounts early, and sign a fixed quote.',
    },
    {
      label: 'Phase 02',
      title: 'Thumb UI & API specs',
      body: 'We design one-hand flows and offline states via [product design](/services/product-design) while locking API shapes.',
    },
    {
      label: 'Phase 03',
      title: 'TestFlight & Play tracks',
      body: 'Your team tests signed preview apps on real iPhones and Android phones against staging data.',
    },
    {
      label: 'Phase 04',
      title: 'Store review & handover',
      body: 'We submit store listings and demo notes under your accounts, clear review, and hand over keys.',
    },
  ],
  costDrivers: {
    title: 'Mobile app budget & timeline factors',
    status: 'Written quote clarity',
    steps: [
      {
        code: '01',
        title: 'Platform mix',
        detail: 'One shared Expo app costs far less than separate Swift and Kotlin builds.',
      },
      {
        code: '02',
        title: 'API readiness',
        detail: 'Reusing a clean live backend saves weeks over building new tables.',
      },
      {
        code: '03',
        title: 'Push & offline',
        detail: 'APNs/FCM alerts, camera uploads, and offline queues add device tests.',
      },
      {
        code: '04',
        title: 'Store rules',
        detail: 'Apple Sign-In, OTP codes, account deletion, and reviewer demo setups.',
      },
    ],
  },
  processSummary: [
    'Lock phone tasks, store ownership, offline rules, and API specs in a fixed quote.',
    'Test thumb-friendly screen flows before wiring native camera or push modules.',
    'Ship TestFlight and Google Play internal builds connected to staging servers.',
    'Pass App Store and Play review under your accounts and transfer full repo control.',
  ],
  proofPillarId: 'wallet-loyalty',
  proofScreens: ['glitz-mobile-member-companion', 'glitz-wallet-dual-passes'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['apple-google-wallet-development', 'web-application-development', 'mvp-development', 'product-design'],
  relatedPostSlugs: [
    'how-much-does-it-cost-to-build-a-mobile-app',
    'flutter-vs-react-native-which-should-you-choose',
    'wallet-passes-vs-loyalty-app',
    'apple-google-wallet-loyalty-cards-for-business',
  ],
  faqs: [
    {
      question: 'How much do mobile app development services cost?',
      answer:
        'Companion apps, Wallet cards, and iOS and Android builds use a written fixed quote before code starts—never hourly. Read our [mobile app cost guide](/blog/how-much-does-it-cost-to-build-a-mobile-app) and check [fixed quotes and monthly plans](/pricing).',
    },
    {
      question: 'Should we pick React Native, Flutter, or separate native apps?',
      answer:
        'Most booking and portal products win with React Native and Expo so iOS and Android share TypeScript types with your web backend. Separate Swift and Kotlin code only fits deep hardware needs.',
    },
    {
      question: 'Who owns the Apple Developer and Google Play accounts?',
      answer:
        'Your business owns both store accounts, bundle IDs, signing certs, and Git code from day one. You pay Apple ($99/year) and Google Play (one-time developer registration) directly.',
    },
    {
      question: 'Do you handle App Store and Google Play review?',
      answer:
        'Yes. We prepare store screenshots, Data Safety forms, account deletion screens, and reviewer demo logins, then answer review notes until approved.',
    },
    {
      question: 'Can the mobile app share the same database as our website?',
      answer:
        'Yes. One PostgreSQL database and typed API keeps bookings, loyalty stamps, and staff edits synced everywhere.',
    },
    {
      question: 'Do we need a full app if we only want loyalty stamp cards?',
      answer:
        'Often no. Many studios launch web booking plus Apple and Google Wallet passes first so clients save cards in two taps, adding a store app later if needed.',
    },
    {
      question: 'How do yearly iOS and Android updates work after launch?',
      answer:
        'Your own devs can run updates with our EAS runbooks, or you can use a clear monthly plan for SDK bumps, cert renewals, and new features.',
    },
  ],
  published: true,
};
