import type { Solution } from './index';

export const webMobileSharedBackendSolution: Solution = {
  slug: 'web-mobile-shared-backend',
  title: 'Shared Backend for Web and Mobile Applications',
  seoTitle: 'Shared Backend for Web and Mobile | Unified API & Auth',
  ogTitle: 'Shared Backend for Web & Mobile — One API for Browser & Expo',
  metaDescription:
    'Architect a shared backend for web and mobile with 1 SQL source of truth, unified auth, and idempotent webhooks on Next.js and Expo. Scope your API.',
  group: 'workflow',
  primaryKeyword: 'shared backend for web and mobile',
  secondaryKeywords: [
    'web and mobile shared backend architecture',
    'unified API for Next.js and React Native',
    'shared authentication web and mobile app',
    'backward-compatible mobile API versioning',
    'idempotent webhook sync across web and mobile',
  ],
  searchIntent: 'commercial',
  author: 'umar-farooq',
  reviewedBy: 'zeeshan-khan',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  review: 'pending-sme',
  intro:
    'A shared backend for web and mobile keeps your customer records, staff permissions, bookings, and reward balances in one place. Browser portals and iPhone or Android apps read from one source of truth. You avoid rebuilding business rules twice while still supporting offline field work and smooth app updates.',
  visual: {
    src: '/case-studies/glitz/mobile-member-companion.webp',
    alt: 'Glitz & Glamour Studio Expo mobile member companion app sharing one PostgreSQL backend with the web platform',
    caption:
      'Glitz & Glamour Studio Expo mobile companion app (com.glitzandglamours.member) sharing bookings, Kitty 2.0 chat, and 10-stamp Wallet balances over one PostgreSQL API.',
    width: 1200,
    height: 750,
  },
  service: 'mobile-app-development',
  study: 'glitz-and-glamour-studio',
  workflow: [
    {
      title: 'Split auth transport',
      text: 'Send HttpOnly SameSite cookies with CSRF checks to browsers and Keychain or Keystore tokens to mobile apps.',
    },
    {
      title: 'Keep one rule source',
      text: 'Check every booking, balance, and permission on the server so web and mobile never drift apart.',
    },
    {
      title: 'Version APIs safely',
      text: 'Add optional JSON fields and version checks so older store installs keep working after web updates.',
    },
    {
      title: 'Fan out webhooks',
      text: 'Run payment and visit events once, then push updates to web screens, Expo apps, and Wallet cards.',
    },
  ],
  questions: [
    'Which user tasks truly need a store app versus a fast web portal plus Apple and Google Wallet cards?',
    'How many months must older iOS and Android builds stay supported when your API changes?',
    'Which mobile screens can read cached data offline, and which writes must wait for live server locks?',
  ],
  risks: [
    [
      'Copied client math',
      'Calculate prices, slots, and points on the server instead of repeating math in web and app code.',
    ],
    [
      'Fake offline success',
      'Mark queued mobile writes as pending until the shared server saves them and returns a real ID.',
    ],
    [
      'Broken old app builds',
      'Keep API fields additive until old mobile versions phase out or show a clean update banner.',
    ],
  ],
  example:
    'Illustrative sync rule: a member cancels a visit on weak cell signal. The app shows "Cancel pending" with a request key and flips to "Cancelled" only after PostgreSQL commits it—matching the staff web view right away.',
  guides: [
    'apple-google-wallet-loyalty-cards-for-business',
    'flutter-vs-react-native-which-should-you-choose',
    'how-much-does-it-cost-to-build-a-mobile-app',
  ],
  sources: [
    {
      label: 'IETF RFC 9700 — Best Current Practice for OAuth 2.0 Security.',
      url: 'https://datatracker.ietf.org/doc/html/rfc9700',
      claim: 'Browsers and native apps face different token risks and need matching storage and rotation rules.',
    },
    {
      label: 'Expo Documentation — SecureStore.',
      url: 'https://docs.expo.dev/versions/latest/sdk/securestore/',
      claim: 'Mobile login tokens belong in iOS Keychain and Android Keystore—never plain AsyncStorage.',
    },
    {
      label: 'OWASP Cheat Sheet Series — Authorization Cheat Sheet.',
      url: 'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      claim: 'Every API route must verify user and record access on the server no matter which client called it.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/web-mobile-shared-backend-architecture.svg',
      note: 'Architecture diagram connecting Next.js HttpOnly cookie web clients and Expo Keychain token apps to one PostgreSQL authority and Wallet/push fan-out.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Glitz & Glamour Studio Next.js 16.1.1 + Prisma 6.4 backend shared with com.glitzandglamours.member Expo ~54 app (266 clicks and 11,851 impressions over 90 days; 64/69 URLs indexed as of Dec 1, 2026).',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up Roofing FastAPI 0.115.6 + PostgreSQL 16 + Redis 7 principal split (kind: "user" cookie + CSRF vs kind: "api_key" website intake; 68 clicks and 24,081 impressions as of Oct 11, 2026).',
    },
  ],
  body: [
    {
      type: 'h2',
      id: 'what-shared-backend-centralizes-vs-native',
      text: 'What a shared backend for web and mobile unifies—and what stays native',
    },
    {
      type: 'p',
      text: 'When teams build a website first and hire a second shop for iOS and Android later, they often end up with two databases and two sets of price bugs. Staff waste hours fixing mismatched points or double bookings. A shared backend fixes that by keeping users, roles, slots, payments, and logs in one server.',
    },
    {
      type: 'p',
      text: 'Sharing a backend does not mean treating a phone app like a tiny web tab. Through our [mobile app development services](/services/mobile-app-development) and [web application development services](/services/web-application-development), we keep business rules in one place while building clean native login storage, push alerts, offline states, and store release gates.',
    },
    {
      type: 'ul',
      items: [
        '**One source of truth:** Bookings, member stamps, contracts, and RBAC rules live once in PostgreSQL—never copied across two apps.',
        '**Right login per device:** Browsers use `HttpOnly` `SameSite=Lax` cookies, while mobile apps store tokens in iOS Keychain and Android Keystore.',
        '**Safe API updates:** Web pages update in minutes, while installed phone apps keep running smoothly through additive JSON fields.',
        '**One webhook, four screens:** A single visit or Stripe event updates web views, Expo push alerts, and Wallet passes with zero double grants.',
      ],
    },
    {
      type: 'h2',
      id: 'shipped-proof-nextjs-expo-and-fastapi',
      text: 'Shipped proof: Next.js, Expo, and FastAPI multi-client backends',
    },
    {
      type: 'p',
      text: 'We ship two proven shared-backend setups in live products. A Next.js + PostgreSQL API works great when web, admin, and Expo share one TypeScript repo. A Python FastAPI + PostgreSQL + Redis backend fits best when heavy background jobs and separate staff SPAs join the system.',
    },
    {
      type: 'p',
      text: 'In our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) (935 W San Marcos Blvd, Suite 101, San Marcos, CA 92078), one **Next.js `16.1.1`**, **Prisma `6.4`**, and **PostgreSQL** backend runs both the web platform (**266 clicks** and **11,851 impressions** over 90 days; **64 of 69** URLs indexed as of Dec 1, 2026) and the **Expo `~54.0.0` / React Native `0.81.5`** app (`com.glitzandglamours.member`). Members browse the 28-service catalog, book visits, chat with Kitty 2.0, upload photos to private MinIO S3 URLs, and check their 10-stamp `/card` on either screen.',
    },
    {
      type: 'p',
      text: 'When studio staff mark a visit `COMPLETED`, one `!booking.stampAwarded` check updates PostgreSQL once. That single commit fans out to the web `/card`, Expo push alerts, Apple PassKit HTTP/2 APNs (`@parse/node-apn`), and Google Wallet REST (`jose` RS256) with zero duplicate stamps.',
    },
    {
      type: 'image',
      src: '/diagrams/web-mobile-shared-backend-architecture.svg',
      alt: 'Diagram of a shared backend for web and mobile linking Next.js cookies, Expo tokens, and PostgreSQL',
      caption: 'Multi-client flow: browser cookies and mobile Keychain tokens meet at one versioned API, PostgreSQL database, and push fan-out.',
      width: 1200,
      height: 675,
    },
    {
      type: 'p',
      text: 'For **Rise Up Roofing & Construction** (`riseuprac.com`), a **Python FastAPI `0.115.6`**, **PostgreSQL 16**, and **Redis 7 (ARQ)** backend serves both a **React `19` Vite CRM SPA** and an 81-URL **Next.js `16.3.3`** site (**68 clicks** and **24,081 impressions** across 56 ranking pages as of Oct 11, 2026). It splits callers cleanly: staff use `kind: "user"` cookies plus HMAC-SHA256 `X-CSRF-Token` checks, while public forms use scoped `kind: "api_key"` keys (`user_id = None`) that can never hit staff routes.',
    },
    {
      type: 'h2',
      id: 'authentication-across-browsers-and-native-apps',
      text: 'Login across browsers and native apps: cookies, tokens, and store rules',
    },
    {
      type: 'p',
      text: 'Forcing mobile apps to scrape web cookies—or putting web tokens in `localStorage` just to match mobile—opens security gaps on both sides. Following [IETF OAuth 2.0 security best practices (RFC 9700)](https://datatracker.ietf.org/doc/html/rfc9700), we fit token transport to each client while mapping both to the same `User` and role rows on the server.',
    },
    {
      type: 'p',
      text: 'On web, `HttpOnly` cookies hide session keys from page scripts. On phones, tokens stay encrypted inside [Expo SecureStore (Keychain and Keystore)](https://docs.expo.dev/versions/latest/sdk/securestore/), paired with email OTP (`EmailOtp`) or `MobileAuthCode` login. Store review rules shape login scope too: in Glitz’s iOS app, Apple Sign-In (`usesAppleSignIn: true`) runs live alongside email OTP, while native Google OAuth stays clearly marked `Coming Soon` until OAuth client review clears—avoiding broken buttons in App Review.',
    },
    {
      type: 'table',
      caption: 'How web browsers and native apps share one API safely.',
      columns: ['Area', 'Web browser', 'iOS & Android app', 'Shared server rule'],
      rows: [
        [
          'Session store.',
          '`HttpOnly` `SameSite=Lax` cookie + CSRF.',
          'Keychain / Keystore token + rotation.',
          'Maps both to one `userId` and role check per [OWASP access rules](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html).',
        ],
        [
          'Update speed.',
          'Live for all users on deploy.',
          'Old store builds stay on phones for weeks.',
          'Additive fields, `/api/v1` paths, and min-version prompts.',
        ],
        [
          'Weak signal.',
          'Quick form retry or error banner.',
          'Cached reads + queued pending writes.',
          'Request keys block double writes on reconnect.',
        ],
        [
          'Alerts.',
          'Email, SMS, or web inbox.',
          'Expo Push / APNs / FCM + Wallet push.',
          'One event log sends to each active device channel.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'api-versioning-offline-and-webhook-fanout',
      text: 'API versions, offline limits, and safe webhook fan-out',
    },
    {
      type: 'p',
      text: 'If you rename a JSON field on Tuesday, your Next.js web app updates right away—but last month’s iPhone app will crash if that old field vanishes. We add new optional fields first, ship the store update, and watch `X-App-Version` headers until old builds fade out. Only true security or payment changes trigger a clean "Please update app" screen.',
    },
    {
      type: 'p',
      text: 'Offline screens need the same honesty. Caching upcoming visits, stamp counts, or job notes for weak signal is helpful. Faking a confirmed slot or payment offline is not. Any write that claims real capacity—such as a [custom booking platform](/solutions/custom-booking-platform) slot or a [bilingual contract signature](/solutions/bilingual-contract-signing)—shows `Pending sync` until PostgreSQL locks it with a unique request key.',
    },
    {
      type: 'h2',
      id: 'bff-pattern-and-api-protocol-choice',
      text: 'BFF pattern, REST vs GraphQL vs gRPC, and stack trade-offs',
    },
    {
      type: 'p',
      text: 'When web dashboards pull wide nested tables while mobile screens need lean paginated cards, avoid cluttering core business routes with `if (client === "mobile")` branches. Place a thin **BFF (Backend for Frontend)** adapter layer between clients and your domain services so each surface receives the exact payload it needs while authorization and pricing rules stay centralized.',
    },
    {
      type: 'table',
      caption: 'Choosing an API protocol for a shared web and mobile backend.',
      columns: ['Protocol', 'Best fit', 'Main trade-off'],
      rows: [
        [
          'REST + OpenAPI / Zod',
          'Standard CRUD, CDN caching, Wallet webhooks, and partner APIs',
          'Can over-fetch on wide screens unless shaped by a BFF route',
        ],
        [
          'GraphQL',
          'Rich multi-entity screens where mobile needs tight field selection',
          'Adds query complexity limits, caching overhead, and N+1 tuning',
        ],
        [
          'gRPC / WebSockets',
          'Internal service links, live chat, or real-time dispatch tracking',
          'Poor browser-direct ergonomics (needs gRPC-Web or proxy layer)',
        ],
      ],
    },
    {
      type: 'table',
      caption: 'Stack trade-offs across three common shared-backend foundations.',
      columns: ['Stack', 'Strength', 'Watch-out'],
      rows: [
        [
          'NestJS / Next.js + Zod + PostgreSQL',
          'Shared TypeScript types and validation schemas across web, API, and Expo',
          'Keep heavy PDF or media jobs off serverless request timeouts',
        ],
        [
          'FastAPI + PostgreSQL + Redis (ARQ)',
          'Auto-generated OpenAPI contracts, Python AI/data jobs, and crisp RBAC',
          'Web and mobile generate TS types from OpenAPI instead of sharing files',
        ],
        [
          'Supabase / BaaS',
          'Fast MVP auth, Postgres Row-Level Security, and built-in file storage',
          'Complex multi-step workflows still need edge/server functions for locks',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'companion-app-vs-web-and-wallet-first',
      text: 'When to add a mobile app vs launching web + Wallet passes first',
    },
    {
      type: 'p',
      text: 'Not every business needs an App Store build in Phase 1. If guests visit once a month to check stamps or rebook, a fast Next.js web portal plus [Apple & Google Wallet loyalty cards](/services/apple-google-wallet-development) puts your brand on the lock screen with zero app install drop-off. Compare our [Wallet loyalty cards for business guide](/blog/apple-google-wallet-loyalty-cards-for-business), our [Flutter vs React Native / Expo guide](/blog/flutter-vs-react-native-which-should-you-choose), and our [mobile app cost guide](/blog/how-much-does-it-cost-to-build-a-mobile-app) to see when camera tools, field queues, or weekly habits justify a full app.',
    },
    {
      type: 'h2',
      id: 'delivery-milestones-and-store-ownership',
      text: 'Build phases, store account ownership, and version testing',
    },
    {
      type: 'p',
      text: 'Whether we attach an Expo app to your live Next.js or FastAPI server or build web and mobile together, every phase ships under a clear fixed quote—see [how fixed project quotes work](/pricing).',
    },
    {
      type: 'ol',
      items: [
        '**API & login spec (Week 1–2):** Lock JSON schemas, cookie vs Keychain login flows, offline vs live screens, and store accounts.',
        '**Shared API & webhook core (Week 3–5):** Build PostgreSQL tables, server role checks, request keys, and private S3 upload links.',
        '**Web + Expo app build (Week 6–9):** Ship synced web and mobile screens, push token hooks, and [AI automation or lead queues](/services/ai-automation).',
        '**Old-build QA & store launch (Week 10–12):** Test N-1 app payloads against new routes, publish in YOUR Apple and Google accounts, and hand over CI.',
      ],
    },
    {
      type: 'cta',
      title: 'Plan one clean backend across your web platform and mobile app.',
      text: 'Tell us if you are adding an iOS and Android app to an existing web app or launching both together. We will map your API rules, login flow, and fixed quote.',
      ctaLabel: 'Scope your shared backend & app',
      href: '/contact?service=mobile-app-development',
    },
  ],
  faqs: [
    {
      question: 'Can React Native (Expo) and Flutter both use the same shared backend?',
      answer:
        'Yes. Because rules, validation, and role checks sit behind standard HTTPS JSON routes, your Next.js, Node, or Python FastAPI backend works with Expo, Flutter, Swift, or Kotlin alike. When your web side already uses TypeScript, Expo lets you share Zod types across both.',
    },
    {
      question: 'How does login work when browsers use cookies and mobile apps need tokens?',
      answer:
        'We run separate login transport routes backed by one user and role table. Browsers get `HttpOnly` `SameSite=Lax` cookies with CSRF guards, while mobile apps save rotating tokens inside iOS Keychain and Android Keystore via Expo SecureStore.',
    },
    {
      question: 'How do you stop a website API change from breaking older iPhone or Android apps?',
      answer:
        'We never delete or rename active JSON fields while older app builds are still in use. New features ship as optional fields, automated tests replay older app requests, and a small `/app-config` check shows an update prompt only when truly needed.',
    },
    {
      question: 'Should we build the web app and mobile app at the exact same time?',
      answer:
        'In most cases, launching the shared backend plus web app (and Wallet passes if useful) first proves your workflow faster. Your companion mobile app then plugs straight into live, battle-tested endpoints—just like Glitz & Glamour Studio grew from web into Expo.',
    },
    {
      question: 'How do offline actions avoid double bookings or double charges?',
      answer:
        'Read screens cache safely for bad signal, while writes carry a unique request UUID and show `Pending` until the server locks the slot or charge. If the phone retries after a dropped reply, the server returns the first saved record instead of running it twice.',
    },
    {
      question: 'Who owns the Apple Developer, Google Play, and cloud accounts?',
      answer:
        'Your company owns the Apple Developer account, Google Play Console, domain, PostgreSQL database, S3 bucket, and push keys directly. We wire build pipelines into your accounts so you keep full control.',
    },
  ],
  published: true,
};
