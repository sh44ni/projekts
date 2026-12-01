import type { ServiceItem } from '../types';

export const mobileAppDevelopmentService: ServiceItem = {
  slug: 'mobile-app-development',
  title: 'Mobile app development',
  h1: 'Mobile app development services',
  seoTitle: 'Mobile App Development (iOS & Android) | Projekts Vision',
  metaDescription:
    'Mobile app development services for iOS and Android apps, Apple & Google Wallet passes, shared web backends, and clean App Store and Play Store launches.',
  pricingModel: 'project',
  shortLine:
    'Native-feel iOS and Android apps with shared backends, offline resilience and store release support.',
  tags: ['iOS & Android', 'Cross-platform', 'Store launch'],
  preview: 'phone',
  previewCaption:
    'Touch-first mobile screens, native Apple & Google Wallet syncing, and shared REST API parity.',
  workbenchH2: 'One shared domain architecture across iPhone, Android, and Wallet passes',
  painPointsHeading: 'When mobile web hits a wall and a dedicated app earns its spot',
  whatWeBuildHeading: 'Mobile apps & native Wallet integrations we ship',
  useCasesHeading: 'Mobile workflows engineered for speed in one hand',
  heroScene: {
    src: '/services/mobile-app-development.webp',
    alt: 'Hands holding a sleek iOS and Android smartphone in an evening studio lounge',
    contextLabel: 'iOS, Android & native Wallet companions',
    caption: 'Built for one-handed speed, offline resilience, push updates, and smooth store releases.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Mobile Release Lead',
  proboTip: 'Shared React Native or Flutter domain logic keeps iOS, Android, and your web backend in lockstep.',
  contactScene: 'mobile',
  reviewerId: 'zeeshan-khan',
  updatedAt: '2026-11-27',
  intro:
    'A mobile app stays installed when it opens instantly, completes repeat tasks in two taps, and feels native on both iOS and Android. Our mobile app development services deliver cross-platform apps, native Apple Wallet and Google Wallet passes, shared backend APIs, and full store submission support—all scoped under a written fixed project quote with zero hourly billing.',
  painPoints: [
    {
      title: 'Two separate native apps blow up scope and maintenance',
      detail:
        'Maintaining independent Swift and Kotlin teams means every bug fix, checkout tweak, and API field must be engineered and tested twice.',
    },
    {
      title: 'Mobile websites lose repeat loyalty engagement',
      detail:
        'Customers forget to open browser tabs when they walk into your studio or check booking updates—whereas push updates and lock-screen Wallet passes stay one tap away.',
    },
    {
      title: 'Disconnected web and mobile backends create sync bugs',
      detail:
        'Duplicate business logic leads to bookings, stamp totals, or appointment statuses drifting out of sync between staff web consoles and customer phones.',
    },
    {
      title: 'App Store & Play Console rejections stall launches',
      detail:
        'Missing privacy disclosures, account deletion flows, test credentials, or broken push tokens regularly bounce first-time submissions.',
    },
  ],
  whatWeBuild: [
    'Cross-platform iOS and Android apps powered by shared React Native/Expo or Flutter architectures',
    'Native Apple Wallet (.pkpass + APNs push) and Google Wallet (RS256 JWT) pass integrations',
    'Member loyalty, appointment booking, notification, and field-workflow companion apps',
    'Unified REST/JSON backends syncing live user state across mobile apps and web admin dashboards',
  ],
  // CONFIRM: Confirm standard mobile app deliverables including store submission assistance.
  deliverables: [
    'Signed iOS (App Store / TestFlight) and Android (AAB / Play Console) source repositories',
    'Shared backend API endpoints, authentication tokens, and push notification configuration',
    'Responsive UI components following Apple Human Interface Guidelines and Material defaults',
    'Store listing checklists, privacy compliance views, and release signing documentation',
  ],
  useCases: [
    {
      title: 'Customer booking & loyalty companion apps',
      body:
        'Give returning clients instant booking visibility, push reminders, referral codes, and synced digital loyalty cards backed by the same database your front desk uses.',
      example:
        'Example shipped: [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) Expo React Native (0.81.5) member app sharing live API endpoints with web `/card` and salon bookings.',
    },
    {
      title: 'Automated Apple Wallet & Google Wallet passes',
      body:
        'Eliminate manual checkout QR scanning by triggering native lock-screen pass updates directly from server status transitions.',
      example:
        'Example shipped: Glitz PassKit Web Service (`/api/apple-wallet/v1/*`) + Google Wallet REST RS256 sync auto-crediting stamps when appointments finish.',
    },
    {
      title: 'Companion portals for web platforms & MVPs',
      body:
        'Extend an existing [web application](/services/web-application-development) or launch a phone-first [startup MVP](/services/mvp-development) backed by clean REST endpoints.',
    },
    {
      title: 'Field & offline-resilient checklists (by project scope)',
      // CONFIRM: Confirm specific field/offline mobile projects deployed cleanly.
      body:
        'Local storage queues hold inspection notes, photos, and status updates until connectivity returns so technicians do not lose records on site.',
    },
  ],
  comparison: {
    title: 'Cross-platform vs native vs PWA: choosing your mobile stack',
    intro:
      'Every architecture involves clear trade-offs. Read our deeper [Flutter vs React Native comparison](/blog/flutter-vs-react-native-which-should-you-choose) or start from this matrix.',
    columns: ['Approach', 'Best suited for', 'Code sharing', 'Store presence', 'Trade-off'],
    rows: [
      ['React Native / Expo', 'Teams sharing TypeScript/Zod logic with a Next.js web app', 'High across iOS, Android & web', 'App Store & Google Play', 'Requires native module bridge for specialized sensors'],
      ['Flutter', 'Custom graphic-heavy UI and uniform cross-platform rendering', 'High across iOS & Android', 'App Store & Google Play', 'Separate Dart codebase from JS/TS web stack'],
      ['Native Swift & Kotlin', 'Hardware-intensive AR, low-level Bluetooth, or OS-first flagship apps', 'Low (two codebases)', 'App Store & Google Play', 'Highest upfront & ongoing maintenance cost'],
      ['Responsive PWA / Mobile Web', 'Fast buyer acquisition and instant URL access without store install', '100% unified with web app', 'Browser / Home Screen shortcut', 'Restricted iOS background push & hardware APIs'],
    ],
  },
  bodySections: [
    {
      id: 'apple-and-google-wallet',
      h2: 'Apple Wallet & Google Wallet passes without SaaS per-pass fees',
      paragraphs: [
        'Many local businesses assume digital loyalty cards require renting expensive recurring wallet SaaS tools that force cashiers to scan clunky barcodes. In practice, owning first-party Apple PassKit and Google Wallet integration removes monthly vendor lock-in completely.',
        'We configure Apple `.pkpass` cryptographic signing paired with silent HTTP/2 APNs push refreshes alongside Google Wallet RS256 service-account JWTs and PATCH updates. Whenever your backend marks an appointment completed, a membership renewed, or a voucher issued, the card sitting on the customer’s phone updates automatically—keeping web `/card`, native apps, and Wallet passes synchronized.',
      ],
    },
    {
      id: 'one-backend-for-web-and-mobile',
      h2: 'One backend architecture across mobile apps, web & admin teams',
      paragraphs: [
        'Clean mobile builds rarely live alone. By anchoring iOS and Android releases onto one shared PostgreSQL database and REST/JSON API surface used by your [custom software](/services/custom-software-development) or web admin console, notifications, permissions, and customer history remain single-source-of-truth from day one.',
        'Whether a user taps inside Safari, installs the App Store build, or opens a Google Wallet card, every action passes through the same validated server boundary.',
      ],
    },
  ],
  stack: [
    {
      name: 'React Native & Expo (OTA & EAS builds)',
      why: 'Matches JavaScript/TypeScript web repositories, shares schema validators, and streamlines signed iOS/Android binaries.',
    },
    {
      name: 'Flutter (where fit)',
      why: 'Strong option when pixel-identical cross-platform custom canvases outweigh code sharing with an existing TypeScript web app.',
    },
    {
      name: 'Apple PassKit & Google Wallet REST',
      why: 'Native lock-screen loyalty, membership, and pass updates without forcing users to open a standalone app at checkout.',
    },
    {
      name: 'Shared PostgreSQL & REST/JSON API',
      why: 'Keeps mobile app state, admin staff panels, and notification queues consistent without duplicate databases.',
    },
  ],
  timeline: [
    {
      label: 'Phase 01',
      title: 'Device flows & fixed quote',
      body: 'Confirm iOS/Android parity scope, backend endpoints, and third-party SDKs to sign a fixed milestone price.',
    },
    {
      label: 'Phase 02',
      title: 'Touch UI & interactive screens',
      body: 'Design thumb-friendly navigation, empty/error states, and required store privacy flows via [product design](/services/product-design).',
    },
    {
      label: 'Phase 03',
      title: 'TestFlight & internal Android tracks',
      body: 'Deliver signed preview builds directly to your team phones alongside live staging backend updates.',
    },
    {
      label: 'Phase 04',
      title: 'App Store & Play Console approval',
      // CONFIRM: Confirm standard crash-free target metrics and store review turnaround expectations.
      body: 'Configure client-owned developer accounts, store screenshots, reviewer notes, and release monitoring.',
    },
  ],
  costDrivers: {
    title: 'Mobile app budget & timeline factors',
    status: 'Written quote clarity',
    steps: [
      { label: '01 · Platforms', title: 'iOS + Android parity', meta: 'Shared Expo codebase keeps effort lean' },
      { label: '02 · Backend', title: 'New vs existing API', meta: 'Reusing a live backend cuts build scope' },
      { label: '03 · Native', title: 'Wallet, push & offline', meta: 'PassKit APNs, push channels, local queues' },
      { label: '04 · Store', title: 'Accounts & compliance', meta: 'Review rules, account deletion, privacy forms' },
    ],
  },
  processSummary: [
    'Lock core phone use cases, offline/push constraints, and shared API contracts upfront.',
    'Design thumb-friendly screens and validate touch navigation before heavy native wiring.',
    'Ship frequent TestFlight and Android internal test builds wired to staging data.',
    'Prepare store metadata under your accounts, clear review, and monitor live stability.',
  ],
  proofPillarId: 'wallet-loyalty',
  proofScreens: ['loyalty-wallet-pass'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  relatedServiceSlugs: ['web-application-development', 'mvp-development', 'product-design', 'custom-software-development'],
  relatedPostSlugs: [
    'how-much-does-it-cost-to-build-a-mobile-app',
    'apple-google-wallet-loyalty-cards-for-business',
    'flutter-vs-react-native-which-should-you-choose',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do mobile app development services cost?',
      answer:
        'Focused companions, Wallet passes, and full iOS and Android builds are all tailored to scope under a written fixed project quote before coding starts—never billed hourly—with optional ongoing updates on a monthly contract. Review our [pricing policy](/pricing) and [cost guide](/blog/how-much-does-custom-software-development-cost).',
    },
    {
      question: 'Should we build cross-platform or native iOS and Android apps?',
      // CONFIRM: Confirm cross-platform vs native recommendation approach.
      answer:
        'Most businesses get the best return from cross-platform React Native/Expo or Flutter so iOS and Android ship together from one codebase. See our [Flutter vs React Native guide](/blog/flutter-vs-react-native-which-should-you-choose).',
    },
    {
      question: 'Who owns the Apple Developer and Google Play accounts?',
      answer:
        'Your business always owns your Apple Developer and Google Play Console accounts, store listings, app signing keys, and source repository. We work inside partner permissions so you keep long-term control.',
    },
    {
      question: 'Do you handle App Store and Google Play approval?',
      // CONFIRM: Confirm whether Projekts Vision handles App Store and Google Play submission under client developer accounts.
      answer:
        'Yes. We prepare store screenshots, privacy disclosures, account deletion flows where required, reviewer demo notes, and guide builds through review.',
    },
    {
      question: 'Can the mobile app share a backend with our existing website?',
      answer:
        'Yes. We connect cleanly to your existing APIs or design a shared PostgreSQL backend serving mobile, customer web portals, and staff dashboards together.',
    },
    {
      question: 'How long does mobile app development take?',
      answer:
        'Focused companion apps launch quickly when APIs exist, while greenfield V1 mobile apps + backends are broken into sequenced fixed-quote milestones with early TestFlight builds.',
    },
    {
      question: 'How are OS updates (new iOS/Android versions) handled after launch?',
      answer:
        'Because your company owns the repository, your internal engineers can upgrade dependencies anytime, or you can stay on a predictable [monthly contract](/pricing) covering SDK updates, crash checks, and new features.',
    },
    {
      question: 'Do we need a custom app if Apple & Google Wallet passes work for loyalty?',
      answer:
        'Not always. Many studios and service brands achieve instant lock-screen loyalty with pure web + Apple/Google Wallet passes first, adding a full App Store client only when users need deeper mobile utilities.',
    },
  ],
  published: true,
};
