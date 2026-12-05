import type { BlogPost } from '../types';

export const walletPassesVsLoyaltyAppPost: BlogPost = {
  slug: 'wallet-passes-vs-loyalty-app',
  title: 'Wallet Passes vs Loyalty App: Choosing Your Mobile Surface',
  seoTitle: 'Wallet Passes vs Loyalty App: Retention & Cost Guide',
  metaDescription:
    'Compare Wallet passes vs loyalty app builds across zero-install QR onboarding, $99/yr cert ops, shared APIs, and staged Expo launches. Plan your stack.',
  ogTitle: 'Wallet Passes vs Dedicated Loyalty App: Staged Launch Guide',
  excerpt:
    'Comparing Wallet passes vs a loyalty app comes down to buyer friction. Apple and Google Wallet passes win on instant checkout sign-up and lock-screen stamp views, while a native app earns its cost only when members repeat rich tasks like multi-photo uploads, chat, or offline forms.',
  category: 'Mobile & AI',
  cluster: 'Wallet loyalty',
  readingTime: '9 min read',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'Wallet passes vs loyalty app',
  secondaryKeywords: [
    'Apple Google Wallet vs mobile app',
    'companion app vs Wallet-only launch',
    'customer loyalty app install friction',
    'shared backend for Wallet and Expo app',
    'digital loyalty card vs native app cost',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  published: true,
  image: '/case-studies/glitz/mobile-member-companion.webp',
  ctaLabel: 'Scope the right mobile release',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'apple-google-wallet-development'],
  relatedSolutionSlug: 'salon-loyalty-software',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  sources: [
    {
      label: 'Apple Developer — Apple Wallet Get Started',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Apple Wallet passes display membership, barcodes, and live field updates inside the pre-installed iOS Wallet app.',
    },
    {
      label: 'Google for Developers — How Google Wallet Loyalty Classes and Objects Work',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work',
      claim: 'Google Wallet LoyaltyObjects render points, tiers, and deep links inside Google Wallet without a custom Android APK.',
    },
    {
      label: 'Expo Documentation — Development Builds FAQ',
      url: 'https://docs.expo.dev/develop/development-builds/faq/',
      claim: 'Custom native SDKs beyond Expo Go require building and testing custom Expo development binaries.',
    },
    {
      label: 'React Native Documentation — Platform-Specific Code',
      url: 'https://reactnative.dev/docs/platform-specific-code',
      claim: 'Cross-platform React Native apps still manage iOS and Android platform permissions, store policies, and OS-specific capabilities.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/wallet-passes-vs-loyalty-app-surfaces.svg',
      note: 'Staged three-surface architecture pairing Phase 1 native Wallet passes and responsive web /card with an optional Phase 2 Expo companion app.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio omnichannel setup running Apple/Google Wallet passes, Next.js 16.1.1 /card & /book routes, and Expo ~54.0.0 (React Native 0.81.5, com.glitzandglamours.member) on one PostgreSQL backend.',
    },
  ],
  takeaways: [
    'Never build an App Store binary just to show a punch count or QR code. Wallet passes plus a fast web portal launch sooner and convert far more buyers.',
    'Fund a React Native / Expo app only when buyers repeat multi-step tasks that a pass card cannot hold.',
    'Run one shared REST API and PostgreSQL ledger across web, Wallet, and app so stamp counts never split.',
  ],
  diagram: {
    title: 'Staged Mobile Loyalty Rollout',
    status: 'Product scoping',
    steps: [
      { code: '01', title: 'Map Buyer Tasks', detail: 'Split simple card checks from multi-step interactive work.' },
      { code: '02', title: 'Phase 1: Wallet + Web', detail: 'Ship Apple/Google Wallet cards plus SSR /card and /book.' },
      { code: '03', title: 'Watch Real Use', detail: 'Track sign-ups, slot changes, and repeat member habits.' },
      { code: '04', title: 'Phase 2: Expo App', detail: 'Add an Expo app on the same API only when earned.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Weighing **Wallet passes vs loyalty app** builds comes down to what your buyer actually does between visits. Pick Apple Wallet and Google Wallet passes when the main job is fast checkout sign-up, lock-screen stamp views, and counter lookup. Fund a native app only when buyers repeat rich tasks like photo uploads, chat, or offline forms.',
    },
    {
      type: 'p',
      text: 'Shop owners often hear two extreme pitches. Pass SaaS vendors claim apps are dead. App agencies pitch $50,000 iOS and Android builds when buyers only want to check how many visits remain until a free facial. As part of our [Wallet loyalty cards for business](/blog/apple-google-wallet-loyalty-cards-for-business) cluster, this guide shares a three-surface plan from our [mobile app development](/services/mobile-app-development) and [Apple & Google Wallet development](/services/apple-google-wallet-development) builds.',
    },
    {
      type: 'h2',
      id: 'comparing-wallet-passes-vs-loyalty-app-by-task',
      text: 'Comparing Wallet passes vs loyalty app surfaces by buyer task',
    },
    {
      type: 'p',
      text: 'A pass, a mobile site, and an installed app are three screens over one database. Per [Apple Wallet setup docs](https://developer.apple.com/wallet/get-started/) and [Google Wallet loyalty docs](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work), a wallet pass is a structured card, not a full app. It shows stamp fields, strip art, QR codes, and web links, but it cannot host calendar pickers, photo uploaders, or card checkout.',
    },
    {
      type: 'image',
      src: '/diagrams/wallet-passes-vs-loyalty-app-surfaces.svg',
      alt: 'Staged architecture comparing Wallet passes vs loyalty app alongside a responsive web portal',
      caption:
        'Phase 1 pairs zero-download Apple and Google Wallet passes with a mobile web portal (/card and /book). Phase 2 adds an optional Expo app on the same database.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Matching real buyer tasks to the smallest mobile screen that works.',
      columns: [
        'Buyer task',
        'Wallet pass only',
        'Pass + web (`/card` & `/book`)',
        'Pass + companion app',
      ],
      rows: [
        [
          'Join in 5 seconds at checkout.',
          'Great fit (1 tap, zero install).',
          'Great fit plus browser backup.',
          'Steep drop-off if app is forced.',
        ],
        [
          'Check live stamps or credits.',
          'Great fit on lock screen.',
          'Same count in Safari or Chrome.',
          'Works, but must open app.',
        ],
        [
          'Book, move slot, or pay deposit.',
          'No calendar UI on a pass.',
          'Back-of-pass link opens `/book`.',
          'Native tabs for weekly rebooking.',
        ],
        [
          'Upload inspo photos or sign forms.',
          'Not supported on card.',
          'Mobile web wizard fits well.',
          'Best when used every week.',
        ],
        [
          'Fill offline field forms with sync.',
          'Not supported.',
          'Weak browser offline storage.',
          'Built for local queue and sync.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'enrolment-friction-vs-between-visit-engagement',
      text: 'Checkout sign-up friction vs between-visit habits',
    },
    {
      type: 'p',
      text: 'Picture the exact moment a buyer joins your rewards club. They just finished a haircut, brow wax, or coffee order and are standing at the till or reading a booking text. Every extra tap between "Want rewards?" and "Saved" costs you members.',
    },
    {
      type: 'p',
      text: 'A native app asks that buyer to open the App Store or Google Play, scan Face ID, wait on a 60 MB download over weak shop Wi-Fi, open the app, create a login, type an SMS code, and answer push pop-ups. Most busy people skip that chore and never install it later.',
    },
    {
      type: 'p',
      text: 'A Wallet save link skips the app store. Because the buyer already signed in while booking online (or tapped one SMS link), one press drops the signed card into Apple Wallet or Google Wallet. You win the sign-up while effort sits near zero.',
    },
    {
      type: 'h2',
      id: 'why-wallet-plus-web-portal-beats-premature-apps',
      text: 'Why Wallet passes plus a web portal beat early app builds',
    },
    {
      type: 'p',
      text: 'Many teams think that because a pass cannot move appointments or collect waivers, they must build a native app right away. In real life, pairing **Wallet passes + a fast server-rendered web portal** covers both jobs at a fraction of the cost:',
    },
    {
      type: 'ul',
      items: [
        '**One-tap links on the card:** Both Apple (`backFields` links) and Google (`linksModuleData`) let you put tap links right on the pass—like "Book next visit," "Refer a friend," or "View perks"—opening your mobile site at once.',
        '**Backup for every phone:** Not every buyer uses Apple Wallet or Google Play Services. A clean `/card` web page lets every member view stamps, copy referral links, or re-save a pass on a new phone.',
        '**Instant web deploys:** When you change deposit rules, add a seasonal bundle, or tweak reward terms, a Next.js web update goes live in minutes with zero App Store review wait.',
      ],
    },
    {
      type: 'h2',
      id: 'when-tasks-justify-expo-companion-app',
      text: 'When repeated buyer tasks earn an Expo companion app',
    },
    {
      type: 'p',
      text: 'When *does* a dedicated app pay off? Scope an app when buyers repeat an interactive task often enough that native screens clearly beat mobile Safari or Chrome:',
    },
    {
      type: 'ol',
      items: [
        '**Weekly rebooking habits:** High-frequency gyms, wash clubs, or commuter cafés where Face ID two-tap rebooking saves regulars real time.',
        '**Photo uploads, AI chat, and push inbox:** Workflows where members browse lookbooks, send camera roll photos to a chat thread, and check a saved message inbox.',
        '**Device sensors or offline queues:** Field service, Bluetooth access passes, or low-signal forms that must save on device and sync later.',
      ],
    },
    {
      type: 'p',
      text: 'When your volume hits that mark, you keep your Wallet cards live. You add the app on top of your [shared web and mobile backend](/solutions/web-mobile-shared-backend) so casual guests keep their lock-screen pass while power users install the app. Weighing mobile stacks for Phase 2? Read our [Flutter vs React Native / Expo guide](/blog/flutter-vs-react-native-which-should-you-choose).',
    },
    {
      type: 'h2',
      id: 'hidden-mobile-engineering-duties',
      text: 'Hidden app duties: store reviews, SDK builds, and old binaries',
    },
    {
      type: 'p',
      text: 'Sharing TypeScript code between web and mobile does not make app upkeep free. Plan for four real duties before signing off on a native app:',
    },
    {
      type: 'ul',
      items: [
        '**Custom builds beyond Expo Go:** Per [Expo development build docs](https://docs.expo.dev/develop/development-builds/faq/) and [React Native platform code docs](https://reactnative.dev/docs/platform-specific-code), native Apple Sign-In, Wallet bridges, and custom push kits need custom iOS and Android dev binaries rather than stock Expo Go.',
        '**Support for old app versions:** Web visitors always run today’s code. App users often keep a 6-month-old build on their phone. Your REST API must keep old fields working and show clean "update required" screens when needed.',
        '**App Store rules 4.2 and 5.1.1(v):** Apple rejects thin web wrappers or plain punch cards under Guideline 4.2, and requires in-app account deletion whenever users can sign up.',
        '**Yearly OS updates:** New iOS, Android target-SDK, and Xcode rules require yearly maintenance even if your features stay the same. Compare 24-month app vs Wallet costs in our [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator).',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-staged-architecture-glitz',
      text: 'Shipped staged build: Glitz & Glamour Studio in San Marcos, CA',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'One PostgreSQL loyalty ledger across Wallet, web, and Expo.',
      text: 'At Glitz & Glamour Studio (935 W San Marcos Blvd, Suite 101, San Marcos, CA), guests never hit a forced app wall at checkout, yet regulars who want the app see the exact same stamp count.',
    },
    {
      type: 'p',
      text: 'In our live build for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), one Next.js `16.1.1` and PostgreSQL server powers all three buyer views at once:',
    },
    {
      type: 'ul',
      items: [
        '**View 1 — Apple & Google Wallet cards:** Clients save their 10-stamp VIP card in one tap after booking, and finished visits push silent updates.',
        '**View 2 — Fast SSR web portal (`/card`, `/book`, `/sign/[token]`):** Runs multi-service booking, health forms, bilingual event contracts, and browser card recovery.',
        '**View 3 — Expo `~54.0.0` app (`com.glitzandglamours.member`):** Built on React Native `0.81.5` with tabbed booking, gallery, Kitty 2.0 AI chat, push inbox, and iOS Apple Sign-In (while native Google Sign-In stays marked Coming Soon until needed)—all reading the same stamps, spins, and `GLAM-*` referrals.',
      ],
    },
    {
      type: 'p',
      text: 'See how this setup works for salons on our [salon loyalty software](/solutions/salon-loyalty-software) page, check how [fixed project quotes](/pricing) split Phase 1 from Phase 2, or browse more build notes on our [insights and guides hub](/blog).',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/mobile-member-companion.webp',
      alt: 'Glitz & Glamour Studio React Native Expo mobile member companion app synced with Wallet passes',
      caption:
        'Expo companion mobile app for Glitz & Glamour Studio sharing one PostgreSQL loyalty ledger with Apple Wallet, Google Wallet, and the Next.js web portal.',
      width: 1200,
      height: 750,
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Apple Developer — Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/) — Built-in iOS pass display and setup.',
        '[Google for Developers — How Google Wallet Loyalty Classes and Objects Work](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) — Android pass objects without a custom APK.',
        '[Expo Documentation — Development Builds FAQ](https://docs.expo.dev/develop/development-builds/faq/) — Custom native binaries beyond Expo Go.',
        '[React Native Documentation — Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code) — Managing iOS and Android OS differences.',
      ],
    },
    {
      type: 'cta',
      title: 'Unsure whether to launch Wallet-first or add a companion app?',
      text: 'Share your buyer workflow. We will tell you plainly whether Wallet passes + web cover Phase 1—and quote the smallest build that works.',
      ctaLabel: 'Plan your mobile & Wallet scope',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Will Apple reject a loyalty app that only shows a stamp card and QR code?',
      answer:
        'Often yes. Apple App Store Guideline 4.2 requires lasting app utility beyond a static card or simple site wrapper, and points membership cards toward Apple Wallet.',
    },
    {
      question: 'Can we launch Apple and Google Wallet passes first and add an app next year?',
      answer:
        'Yes—and for most service brands that is the smartest path. Keep your Phase 1 loyalty rules and member accounts in an owned backend API, and a Phase 2 Expo app plugs right into the same balances.',
    },
    {
      question: 'How do buyers book or move appointments if we only ship Wallet passes?',
      answer:
        'Place direct links on the back of the Apple Wallet card and in the Google Wallet links module that open your mobile `/book` or `/my-bookings` web pages in one tap.',
    },
    {
      question: 'What happens when a buyer uses a phone without Apple Wallet or Google Wallet?',
      answer:
        'Every Wallet launch should include a signed-in web `/card` page showing the live stamp count, referral code, and lookup ID in any mobile browser.',
    },
    {
      question: 'Why does a companion app cost more over 24 months than Wallet passes?',
      answer:
        'Native apps need Apple and Google store accounts, privacy labels, custom SDK builds, API support for users on old app versions, and yearly iOS and Android SDK updates.',
    },
  ],
};
