import type { BlogPost } from '../types';

export const flutterVsRnPost: BlogPost = {
  slug: 'flutter-vs-react-native-which-should-you-choose',
  title: 'Flutter vs React Native / Expo: Practical trade-offs for product teams',
  seoTitle: 'Flutter vs React Native / Expo Guide | Projekts Vision',
  metaDescription:
    'Compare Flutter vs React Native / Expo: shared TypeScript and Zod schemas with Next.js, native Wallet passes, performance, and maintenance cost.',
  excerpt:
    'How to decide between Flutter and React Native with Expo—comparing TypeScript & Zod schema sharing with Next.js, custom canvas rendering, and honest production proof.',
  category: 'Mobile & AI',
  cluster: 'Mobile',
  readingTime: '9 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-11-27',
  image: '/services/mobile-app-development.webp',
  ctaLabel: 'Scope your iOS & Android app architecture',
  relatedServiceSlug: 'mobile-app-development',
  relatedServiceSlugs: ['mobile-app-development', 'web-application-development', 'mvp-development'],
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  takeaways: [
    'When your web platform runs Next.js + TypeScript, React Native (Expo) lets one team share Zod schemas and API contracts directly.',
    'Honest portfolio note: our shipped production mobile apps (such as Glitz’s member client) run React Native / Expo plus native PassKit & Google Wallet—we have no Flutter build to showcase yet.',
    'Whichever framework fits, keep pricing logic, scheduling locks, and loyalty stamp ledgers strictly on the server.',
  ],
  diagram: {
    title: 'Shared Backend + Mobile Stack Decision',
    status: 'Mobile architecture',
    steps: [
      { code: '01', title: 'Audit Web Stack', detail: 'Check if Next.js / TypeScript already exists' },
      { code: '02', title: 'Shared API Contracts', detail: 'Reuse Zod validation & PostgreSQL REST endpoints' },
      { code: '03', title: 'Select Mobile Shell', detail: 'React Native / Expo (TS) vs Flutter (custom canvas)' },
      { code: '04', title: 'Wallet & Push Sync', detail: 'Offload quick loyalty wins to Apple & Google Wallet' },
    ],
  },
  body: [
    {
      type: 'callout',
      tone: 'tip',
      title: 'Quick verdict decision rule',
      text: 'Choose React Native with Expo if your business runs (or plans to build) a React / Next.js web application and wants shared TypeScript types and engineers moving fluidly across web and mobile. Consider Flutter when bespoke pixel-level custom canvas UI or an existing Dart-skilled team drives the roadmap.',
    },
    {
      type: 'p',
      text: 'Debates comparing Flutter against React Native often turn emotional on social media while missing the real reason cross-platform mobile projects run over budget. Startups rarely hit walls because Flutter’s impeller renderer or React Native’s bridge behaved slightly differently at frame sixty. They stall because maintaining two disconnected codebases, mismatched validation rules, and separate developer teams burns twice the coordination effort on every post-launch feature.',
    },
    {
      type: 'p',
      text: 'At Projekts Vision, we believe in complete technical transparency. **Our shipped mobile builds in production today run on React Native with Expo paired with server-generated Apple Wallet and Google Wallet passes—we do not currently showcase a shipped client Flutter project in our portfolio.** Below is an honest engineering comparison of how our [mobile app development team](/services/mobile-app-development) evaluates both choices alongside your [web application architecture](/services/web-application-development).',
    },
    {
      type: 'h2',
      id: '12-row-comparison-matrix',
      text: 'Flutter vs React Native / Expo across 12 practical engineering criteria',
    },
    {
      type: 'table',
      caption: 'Production architecture comparison for business & startup apps',
      columns: ['Criterion', 'React Native / Expo', 'Flutter'],
      rows: [
        ['Programming language', 'TypeScript / JavaScript', 'Dart'],
        ['Code sharing with Next.js web', 'Very high (types, Zod validators, helpers)', 'Low (separate API models required unless generated)'],
        ['Full-stack team efficiency', 'One TypeScript team handles web + mobile + API', 'Often requires dedicated Dart/Flutter specialists'],
        ['UI philosophy', 'Bridges real native iOS/Android platform components', 'Renders its own custom widget canvas via Skia/Impeller'],
        ['Bespoke 60fps graphics & animations', 'Strong via Reanimated / Gesture Handler', 'Strong natively inside custom widget trees'],
        ['Over-the-air JS bugfix updates', 'Built cleanly into Expo EAS Update for JS changes', 'Requires store binary resubmit or third-party patchers'],
        ['Apple Wallet / Google Wallet tie-ins', 'Mostly server-side PassKit & RS256 REST regardless', 'Mostly server-side PassKit & RS256 REST regardless'],
        ['Form & API schema safety', 'Share exact Zod validation schemas client + server', 'Generate or maintain API contracts; validate input on the server'],
        ['Native hardware bridging', 'Expo Modules API + custom Swift/Kotlin plugins', 'Platform channels + custom Swift/Kotlin code'],
        ['Initial app download footprint', 'Lean managed builds with Hermes JS runtime', 'Measure a representative release build; size depends on features and assets'],
        ['Long-term hiring & handover', 'Broad React/TypeScript engineer market globally', 'Focused specialized Flutter developer pool'],
        ['Best default fit for MVP + Web', 'Evaluate shared React skills and required native integrations', 'Better when mobile-only with heavy custom canvas UI'],
      ],
    },
    {
      type: 'h2',
      id: 'glitz-expo-zod-production-case',
      text: 'Inside a shipped architecture: how Glitz shares TypeScript contracts across web & Expo mobile',
    },
    {
      type: 'p',
      text: 'On [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio), the salon already needed a fast public Next.js 16 storefront for local North County San Diego search, bilingual contract signing, and staff admin queues. Shipping the Expo React Native (0.81.5) member application (`com.glitzandglamours.member`) alongside that web platform avoided inventing a second stack.',
    },
    {
      type: 'p',
      text: 'Instead of duplicating booking rules or stamp formulas on customer phones, validation contracts, referral formatting (`GLAM-XXXXXX`), and availability endpoints live centrally on PostgreSQL + Next.js REST routes. The Expo mobile client authenticates cleanly against the exact same API surface powering web `/card` and staff consoles—making every appointment completion stamp update consistently across web, Expo mobile, Apple Wallet, and Google Wallet simultaneously.',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/loyalty-wallet-pass.webp',
      alt: 'Glitz & Glamour 10-stamp digital loyalty pass synchronized across mobile wallets and web',
      caption:
        'Shared server state in production: completing an appointment updates web, the Expo mobile app (`com.glitzandglamours.member`), Apple Wallet, and Google Wallet together cleanly.',
      width: 1440,
      height: 900,
    },
    {
      type: 'h2',
      id: 'shared-zod-example',
      text: 'How shared TypeScript & Zod schemas cut bugs between web and mobile',
    },
    {
      type: 'p',
      text: 'When both your Next.js API backend and Expo mobile application validate payloads from a single shared TypeScript schema package, mobile releases stop breaking silently whenever backend rules evolve:',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Shared booking schema enforced identically on Next.js API routes and Expo UI',
      code: `import { z } from 'zod';

export const BookingRequestSchema = z.object({
  serviceId: z.string().min(1),
  locationSlug: z.enum(['san-marcos', 'vista']),
  preferredSlotIso: z.string().datetime(),
  notes: z.string().max(400).optional(),
});

export type BookingRequest = z.infer<typeof BookingRequestSchema>;`,
    },
    {
      type: 'h2',
      id: 'when-we-would-pick-flutter',
      text: 'When choosing Flutter genuinely makes architectural sense',
    },
    {
      type: 'p',
      text: 'Even though our TypeScript-centered web + mobile stacks lean heavily toward React Native / Expo, there are clear scenarios where we recommend evaluating Flutter openly during discovery:',
    },
    {
      type: 'ul',
      items: [
        '**Graphic-intensive custom interfaces:** Interactive design tools, custom financial/chart canvases, or heavily branded micro-interactions where uniform pixel rendering across Android devices matters more than native OS controls.',
        '**Pure mobile product without a complex React web portal:** If your website is a tiny static brochure and your product lives 100% inside mobile phones.',
        '**In-house Dart engineering team:** If the engineers maintaining the repository after handover already specialize in Flutter and Dart rather than React and TypeScript.',
      ],
    },
    {
      type: 'p',
      text: 'Think carefully about total hiring, onboarding speed, and handover ownership before locking a mobile framework too early. Both frameworks can consume the same backend. Team skill, required native integrations and supported release workflow matter more than a universal claim about cost or engineering velocity.',
    },
    {
      type: 'h2',
      id: 'release-pipelines-and-maintenance',
      text: 'Store submissions, OS upgrades & 24-month maintenance realities',
    },
    {
      type: 'p',
      text: 'Choosing a framework affects not just Week 1 Velocity, but Month 12 Operations every time Apple ships a new Xcode/iOS SDK requirement or Google Play bumps its target Android API level. Both React Native (especially with Expo Managed & EAS Build) and Flutter have matured significantly in release automation, yet architectural sprawl punishes neglected dependencies quickly.',
    },
    {
      type: 'ul',
      items: [
        '**Keep native module dependencies lean:** Every extra third-party native bridge (camera wrappers, obscure chart SDKs, niche auth plug-ins) adds build-chain upgrade risk once iOS and Android release annual OS updates.',
        '**Isolate business rules outside client binaries:** Keeping discount formulas, retainer calculations, and stamp triggers purely inside server endpoints lets your team roll out business tweaks instantly without waiting days for App Store or Play Store human review.',
        '**Automate signed TestFlight and Play Internal tracks early:** Shipping build 0.1 to real test phones during milestone two catches keyboard-avoidance bugs, safe-area inset clipping, and sluggish list scrolling far cheaper than a big end-of-project QA crunch.',
        '**Maintain single store-account custody:** Register Apple Developer and Google Play Console strictly under your company organization so transfer drama never blocks future releases.',
      ],
    },
    {
      type: 'h2',
      id: 'testing-and-offline-resilience',
      text: 'Automated QA, push notifications & offline field resilience',
    },
    {
      type: 'p',
      text: 'Cross-platform mobile apps stay reliable in everyday use when offline caching, background token refresh, and push delivery paths are planned before sprint two. With React Native / Expo, end-to-end validation logic mirrors web unit tests cleanly using TypeScript, while native EAS builds deliver consistent APNs push notifications and deep links into booking or Wallet screens.',
    },
    {
      type: 'p',
      text: 'When designing field-service tools or apps used inside basements, job sites, or spotty mobile zones, store unsent form records inside explicit local transaction queues marked with client-generated UUID idempotency keys. That way, whether built in Expo or Flutter, intermittent cellular reconnects sync cleanly without creating duplicate customer records or lost uploads.',
    },
    {
      type: 'h2',
      id: 'wallet-and-cost-comparison',
      text: 'Mobile cost structure & the Wallet-pass shortcut',
    },
    {
      type: 'p',
      text: 'Before funding any full App Store and Play Store build—whether React Native or Flutter—ask one crucial question: do customers genuinely need to install a binary app to get value? For studio loyalty cards, appointment reminders, or event passes, building direct Apple Wallet (`.pkpass` + APNs) and Google Wallet passes over a responsive Next.js portal often delivers faster adoption at far smaller scope.',
    },
    {
      type: 'p',
      text: 'When a dedicated app is justified, we scope focused companion apps and full cross-platform builds individually under a written fixed project quote agreed before development begins—with zero hourly billing. Compare fixed project builds vs ongoing maintenance plans on our [pricing page](/pricing), estimate full scope in our [software cost breakdown](/blog/how-much-does-custom-software-development-cost), or review how one API supports both clients in [one backend for web and mobile products](/solutions/web-mobile-shared-backend).',
    },
    {
      type: 'cta',
      title: 'Unsure whether web + Wallet or full iOS/Android fits best?',
      text: 'Share your product loop and existing web stack. Our engineers will tell you honestly whether Expo, Flutter, or Wallet passes fit leanest.',
      ctaLabel: 'Review mobile architecture options',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Have you shipped production apps in React Native / Expo or Flutter?',
      answer:
        'Our live shipped production mobile application (such as Glitz & Glamour Studio’s member app) uses React Native with Expo sharing REST endpoints alongside Next.js, Apple Wallet, and Google Wallet. We evaluate Flutter transparently when custom canvas UI or Dart team skills make it stronger.',
    },
    {
      question: 'Can one backend power both our website and iOS/Android mobile apps?',
      answer:
        'Yes—keeping scheduling math, role checks, and PostgreSQL ledgers in one shared API ensures web portals, mobile apps, and Wallet passes never drift out of sync.',
    },
    {
      question: 'Is React Native slower than Flutter for everyday business and booking apps?',
      answer:
        'For booking flows, dashboards, chat drawers, catalogs, and customer portals, modern React Native with Hermes and native navigation delivers smooth responsive performance indistinguishable to end users.',
    },
    {
      question: 'Who owns the Apple Developer and Google Play Console accounts?',
      answer:
        'Your company creates and owns both store developer accounts cleanly from day one, retaining full custody of bundle IDs, signing keys, and review history.',
    },
    {
      question: 'How much does a cross-platform mobile app cost to build?',
      answer:
        'Every engagement, from focused scoping modules to complete cross-platform releases, is priced under a written fixed project quote broken into clear milestones, with zero hourly billing and optional monthly maintenance contracts.',
    },
  ],
  published: true,
};
