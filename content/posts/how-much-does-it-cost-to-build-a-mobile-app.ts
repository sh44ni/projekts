import type { BlogPost } from '../types';

export const mobileAppCostPost: BlogPost = {
  slug: 'how-much-does-it-cost-to-build-a-mobile-app',
  title: 'How Much Does It Cost to Build a Mobile App? Scope & Pricing Guide',
  seoTitle: 'Cost to Build a Mobile App: Scope, API & Store Guide',
  metaDescription:
    'Understand the real cost to build a mobile app across shared REST APIs, Expo builds, $99/yr Wallet passes, and store fees. Request a fixed project quote.',
  ogTitle: 'Cost to Build a Mobile App: Backend, Expo & Store Reality',
  excerpt:
    'The real cost to build a mobile app depends on backend API readiness, native SDK needs, offline sync, and App Store or Google Play compliance—plus whether Apple and Google Wallet passes can handle Phase 1 faster.',
  category: 'Mobile & AI',
  cluster: 'Mobile',
  readingTime: '6 min read',
  publishedAt: '2026-11-27',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  author: 'zeeshan-khan',
  reviewedBy: 'christian-lavalle',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'cost to build a mobile app',
  secondaryKeywords: [
    'how much does a mobile app cost',
    'React Native Expo app development cost',
    'mobile app backend and API cost',
    'Apple Wallet vs native app budget',
    'App Store and Google Play release costs',
  ],
  searchIntent: 'commercial',
  review: 'pending-sme',
  published: true,
  image: '/blog/covers/mobile-stack-architecture.webp',
  ctaLabel: 'Request a fixed mobile app quote',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'apple-google-wallet-development', 'web-application-development'],
  relatedSolutionSlug: 'web-mobile-shared-backend',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  sources: [
    {
      label: 'Apple Developer Program — Membership & Enrollment',
      url: 'https://developer.apple.com/programs/',
      claim: 'Publishing iOS apps and signing Apple Wallet passes requires an Apple Developer Program membership ($99 USD per year).',
    },
    {
      label: 'Google Play Console Help — How to Get Started',
      url: 'https://support.google.com/googleplay/android-developer/answer/6112435',
      claim: 'Opening a Google Play Console developer account carries a one-time $25 USD registration fee plus organization verification.',
    },
    {
      label: 'Apple App Store Review Guidelines — Guidelines 4.2 & 5.1.1(v)',
      url: 'https://developer.apple.com/app-store/review/guidelines/',
      claim: 'Apple rejects thin web wrappers under Guideline 4.2 and requires in-app account deletion under Guideline 5.1.1(v) whenever users can create accounts.',
    },
    {
      label: 'Expo Documentation — Development Builds FAQ',
      url: 'https://docs.expo.dev/develop/development-builds/faq/',
      claim: 'Apps that add custom native modules beyond stock Expo Go must compile and test dedicated iOS and Android development binaries.',
    },
    {
      label: 'React Native Documentation — Platform-Specific Code',
      url: 'https://reactnative.dev/docs/platform-specific-code',
      claim: 'Cross-platform React Native apps still require platform-specific permissions, keyboard handling, and physical iOS and Android QA.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/how-much-does-it-cost-to-build-a-mobile-app-scope.svg',
      note: 'Four-shape mobile scope diagram contrasting Wallet + SSR web, an Expo companion app on an existing API, a greenfield V1 mobile + backend build, and annual OS SDK care.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified Glitz & Glamour Studio companion app (com.glitzandglamours.member, Expo ~54.0.0, React Native 0.81.5) sharing Next.js 16.1.1 and PostgreSQL with Apple and Google Wallet passes.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Production Glitz & Glamour Studio 10-stamp VIP loyalty card synced across Apple Wallet, Google Wallet, web /card, and the Expo member app.',
    },
  ],
  takeaways: [
    'Backend API readiness, offline queues, native SDKs, and store review rules drive mobile budgets—never screen count alone.',
    'Check whether Apple and Google Wallet passes plus a fast web portal solve Phase 1 before funding full store binaries.',
    'We scope every mobile build under a written fixed project quote, paired with optional flat monthly OS maintenance.',
  ],
  diagram: {
    title: 'Mobile App Scoping Sequence',
    status: 'Fixed-quote clarity',
    steps: [
      { code: '01', title: 'Audit Backend API', detail: 'Reuse your live REST API or scope a new database first.' },
      { code: '02', title: 'Pick Right Surface', detail: 'Compare Wallet passes + web against full iOS/Android binaries.' },
      { code: '03', title: 'Lock Native Edges', detail: 'Define push inbox, offline queues, and store account deletion.' },
      { code: '04', title: 'Ship & Maintain', detail: 'Launch under a fixed quote with optional monthly SDK care.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'Illustrative planning bands for the **cost to build a mobile app** run **$18,000–$40,000** for a shared-backend MVP, **$40,000–$85,000** for a cross-platform Expo app with Wallet passes or offline sync, and **$85,000–$180,000+** for dual native iOS/Android enterprise builds (or **$8,000–$20,000** for Wallet passes plus mobile web only). Exact prices are locked as written fixed milestone quotes after scoping.',
    },
    {
      type: 'p',
      text: 'App calculators love neat brackets for "simple" and "complex" apps, yet those numbers break on day one. Two ten-screen apps can hide vastly different server work. One team reuses a live PostgreSQL API, while another needs auth, role checks, admin views, and offline queues from scratch. In our [mobile app development](/services/mobile-app-development) builds, we price verified scope rather than screen counts.',
    },
    {
      type: 'h2',
      id: 'six-mobile-cost-drivers',
      text: 'Six Engineering Drivers Behind the Cost to Build a Mobile App',
    },
    {
      type: 'p',
      text: 'Whether you are scoping a customer loyalty companion, a field crew tool, or a startup product, six concrete engineering choices move your milestone quote up or down.',
    },
    {
      type: 'h3',
      id: 'driver-backend-readiness',
      text: '1. Existing backend API vs greenfield server build',
    },
    {
      type: 'p',
      text: 'Phone UI is rarely the heaviest budget item. If you already run a [web application](/services/web-application-development) with token auth and REST routes, your app reuses that exact database. Starting from zero adds PostgreSQL tables, server permissions, and a staff web console.',
    },
    {
      type: 'h3',
      id: 'driver-platform-architecture',
      text: '2. One cross-platform codebase vs separate Swift and Kotlin teams',
    },
    {
      type: 'p',
      text: 'Separate Swift and Kotlin repos double every form and QA pass. React Native with Expo ships iOS and Android from one TypeScript repo. **Our live production mobile apps run React Native with Expo plus Apple and Google Wallet passes—we do not showcase a shipped client Flutter build yet.** Compare both in our [Flutter vs React Native and Expo guide](/blog/flutter-vs-react-native-which-should-you-choose).',
    },
    {
      type: 'h3',
      id: 'driver-offline-and-push',
      text: '3. Offline queues, media uploads, and push plumbing',
    },
    {
      type: 'p',
      text: 'Wi-Fi apps need simple loading and retry states. Field roof inspections or basement forms need local SQLite queues, idempotency keys, and photo upload retries when signal returns. Deep-linked APNs and FCM push alerts also add worker logic.',
    },
    {
      type: 'h3',
      id: 'driver-roles-and-ui-states',
      text: '4. User roles and mobile UI edge states',
    },
    {
      type: 'p',
      text: 'One buyer role keeps screens compact. Putting buyers, dispatchers, and crews in one app multiplies access checks. Designing empty states, keyboard safe areas, and error views during [product design](/services/product-design) stops mid-sprint rewrites.',
    },
    {
      type: 'h3',
      id: 'driver-native-integrations',
      text: '5. Custom native SDKs, biometrics, and Wallet passes',
    },
    {
      type: 'p',
      text: 'Per the [Expo development builds FAQ](https://docs.expo.dev/develop/development-builds/faq/) and [React Native platform code docs](https://reactnative.dev/docs/platform-specific-code), Apple Sign-In, camera scanners, and Wallet bridges require custom iOS and Android dev binaries tested on real phones.',
    },
    {
      type: 'h3',
      id: 'driver-store-compliance',
      text: '6. App Store and Google Play review gates',
    },
    {
      type: 'p',
      text: 'Store approval requires privacy labels, reviewer demo accounts, device screenshots, signed TestFlight and Play Internal builds, and in-app account deletion.',
    },
    {
      type: 'image',
      src: '/diagrams/how-much-does-it-cost-to-build-a-mobile-app-scope.svg',
      alt: 'Scope matrix showing what drives the cost to build a mobile app across API, Expo, and store layers',
      caption:
        'Four mobile delivery shapes compared: start with Wallet passes + web when sign-up speed matters, or ship an Expo binary when repeat native tasks earn it.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'mobile-delivery-shapes-compared',
      text: 'Comparing Four Mobile Delivery Shapes Before You Commit',
    },
    {
      type: 'p',
      text: 'Before funding two app store binaries, match your buyer task to the smallest delivery shape that solves the job cleanly.',
    },
    {
      type: 'table',
      caption: 'Illustrative USD planning bands across five mobile delivery shapes (exact written fixed quote issued after scoping).',
      columns: ['Delivery shape', 'Backend & API work', 'Phone & store surface', 'Illustrative USD band', 'Best fit'],
      rows: [
        [
          'Wallet passes + SSR mobile web',
          'PassKit .pkpass, Google RS256 JWTs, and booking webhooks',
          'Pre-installed Apple & Google Wallet; zero store install',
          '$8,000–$20,000 (fixed quote)',
          'Loyalty cards, salons, studios, and quick check-ins',
        ],
        [
          'Shared-backend MVP (existing API)',
          'Reuses live Next.js / PostgreSQL REST endpoints and auth',
          'Signed iOS and Android Expo app',
          '$18,000–$40,000 (fixed quote)',
          'Brands adding core mobile workflows onto an existing web app',
        ],
        [
          'Cross-platform + Wallet / offline sync',
          'New or extended API, offline SQLite queue, push, and Wallet sync',
          'iOS and Android Expo app + PassKit / Google Wallet',
          '$40,000–$85,000 (phased fixed quote)',
          'Field ops teams, multi-surface loyalty, and phone-first [startup MVPs](/services/mvp-development)',
        ],
        [
          'Enterprise native (Swift + Kotlin)',
          'Full greenfield backend, RBAC, SSO, analytics, and multi-region SLA',
          'Separate native iOS & Android codebases + full store compliance',
          '$85,000–$180,000+ (phased fixed quote)',
          'Heavy hardware/BLE/AR apps or regulated enterprise ecosystems',
        ],
        [
          'Annual OS & SDK maintenance',
          'Endpoint compatibility, crash fixes, and package patches',
          'Yearly Xcode / iOS SDK and Android target-API updates',
          '15–25% of build/yr or flat monthly plan',
          'Live apps needing steady store compliance without hourly bills',
        ],
      ],
    },
    {
      type: 'p',
      text: 'Market hourly benchmarks vary widely by region (**$125–$250+/hr** onshore, **$50–$100/hr** nearshore, **$25–$50/hr** offshore), with typical budget split **10–15%** discovery, **10–15%** UI/UX, **45–55%** engineering, **10–15%** QA/device testing, and **5–10%** store launch. Locking a milestone-based fixed quote keeps SDK updates and review rounds from inflating the bill.',
    },
    {
      type: 'p',
      text: 'If your primary goal is repeat visits and lock-screen stamp visibility, compare [Apple & Google Wallet development](/services/apple-google-wallet-development), read our [Wallet loyalty cards for business pillar](/blog/apple-google-wallet-loyalty-cards-for-business), and review our [shared web and mobile backend architecture](/solutions/web-mobile-shared-backend). You can also model 24-month pass vs app numbers in the [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator).',
    },
    {
      type: 'h2',
      id: 'shared-backend-and-old-binaries',
      text: 'Shared Backend Contracts, Old App Versions, and Offline Sync',
    },
    {
      type: 'p',
      text: 'Running web and mobile on a [shared web and mobile backend](/solutions/web-mobile-shared-backend) saves huge duplicate work, provided you keep business rules strictly on the server. Never calculate discounts, booking locks, or reward balances twice in client code.',
    },
    {
      type: 'p',
      text: 'One hidden mobile cost catches many teams off guard: **old installed binaries**. When you deploy a web fix, every browser gets new code on the next refresh. On mobile, thousands of users keep a six-month-old app build on their phones. Your API must stay backward-compatible and return a clean HTTP 426 upgrade prompt when a breaking schema change finally ships.',
    },
    {
      type: 'code',
      lang: 'typescript',
      caption: 'Server version gate and idempotency header check protecting a shared mobile REST API.',
      code: `// Enforce minimum supported mobile build and idempotent writes on the server.
export function checkMobileClientHeaders(headers: Headers) {
  const platform = headers.get('x-client-platform'); // 'ios' | 'android' | 'web'.
  const buildNumber = Number(headers.get('x-client-build') || '0');

  if ((platform === 'ios' || platform === 'android') && buildNumber < 14) {
    return { ok: false, status: 426, code: 'APP_UPDATE_REQUIRED' };
  }
  return { ok: true, idempotencyKey: headers.get('idempotency-key') };
}`,
    },
    {
      type: 'h2',
      id: 'store-accounts-and-annual-sdk-upkeep',
      text: 'Developer Accounts, Store Review Rules, and Annual SDK Upkeep',
    },
    {
      type: 'p',
      text: 'Budget direct platform fees and review rules upfront so launch week never stalls:',
    },
    {
      type: 'ul',
      items: [
        '**Direct store fees:** Per [Apple Developer Program enrollment](https://developer.apple.com/programs/), Apple charges $99 USD/year. Per [Google Play Console setup docs](https://support.google.com/googleplay/android-developer/answer/6112435), Google charges a $25 USD one-time fee and verifies your D-U-N-S entity. Your company owns both accounts.',
        '**Review rules to plan early:** Per the [Apple App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), Guideline 4.2 rejects thin webviews or plain punch cards suited for Wallet, and Guideline 5.1.1(v) requires in-app account deletion.',
        '**Yearly SDK updates:** Apple and Google raise required iOS SDK and Android target-API versions every year, so budget an annual update build.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-mobile-proof-glitz',
      text: 'Shipped Mobile Proof: Glitz & Glamour Studio on Expo and Wallet',
    },
    {
      type: 'p',
      text: 'You can see how staged surfaces control mobile cost across our [shipped client case studies](/case-studies), starting with [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) at 935 W San Marcos Blvd, Suite 101, San Marcos, CA.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour Studio 10-stamp loyalty card synced across Apple Wallet, Google Wallet, and Expo',
      caption:
        'Glitz & Glamour Studio syncs 10-stamp VIP cards across Apple Wallet, Google Wallet, web /card, and the Expo React Native 0.81.5 member app from one PostgreSQL ledger.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Instead of forcing every salon guest through an app download at checkout, Glitz pairs one Next.js 16.1.1 and PostgreSQL backend with three synced client surfaces. Walk-out guests save Apple PassKit and Google Wallet cards in one tap. Marking a booking completed (!booking.stampAwarded) pushes silent lock-screen stamp updates automatically.',
    },
    {
      type: 'p',
      text: 'Web visitors manage bookings and 7-stage bilingual contracts on fast SSR pages—earning 266 clicks and 11,851 impressions over 90 days, with 64 of 69 sitemap URLs indexed as of Dec 1, 2026. Regulars also use the Expo ~54.0.0 and React Native 0.81.5 app (com.glitzandglamours.member) for tabbed booking, Kitty 2.0 vision AI chat, push inbox, and iOS Apple Sign-In. Deferring native Google Sign-In as "Coming Soon" kept Version 1 OAuth scope lean.',
    },
    {
      type: 'h2',
      id: 'fixed-quotes-vs-hourly-and-monthly-care',
      text: 'Fixed Mobile Project Quotes vs Open-Ended Hourly Billing',
    },
    {
      type: 'p',
      text: 'Hourly billing is especially risky on mobile builds because store review rounds, Android keyboard quirks, and native SDK updates turn straight into surprise invoices. We structure mobile engagements with [written fixed quotes and flat monthly plans](/pricing) instead:',
    },
    {
      type: 'ol',
      items: [
        '**Fixed project quotes:** We lock milestones, OS targets, and store submission into one fixed price upfront—with zero hourly billing.',
        '**Lean V1 cuts:** Defer extra OAuth buttons and tablet layouts to Phase 2 while keeping server auth and database rules strict.',
        '**Optional monthly care:** Run updates in-house with 100% repo custody or pick a flat monthly plan for annual SDK updates.',
      ],
    },
    {
      type: 'p',
      text: 'For deeper server scoping context, pair this guide with our [custom software development cost breakdown](/blog/how-much-does-custom-software-development-cost) and compare long-term subscription vs build math in the [custom software TCO calculator](/tools/custom-software-tco-calculator).',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Apple Developer Program — Membership & Enrollment](https://developer.apple.com/programs/) — Official $99/year iOS and PassKit organization signing requirements.',
        '[Google Play Console Help — How to Get Started](https://support.google.com/googleplay/android-developer/answer/6112435) — One-time $25 Google Play registration and organization verification.',
        '[Apple App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) — Guideline 4.2 minimum app utility and Guideline 5.1.1(v) in-app account deletion rules.',
        '[Expo Documentation — Development Builds FAQ](https://docs.expo.dev/develop/development-builds/faq/) — Compiling custom iOS and Android binaries when adding native SDKs.',
        '[React Native Documentation — Platform-Specific Code](https://reactnative.dev/docs/platform-specific-code) — Handling OS-level permissions and UI differences across iOS and Android.',
      ],
    },
    {
      type: 'cta',
      title: 'Want an exact fixed quote for your mobile or Wallet build?',
      text: 'Tell us whether you already run a backend API, what tasks users repeat on their phones, and whether Wallet passes could launch Phase 1 faster.',
      ctaLabel: 'Scope your mobile app build',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Why does backend readiness change the cost to build a mobile app so much?',
      answer:
        'When your business already runs an authenticated PostgreSQL and REST API, the mobile build focuses on phone screens, push tokens, and store release. Starting from zero adds database design, server permissions, and a staff admin web console to the quote.',
    },
    {
      question: 'Do you charge hourly rates for mobile app development or store review fixes?',
      answer:
        'Never. Every new mobile app or Wallet integration runs on a written fixed project quote agreed milestone by milestone upfront, including store submission for the agreed Version 1 scope.',
    },
    {
      question: 'Should we launch Apple and Google Wallet passes before building a full app?',
      answer:
        'If your main goal is fast checkout sign-up, lock-screen reward stamps, and one-tap links back to mobile web booking, Wallet passes launch faster, skip App Store install drop-off, and cost far less to maintain.',
    },
    {
      question: 'Do you build client apps in React Native with Expo or Flutter?',
      answer:
        'Our live shipped production mobile apps—such as Glitz & Glamour Studio’s member app com.glitzandglamours.member—run React Native 0.81.5 with Expo ~54.0.0 alongside native Apple and Google Wallet passes. We do not showcase a shipped Flutter client project yet.',
    },
    {
      question: 'Who owns the Apple Developer and Google Play accounts?',
      answer:
        'Your company owns your Apple Developer ($99/year) and Google Play Console ($25 one-time) accounts from day one, plus 100% of the repo upon final payment—with optional flat monthly OS SDK care.',
    },
  ],
};
