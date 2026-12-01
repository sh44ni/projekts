import type { BlogPost } from '../types';

export const flutterVsRnPost: BlogPost = {
  slug: 'flutter-vs-react-native-which-should-you-choose',
  title: 'Flutter vs React Native / Expo: Practical Trade-Offs for Product Teams',
  seoTitle: 'Flutter vs React Native: Expo, Dart & Shared APIs',
  metaDescription:
    'Compare Flutter vs React Native with Expo: shared TypeScript APIs, Impeller vs Fabric UI, store builds, and our live Glitz mobile app. Read the guide.',
  ogTitle: 'Flutter vs React Native / Expo: Shared APIs, Cost & Shipped Proof',
  excerpt:
    'In Flutter vs React Native decisions, pick React Native with Expo if your web stack uses Next.js and TypeScript so one team shares schemas across web and mobile. Pick Flutter when custom 2D canvas graphics or Dart skills lead your product.',
  category: 'Mobile & AI',
  cluster: 'Mobile',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  editorId: 'umar-farooq',
  primaryKeyword: 'Flutter vs React Native',
  secondaryKeywords: [
    'React Native Expo vs Flutter',
    'cross-platform mobile app stack',
    'shared TypeScript Zod backend',
    'Impeller vs React Native Fabric',
    'mobile app vs Wallet pass',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/diagrams/flutter-vs-react-native-which-should-you-choose-stack.svg',
  ctaLabel: 'Scope your iOS & Android app',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'web-application-development', 'mvp-development'],
  relatedSolutionSlug: 'web-mobile-shared-backend',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  sources: [
    {
      label: 'React Native Docs — About the New Architecture',
      url: 'https://reactnative.dev/architecture/landing-page',
      claim: 'React Native New Architecture uses Fabric and JSI for synchronous native UI rendering and Hermes bytecode execution.',
    },
    {
      label: 'Flutter Docs — Architectural Overview',
      url: 'https://docs.flutter.dev/resources/architectural-overview',
      claim: 'Flutter compiles Dart code and draws its own widget tree directly onto a canvas via the Impeller rendering engine.',
    },
    {
      label: 'Expo Docs — Development Builds Introduction',
      url: 'https://docs.expo.dev/develop/development-builds/introduction/',
      claim: 'Expo development builds and EAS manage native Swift/Kotlin modules, signing keys, and JavaScript updates from one TypeScript repo.',
    },
    {
      label: 'Apple Developer — App Review Guidelines',
      url: 'https://developer.apple.com/app-store/review/guidelines/',
      claim: 'Apps that support account creation must also offer in-app account deletion under Guideline 5.1.1(v).',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/flutter-vs-react-native-which-should-you-choose-stack.svg',
      note: 'Architecture diagram comparing Next.js + Expo shared TypeScript/Zod schemas, Flutter Dart/Impeller clients, and native Wallet pass paths.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified production Expo ~54.0.0 and React Native 0.81.5 app (com.glitzandglamours.member) paired with Next.js 16.1.1, PassKit, and Google Wallet in San Marcos, CA (Suite 101).',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/loyalty-wallet-pass.webp',
      note: 'Synchronized 10-stamp digital loyalty pass across Apple Wallet, Google Wallet, web /card, and the Expo mobile app.',
    },
  ],
  takeaways: [
    'When your web app uses Next.js and TypeScript, React Native with Expo lets one team share Zod schemas and API types.',
    'Portfolio note: our live client mobile app runs on Expo ~54.0.0 and React Native 0.81.5; we do not claim a shipped Flutter client app yet.',
    'Keep booking locks, pricing math, role checks, and reward balances on your server, never inside phone code.',
  ],
  diagram: {
    title: 'Shared Server + Mobile Stack Choice',
    status: 'Mobile architecture',
    steps: [
      { code: '01', title: 'Audit Web Stack', detail: 'Check if your team already runs Next.js and TypeScript.' },
      { code: '02', title: 'Lock Server Truth', detail: 'Keep auth, pricing, and bookings in one PostgreSQL API.' },
      { code: '03', title: 'Pick Mobile Shell', detail: 'Choose Expo for native OS controls or Flutter for 2D canvas.' },
      { code: '04', title: 'Check Wallet Fit', detail: 'Use Apple and Google Wallet passes when cards beat a full app.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: 'In **Flutter vs React Native** decisions, pick React Native with Expo if your web app runs React or Next.js so one team shares TypeScript and Zod schemas. Pick Flutter when identical 2D canvas graphics, desktop builds, or existing Dart engineers lead your roadmap.',
    },
    {
      type: 'p',
      text: 'Mobile projects rarely miss deadlines over frame rates. Teams stall when they maintain duplicate validation rules, compute prices on phones, or break older app builds during a web deploy. Both frameworks can consume the same HTTP API.',
    },
    {
      type: 'callout',
      tone: 'info',
      title: 'Upfront portfolio disclosure.',
      text: 'Our live mobile apps—including Glitz & Glamour Studio—run on React Native with Expo plus Apple and Google Wallet passes. We do not claim a shipped Flutter build in our [client case studies](/case-studies) today. Our [mobile app development services](/services/mobile-app-development) weigh both frameworks against your [web application stack](/services/web-application-development).',
    },
    {
      type: 'h2',
      id: 'comparison-table',
      text: 'Flutter vs React Native across 10 practical build criteria',
    },
    {
      type: 'p',
      text: 'Both stacks closed their old speed gaps. Flutter replaced Skia shader lag with Impeller. React Native replaced its async bridge with Fabric, JSI, and Hermes.',
    },
    {
      type: 'table',
      caption: 'Engineering trade-offs for product and operations teams.',
      columns: ['Criterion', 'React Native / Expo', 'Flutter'],
      rows: [
        ['Core language', 'TypeScript and JavaScript.', 'Dart.'],
        ['Next.js sharing', 'Imports shared TypeScript and Zod directly.', 'Generates Dart types from OpenAPI specs.'],
        ['UI rendering', 'Maps to real native iOS and Android views.', 'Draws every pixel on an Impeller canvas.'],
        ['Default feel', 'Follows native iOS and Android OS controls.', 'Looks identical across every OS version.'],
        ['Team staffing', 'One TypeScript team covers web, API, and app.', 'Needs dedicated Dart and Flutter engineers.'],
        ['OTA JS fixes', 'Built into Expo EAS Update for JS edits.', 'Needs a store release or external patcher.'],
        ['Native plugins', 'Expo Modules API with Swift and Kotlin.', 'Platform channels with Swift and Kotlin.'],
        ['Wallet passes', 'Signed on the server via PassKit and REST.', 'Signed on the server via PassKit and REST.'],
        ['Desktop builds', 'Mobile first, plus web via React Native Web.', 'Ships Windows, macOS, and Linux binaries.'],
        ['Best fit', 'Products pairing a React portal with mobile.', 'Mobile-only apps with custom 2D graphics.'],
      ],
    },
    {
      type: 'h2',
      id: 'rendering-engines',
      text: 'Rendering engines: Flutter Impeller canvas vs React Native Fabric',
    },
    {
      type: 'p',
      text: 'The main split sits in how pixels reach glass. Per the [Flutter architectural overview](https://docs.flutter.dev/resources/architectural-overview), Flutter skips native OS buttons and inputs. Its Impeller engine precompiles shaders and paints its own widget tree onto a GPU canvas.',
    },
    {
      type: 'p',
      text: 'That canvas shines when your brand wants the exact same custom chart or vector dial on every Android and iPhone. The catch appears after major iOS or Android updates. Flutter widgets only match new system sheets or text gestures after you update packages.',
    },
    {
      type: 'p',
      text: 'React Native works differently. Under the [React Native New Architecture](https://reactnative.dev/architecture/landing-page), Hermes runs bytecode and talks synchronously to native iOS (`UIView`) and Android (`android.view`) views via JSI and Fabric. Booking forms, chat drawers, and queues get native scrolling, native keyboards, and native screen readers right away.',
    },
    {
      type: 'image',
      src: '/diagrams/flutter-vs-react-native-which-should-you-choose-stack.svg',
      alt: 'Flutter vs React Native architecture diagram comparing shared TypeScript APIs and Dart clients',
      caption: 'One PostgreSQL ledger feeds Next.js + Expo (TypeScript/Zod), Flutter (Dart + Impeller), and native Wallet passes.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'shared-contracts',
      text: 'Shared TypeScript and Zod contracts across Next.js and Expo',
    },
    {
      type: 'p',
      text: 'When you run a portal or CRM in Next.js, your phone app is just another API client. Sharing one TypeScript and Zod package across Next.js routes and [Expo development builds](https://docs.expo.dev/develop/development-builds/introduction/) stops field-drift bugs.',
    },
    {
      type: 'p',
      text: 'Shared types speed up coding, yet they never replace server checks. A commuter may run a four-month-old app binary. Attackers can hit your API directly. Keep role checks, slot locks, and price math on the server, and check a client build header on every write.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Shared Zod contract used by Next.js API routes and Expo screens.',
      code: `import { z } from 'zod';

// Shared in packages/contracts/booking.ts.
export const CreateBookingSchema = z.object({
  serviceId: z.string().min(1),
  studioCode: z.literal('san-marcos-ste-101'),
  slotIso: z.string().datetime(),
  clientRequestId: z.string().uuid(),
});

// Server enforces auth, slot locks, and min app build.
export function assertClientBuild(header: string | null) {
  if (Number(header ?? 0) < 42) throw new Error('UPGRADE_REQUIRED');
}`,
    },
    {
      type: 'p',
      text: 'Here `studioCode` and `clientRequestId` live in one shared file. If a rule changes, TypeScript flags both web and mobile before deploy. Meanwhile `assertClientBuild` rejects stale phone binaries cleanly.',
    },
    {
      type: 'h2',
      id: 'shipped-glitz-proof',
      text: 'Shipped proof: how Glitz syncs web, Expo mobile, and Wallet passes',
    },
    {
      type: 'p',
      text: 'You can inspect this setup in our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) in San Marcos, California (`935 W San Marcos Blvd, Suite 101`). The studio runs a `Next.js 16.1.1` storefront (`64 of 69` sitemap URLs indexed; `266 clicks` and `11,851 impressions` over 90 days as of Dec 1, 2026) beside its mobile app (`com.glitzandglamours.member`).',
    },
    {
      type: 'p',
      text: 'We built the app on `Expo ~54.0.0`, `React Native 0.81.5`, and `Expo Router ~6.0.24`. It ships Apple Sign-In (`usesAppleSignIn: true`), email OTP login, and push token sync. Mobile Google Sign-In stays marked `Coming Soon` until OAuth parity is needed. Bookings, `GLAM-*` referrals, and stamps share one PostgreSQL and Prisma `^6.4.0` database.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour Studio 10-stamp digital loyalty pass synced with Expo mobile and web',
      caption: 'Marking a visit COMPLETED checks !booking.stampAwarded and updates PostgreSQL, web /card, Expo, Apple Wallet, and Google Wallet.',
      width: 1440,
      height: 900,
    },
    {
      type: 'p',
      text: 'Stamp rules sit behind an idempotent `!booking.stampAwarded` check on the server. Finishing a visit increments `currentStamps` and `lifetimeStamps` once. The API then pushes signed `.pkpass` updates over HTTP/2 APNs (`@parse/node-apn@^7.1.0`) and Google Wallet REST updates (`jose@^6.1.3`). See our [shared backend for web and mobile](/solutions/web-mobile-shared-backend) page for the full API boundary.',
    },
    {
      type: 'h2',
      id: 'when-flutter-wins',
      text: 'When Flutter beats React Native for your product roadmap',
    },
    {
      type: 'p',
      text: 'Flutter is the stronger pick in three clear cases:',
    },
    {
      type: 'ul',
      items: [
        '**Canvas-heavy tools:** Photo editors, floor-plan sketchers, or custom 2D dials where Impeller gives uniform GPU output.',
        '**Mobile-only or desktop apps:** Products with a simple brochure site, or codebases targeting Windows, macOS, iOS, and Android together.',
        '**In-house Dart teams:** Shops whose engineers already ship Dart and prefer widget trees over React hooks.',
      ],
    },
    {
      type: 'p',
      text: 'Pairing Flutter with FastAPI, Node.js, or Go works well when you export an OpenAPI 3.1 spec. Generate typed Dart models in CI so client types never drift from server routes.',
    },
    {
      type: 'h2',
      id: 'store-ops-and-offline',
      text: 'App Store ops, offline queues, and old-binary compatibility',
    },
    {
      type: 'p',
      text: 'Whichever framework you pick, lock down four release rules before Sprint 1:',
    },
    {
      type: 'ol',
      items: [
        '**Owned store accounts:** Open Apple Developer ($99/year) and Google Play ($25 one-time) under your own company D-U-N-S entity.',
        '**In-app account deletion:** Per [Apple Guideline 5.1.1(v)](https://developer.apple.com/app-store/review/guidelines/), any app with sign-up must offer in-app account deletion.',
        '**Honest offline states:** Queue offline writes with UUID keys and show *Pending sync* until the server confirms.',
        '**Lean native SDKs:** Add camera or Bluetooth bridges only when core tasks require them so annual OS upgrades stay smooth.',
      ],
    },
    {
      type: 'h2',
      id: 'wallet-vs-binary-app',
      text: 'Do you need a binary app or Apple and Google Wallet passes first?',
    },
    {
      type: 'p',
      text: 'Before funding a store build, ask one hard question. Will buyers install a 40 MB app just to check stamps or appointment times? For loyalty cards and tickets, pairing mobile web checkout with [Wallet passes vs a loyalty app](/blog/wallet-passes-vs-loyalty-app) removes download drop-off.',
    },
    {
      type: 'p',
      text: 'Many teams launch Next.js booking plus [Wallet loyalty cards for business](/blog/apple-google-wallet-loyalty-cards-for-business) first. They add an Expo app later once repeat members want push history and saved profiles. Check our [mobile app cost guide](/blog/how-much-does-it-cost-to-build-a-mobile-app) and [fixed project quotes and monthly retainers](/pricing)—every build includes zero hourly billing and 100% code ownership.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[React Native Docs — About the New Architecture](https://reactnative.dev/architecture/landing-page) — Fabric renderer, JSI calls, and Hermes engine.',
        '[Flutter Docs — Architectural Overview](https://docs.flutter.dev/resources/architectural-overview) — Dart widgets, Impeller canvas, and platform channels.',
        '[Expo Docs — Development Builds Introduction](https://docs.expo.dev/develop/development-builds/introduction/) — Native modules, EAS builds, and TypeScript workflows.',
        '[Apple Developer — App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) — Store rules including §5.1.1(v) account deletion.',
      ],
    },
    {
      type: 'cta',
      title: 'Weighing Expo, Flutter, or native Wallet passes for your roadmap?',
      text: 'Send us your user workflow and current web stack. We will return a written fixed project quote within one business day.',
      ctaLabel: 'Request a mobile architecture scope',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Have you shipped production client apps in React Native / Expo or Flutter?',
      answer:
        'Our live client mobile builds, including Glitz & Glamour Studio (Expo ~54.0.0, React Native 0.81.5), run on React Native with Expo plus Apple and Google Wallet passes. We do not claim a shipped client Flutter app today.',
    },
    {
      question: 'Is Flutter noticeably faster than React Native for business apps?',
      answer:
        'For booking flows, dashboards, chat threads, and portals, React Native with Fabric and Hermes matches Flutter speed in daily use. Flutter leads mainly on custom 2D canvas graphics.',
    },
    {
      question: 'Can one backend power our Next.js website and our mobile app together?',
      answer:
        'Yes. Keeping PostgreSQL tables, auth rules, slot locks, and reward math in one HTTP API keeps web, mobile, and Wallet passes aligned.',
    },
    {
      question: 'Who owns the Apple App Store and Google Play accounts during development?',
      answer:
        'Your company opens and owns both developer accounts from day one. You keep full custody of bundle IDs, signing keys, and source code.',
    },
    {
      question: 'Should we launch Apple and Google Wallet passes before building a full app?',
      answer:
        'Yes, if your main goal is repeat visits or lock-screen reminders. Wallet passes over a fast web checkout ship quicker and avoid App Store install friction.',
    },
  ],
};
