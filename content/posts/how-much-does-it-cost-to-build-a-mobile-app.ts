import type { BlogPost } from '../types';

export const mobileAppCostPost: BlogPost = {
  slug: 'how-much-does-it-cost-to-build-a-mobile-app',
  title: 'How much does it cost to build a mobile app? (Scope & pricing guide)',
  seoTitle: 'Mobile App Development Cost Guide | Projekts Vision',
  metaDescription:
    'What drives mobile app cost: iOS and Android scope, shared backends, Apple and Google Wallet alternatives, fixed quotes, and monthly maintenance.',
  excerpt:
    'Why arbitrary app price brackets mislead buyers—and how shared backends, React Native / Expo parity, native Wallet passes, fixed project quotes, and monthly maintenance actually shape mobile budgets.',
  category: 'Mobile & AI',
  cluster: 'Mobile',
  readingTime: '9 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-11-27',
  image: '/services/mobile-app-development.webp',
  ctaLabel: 'Request a fixed mobile app quote',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'web-application-development', 'mvp-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  takeaways: [
    'Mobile app cost depends on backend readiness, role complexity, offline/push resilience, and store compliance—never screen count alone.',
    'Before commissioning full App Store and Play Store binaries, check whether direct Apple Wallet & Google Wallet passes solve loyalty or check-in faster.',
    'Every build is scoped under a written fixed project quote, paired with optional monthly maintenance contracts—never hourly billing or timesheets.',
  ],
  diagram: {
    title: 'Mobile App Scoping & Cost Drivers',
    status: 'Fixed-quote clarity',
    steps: [
      { code: '01', title: 'Check Backend State', detail: 'Reuse existing PostgreSQL/REST API or scope server build' },
      { code: '02', title: 'Pick Mobile Surface', detail: 'Wallet passes + mobile web vs Expo iOS & Android app' },
      { code: '03', title: 'Lock Native Edges', detail: 'Define push notifications, offline queues & role rules' },
      { code: '04', title: 'Quote & Maintain', detail: 'Fixed milestone quote upfront + optional monthly OS care' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'info',
      title: 'How mobile app pricing works at Projekts Vision',
      text: 'Every build is scoped individually and locked in a written fixed project quote before development starts, paired with optional monthly maintenance contracts for ongoing OS updates and new features. We never bill hourly, track timesheets, or guess arbitrary price brackets.',
    },
    {
      type: 'p',
      text: 'Search for mobile app pricing online and you will immediately run into automated calculators and neat tables claiming a "simple app" lands in one invented dollar range while a "complex app" lands in another. Those numbers look comforting on a blog page, yet collapse the moment real engineering begins—because two ten-screen mobile apps can carry completely different backend, security, and store-compliance workloads.',
    },
    {
      type: 'p',
      text: 'One client already runs a live PostgreSQL REST API and only needs a clean customer booking companion. Another needs user accounts, multi-branch permissions, payment webhooks, offline field-photo queues, push notifications, and an admin web console built from zero. Through our [mobile app development services](/services/mobile-app-development), we scope builds around **technical surface area** rather than arbitrary screen multipliers.',
    },
    {
      type: 'h2',
      id: 'six-mobile-cost-drivers',
      text: 'The 6 engineering drivers that determine mobile app cost',
    },
    {
      type: 'p',
      text: 'Whether you are launching a consumer member app, a field-technician utility, or a companion to an existing web platform, six concrete factors move your written milestone quote up or down.',
    },
    {
      type: 'h3',
      id: 'driver-backend-readiness',
      text: '1. Existing backend API vs greenfield server engineering',
    },
    {
      type: 'p',
      text: 'The phone interface is rarely the heaviest piece of a mobile project. If your business already runs a clean [web application](/services/web-application-development) with authenticated REST endpoints and normalized PostgreSQL tables, a mobile client reuses those exact validation contracts and business rules. If no API exists yet, the project quote includes designing the database, authentication tokens, staff admin dashboard, and server hosting alongside the mobile screens.',
    },
    {
      type: 'h3',
      id: 'driver-platform-architecture',
      text: '2. Cross-platform codebase vs separate native binaries',
    },
    {
      type: 'p',
      text: 'Shipping independent Swift (iOS) and Kotlin (Android) repositories duplicates engineering effort on every screen, animation, and validation rule. Building one cross-platform codebase keeps iOS and Android moving in lockstep. We also stay completely transparent about our portfolio proof: **our shipped production mobile apps run React Native with Expo paired with native Apple Wallet and Google Wallet passes—we do not currently showcase a shipped client Flutter build.** Explore how those options compare in our [Flutter vs React Native / Expo guide](/blog/flutter-vs-react-native-which-should-you-choose).',
    },
    {
      type: 'h3',
      id: 'driver-offline-and-push',
      text: '3. Offline resilience, background sync, and push notifications',
    },
    {
      type: 'p',
      text: 'An app used inside offices on reliable Wi-Fi needs straightforward loading and error states. By contrast, field inspection apps or delivery checklists used in basements and rural job sites require local transaction queues, client-generated idempotency keys, and conflict-safe photo retries once connectivity returns. Similarly, deep-linked APNs/FCM push notifications and real-time chat updates add server event plumbing.',
    },
    {
      type: 'h3',
      id: 'driver-roles-and-ui-states',
      text: '4. User roles, permissions, and UI edge states',
    },
    {
      type: 'p',
      text: 'A single customer-facing experience has a tight screen tree. Supporting both customers and staff or field contractors inside the same app doubles permission boundaries, navigation drawers, and verification views. Designing empty lists, inline error recovery, safe-area keyboard behavior, and touch targets upfront via [product design](/services/product-design) stops mid-sprint rewrites.',
    },
    {
      type: 'h3',
      id: 'driver-native-integrations',
      text: '5. Wallet passes, payments, and third-party SDKs',
    },
    {
      type: 'p',
      text: 'Cryptographic Apple PassKit (`.pkpass` + APNs silent updates), Google Wallet REST (`RS256` tokens), biometric sign-in, camera barcode scanning, and payment processor compliance each require dedicated testing on physical iOS and Android hardware rather than simulators alone.',
    },
    {
      type: 'h3',
      id: 'driver-store-compliance',
      text: '6. App Store & Google Play Console compliance and release prep',
    },
    {
      type: 'p',
      text: 'Getting approved by Apple and Google takes deliberate engineering work: privacy nutrition disclosures, in-app account deletion flows where user registration exists, reviewer demo accounts, screenshots across device sizes, and properly signed TestFlight and Play Internal tracks under your company developer accounts.',
    },
    {
      type: 'h2',
      id: 'mobile-delivery-shapes-compared',
      text: 'Comparing mobile delivery paths by scope and pricing model',
    },
    {
      type: 'p',
      text: 'Rather than guessing generic dollar brackets that vary wildly by business rules, compare which architectural shape actually fits your customer loop today:',
    },
    {
      type: 'table',
      caption: 'Four mobile project shapes compared by engineering surface and agreement type',
      columns: ['Mobile delivery shape', 'Backend & API scope', 'Native / store surface', 'Pricing model', 'Best suited for'],
      rows: [
        [
          'Mobile Web + Apple & Google Wallet Passes',
          'Server PassKit `.pkpass`, RS256 Google tokens & booking triggers',
          'Lock-screen native Wallets—zero App Store install friction',
          'Fixed project quote (tailored to scope)',
          'Salons, studios, memberships & repeat local loyalty cards',
        ],
        [
          'Focused Companion App (Existing API)',
          'Reuses live Next.js / PostgreSQL REST endpoints & auth',
          'Signed iOS + Android React Native / Expo client',
          'Fixed project quote',
          'Businesses adding phone convenience onto an established web portal',
        ],
        [
          'Greenfield V1 Mobile App + Shared Backend',
          'New PostgreSQL database, auth, REST API & staff admin console',
          'iOS + Android binaries, TestFlight/Play tracks & store approval',
          'Fixed project quote (phased milestones)',
          'Startups & operations teams launching a phone-first [MVP](/services/mvp-development)',
        ],
        [
          'Post-Launch OS Upgrades & Feature Care',
          'API additions, crash diagnostics & dependency security updates',
          'Xcode / iOS SDK bumps, Play target API updates & EAS releases',
          'Optional monthly contract',
          'Live mobile products needing steady upkeep without hourly tickets',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'wallet-pass-shortcut-and-glitz-proof',
      text: 'Shipped proof: sharing one backend across web, Wallet passes, and Expo mobile',
    },
    {
      type: 'p',
      text: 'Before funding a full App Store and Play Store binary, ask one candid question: **do customers genuinely need to download an app to get value?** For many service businesses, forcing a new customer at checkout to search an app store, download fifty megabytes, and verify an email password kills adoption on the spot.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour 10-stamp digital loyalty pass synchronized across Apple Wallet, Google Wallet, and Expo mobile',
      caption:
        'Single backend in production: Glitz & Glamour Studio updates customer loyalty stamps automatically across Apple Wallet, Google Wallet, web `/card`, and the Expo React Native (`0.81.5`) member app.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), customers receive first-party Apple Wallet and Google Wallet cards tied directly to the salon’s PostgreSQL ledger—so marking an appointment completed updates lock-screen stamps automatically with zero manual barcode scanning. Alongside that instant Wallet experience and the Next.js 16 web portal, returning clients can also use the React Native / Expo (`0.81.5`) member app (`com.glitzandglamours.member`) backed by the exact same REST API endpoints. Keeping pricing, availability, and stamp idempotency (`stampAwarded`) on the server guarantees mobile, web, and Wallet cards never drift out of sync.',
    },
    {
      type: 'h2',
      id: 'fixed-quotes-vs-hourly-and-monthly-care',
      text: 'Fixed project quotes, optional monthly maintenance, and zero hourly billing',
    },
    {
      type: 'p',
      text: 'Mobile projects suffer badly under hourly billing. When an agency bills by the hour, store review rejections, keyboard-avoidance quirks on small Android screens, or third-party SDK updates turn directly into larger client invoices. At Projekts Vision, **we never bill hourly, run timesheets, or issue open-ended time-and-materials estimates**—read our full [pricing policy](/pricing).',
    },
    {
      type: 'ul',
      items: [
        '**Written fixed project quotes for new builds:** Whether you need focused scoping, Wallet integrations, companion modules, or a complete V1 mobile release, every build is broken into plain-English milestones with a locked total price agreed before coding begins.',
        '**Optional monthly maintenance contracts post-launch:** Apple and Google release major OS and SDK requirements every year. Rather than paying ad-hoc hourly emergency fees when Xcode or Play Console flags a deadline, you can opt into a fixed monthly contract covering dependency upgrades, crash monitoring, and incremental improvements—or handle updates with your own team.',
        '**Full account & source custody:** Your company creates and owns both the Apple Developer account and Google Play Console from day one, along with 100% of the repository, signing keys, and backend infrastructure upon final payment.',
      ],
    },
    {
      type: 'h2',
      id: 'how-to-reduce-mobile-scope-safely',
      text: 'Five ways to keep Version 1 mobile cost lean without cutting quality',
    },
    {
      type: 'ol',
      items: [
        '**Start with Wallet passes or responsive web if install friction is high:** Validate customer retention on mobile Safari/Chrome plus PassKit and Google Wallet before paying for full store submission overhead.',
        '**Reuse TypeScript and Zod contracts across web and Expo:** Sharing validation logic with a Next.js backend prevents building and debugging every form schema twice.',
        '**Keep business rules strictly on the server:** Computing discounts, deposits, and permissions on your API lets your business adjust logic immediately without waiting days for App Store human review.',
        '**Defer secondary logins and custom widgets to Phase 2:** Launch clean email/token access and the primary customer loop first; add social OAuth buttons or secondary dashboards only once live usage justifies them (just as Glitz kept native mobile Google Sign-In deferred until parity warranted it).',
        '**Ship TestFlight and Play Internal builds by milestone two:** Catching safe-area clipping and sluggish scrolling on real phones early is far faster than fixing them before launch.',
      ],
    },
    {
      type: 'p',
      text: 'For broader backend budgeting context—including role permissions, external webhook retries, and legacy data cleanup—pair this guide with our [custom software cost breakdown](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      type: 'cta',
      title: 'Want an exact fixed mobile quote instead of guesswork?',
      text: 'Tell us whether you already have a web backend, what roles will use the phone app, and whether Wallet passes could replace Phase 1 store overhead.',
      ctaLabel: 'Scope your mobile app build',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Why do you scope mobile apps individually instead of listing fixed dollar tiers?',
      answer:
        'Focused scoping, Wallet pass integrations, companion utilities, and complete V1 iOS and Android builds vary widely based on backend API readiness, offline sync, and role complexity. We lock an exact written fixed project quote after discovery rather than guessing inaccurate tiers, with zero hourly billing and optional monthly maintenance contracts.',
    },
    {
      question: 'Do you charge hourly rates or track billable hours for mobile development?',
      answer:
        'Never. New mobile builds and Wallet integrations use a written fixed project quote agreed milestone by milestone upfront, and optional post-launch OS maintenance or new feature work runs on a clear monthly contract.',
    },
    {
      question: 'Do you build mobile apps in React Native / Expo or Flutter?',
      answer:
        'Our live shipped production mobile apps (including Glitz & Glamour Studio’s member app `com.glitzandglamours.member`) run React Native with Expo alongside native Apple Wallet and Google Wallet passes. We do not showcase a shipped Flutter build yet, though we evaluate both honestly during discovery.',
    },
    {
      question: 'Who owns the Apple Developer account, Google Play Console, and code?',
      answer:
        'Your company owns your Apple Developer and Google Play Console accounts from day one—plus 100% of the source repository, signing credentials, and backend database schemas upon final payment.',
    },
    {
      question: 'What happens when Apple or Google releases mandatory annual OS and SDK updates?',
      answer:
        'Because your team holds full repository ownership, internal developers can upgrade dependencies anytime, or you can stay on an optional monthly maintenance contract with Projekts Vision covering SDK updates, store compliance, and stability checks.',
    },
  ],
  published: true,
};
