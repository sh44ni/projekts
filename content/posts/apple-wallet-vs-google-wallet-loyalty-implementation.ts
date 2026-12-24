import type { BlogPost } from '../types';

export const appleWalletVsGoogleWalletLoyaltyImplementationPost: BlogPost = {
  slug: 'apple-wallet-vs-google-wallet-loyalty-implementation',
  title: 'Apple Wallet vs Google Wallet Loyalty Implementation Guide',
  seoTitle: 'Apple Wallet vs Google Wallet Loyalty: PassKit & REST',
  metaDescription:
    'Compare Apple Wallet vs Google Wallet loyalty engineering: PKPass signing, APNs callbacks, RS256 JWT links, and Glitz 10-stamp proof. Read the guide.',
  ogTitle: 'Apple Wallet vs Google Wallet Loyalty: Engineering Deep-Dive',
  excerpt:
    'Apple Wallet vs Google Wallet loyalty builds split right below the card UI. Apple signs downloadable .pkpass ZIP files that iPhones pull after silent APNs alerts, while Google hosts cloud LoyaltyClass and LoyaltyObject records updated over REST. Keep one server ledger as the sole source of truth.',
  category: 'Mobile & AI',
  cluster: 'Wallet loyalty',
  readingTime: '9 min read',
  publishedAt: '2026-11-30',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  author: 'zeeshan-khan',
  reviewedBy: 'umar-farooq',
  editorId: 'zeeshan-khan',
  primaryKeyword: 'Apple Wallet vs Google Wallet loyalty',
  secondaryKeywords: [
    'PassKit pkpass vs Google Wallet API',
    'Google Wallet LoyaltyClass LoyaltyObject',
    'Apple Wallet webServiceURL APNs update',
    'Pass Type ID certificate renewal',
    'RS256 Save to Google Wallet JWT',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  published: true,
  image: '/services/apple-google-wallet-development.webp',
  ctaLabel: 'Scope your dual-Wallet build',
  relatedServiceSlug: 'apple-google-wallet-development',
  relatedServiceSlugs: ['apple-google-wallet-development', 'custom-software-development'],
  relatedSolutionSlug: 'salon-loyalty-software',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'mobile-app-development',
  sources: [
    {
      label: 'Apple Developer — Apple Wallet Get Started',
      url: 'https://developer.apple.com/wallet/get-started/',
      claim: 'Apple Wallet passes require an Apple Developer Program account and a Pass Type ID signing certificate.',
    },
    {
      label: 'Apple Developer — Adding a Web Service to Update Passes',
      url: 'https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes',
      claim: 'Updatable PassKit passes implement five HTTPS endpoints for device registration, serial lookup, pass download, and error logging.',
    },
    {
      label: 'Google for Developers — How Google Wallet Loyalty Classes and Objects Work',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work',
      claim: 'Google Wallet separates program-wide LoyaltyClass templates from member-specific LoyaltyObject state.',
    },
    {
      label: 'Google for Developers — Update Passes',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates',
      claim: 'PUT replaces an entire Google Wallet resource and clears omitted fields, whereas PATCH updates selected fields and replaces target arrays.',
    },
    {
      label: 'Google for Developers — Trigger Push Notifications',
      url: 'https://developers.google.com/wallet/retail/loyalty-cards/use-cases/trigger-push-notifications',
      claim: 'Google Wallet throttles field-update push notifications per object within a 24-hour window.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/apple-wallet-vs-google-wallet-loyalty-implementation-sync.svg',
      note: 'Side-by-side protocol comparison of Apple PassKit APNs pull refreshes and Google Wallet REST PATCH mutations.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'Verified production PassKit (passkit-generator@^3.5.7, @parse/node-apn@^7.1.0, /api/apple-wallet/v1/*) and Google Wallet (jose@^6.1.3, walletobjects.googleapis.com) implementation in Glitz & Glamour Studio.',
    },
  ],
  takeaways: [
    'Keep one PostgreSQL member row as your single source of truth. Treat Apple .pkpass files and Google objects strictly as display views.',
    'Apple uses an APNs pull loop across five PassKit routes. Google uses RS256 Save JWT links and server-to-Google REST PATCH calls.',
    'Track annual Apple Pass Type ID cert dates and merge arrays carefully on Google PATCH calls so saved pass messages stay intact.',
  ],
  diagram: {
    title: 'Dual-Platform Pass Sync Loop',
    status: 'Protocol guide',
    steps: [
      { code: '01', title: 'Member Ledger', detail: 'PostgreSQL commits member M-42 stamp or point change.' },
      { code: '02', title: 'Apple Pull', detail: 'Empty HTTP/2 APNs wakes iPhone to GET fresh signed .pkpass.' },
      { code: '03', title: 'Google Push', detail: 'Server PATCHes LoyaltyObject via service-account auth.' },
      { code: '04', title: 'Cert & Token Ops', detail: 'Renew annual Apple certs and prune 410 Gone push tokens.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: '**Apple Wallet vs Google Wallet loyalty** builds split at the wire level right below the screen. Apple signs `.pkpass` ZIP files and wakes iPhones over silent APNs pushes so devices pull fresh files from your server. Google hosts cloud `LoyaltyClass` and `LoyaltyObject` records that your server updates over REST.',
    },
    {
      type: 'p',
      text: 'Teams that treat both wallets as simple QR files hit silent sync bugs fast. iPhones freeze when an annual cert expires or a `Last-Modified` header stays stale. Android cards drop text rows when an unsafe `PUT` or array `PATCH` wipes prior fields. As part of our [Wallet loyalty cards for business](/blog/apple-google-wallet-loyalty-cards-for-business) cluster, this guide walks through the wire rules, route code, and key ops we run in [Apple & Google Wallet development](/services/apple-google-wallet-development).',
    },
    {
      type: 'h2',
      id: 'core-protocol-split',
      text: 'Core protocol split in Apple Wallet vs Google Wallet loyalty',
    },
    {
      type: 'p',
      text: 'Lock down one rule before writing any wallet code: neither Apple nor Google owns your reward math. Start with one member ID, clear earn rules, and a PostgreSQL ledger that works even if a buyer never saves a pass. When a buyer moves from a Pixel phone to an iPhone—or opens a web view—both screens read the same member row instead of making two stray accounts.',
    },
    {
      type: 'image',
      src: '/diagrams/apple-wallet-vs-google-wallet-loyalty-implementation-sync.svg',
      alt: 'Apple Wallet vs Google Wallet loyalty protocol diagram comparing PassKit APNs pull and REST PATCH',
      caption:
        'One PostgreSQL ledger drives two sync paths: signed .pkpass bundles pulled by iOS after APNs pushes versus Google Cloud LoyaltyObject REST updates.',
      width: 1200,
      height: 675,
    },
    {
      type: 'table',
      caption: 'Comparing Apple PassKit and Google Wallet loyalty APIs layer by layer.',
      columns: ['Layer', 'Apple Wallet (PassKit)', 'Google Wallet (REST API)'],
      rows: [
        [
          'Pass format.',
          'Signed `.pkpass` ZIP file stored on the iPhone.',
          'Cloud JSON (`LoyaltyClass` + `LoyaltyObject`) on Google.',
        ],
        [
          'Save login.',
          'No Apple ID login prompt; direct file install.',
          'Needs a Google Account; syncs tied Android phones.',
        ],
        [
          'First save auth.',
          'PKCS#7 file signature using Pass Type ID cert.',
          'Server-signed `RS256` Save JWT (`savetowallet`).',
        ],
        [
          'Update model.',
          'Pull: empty APNs push -> iPhone `GET`s new `.pkpass`.',
          'Push: server `PATCH`es Google API; Google syncs phone.',
        ],
        [
          'Card layout.',
          'Store Card front strip plus a flip-back info view.',
          'Single scrolling card; Google enforces color contrast.',
        ],
        [
          'Lock-screen alert.',
          'Fires when a field changes and sets `changeMessage` (`%@`).',
          'Managed by Google with strict 24-hour push caps.',
        ],
        [
          'Issuer fee.',
          '$99/year Apple Developer account.',
          'No annual Google Wallet Console fee.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'apple-passkit-architecture',
      text: 'Apple PassKit: signed .pkpass bundles and 5 callback routes',
    },
    {
      type: 'p',
      text: 'Per [Apple Wallet setup docs](https://developer.apple.com/wallet/get-started/), every iOS loyalty card is a ZIP archive. It holds `pass.json` (your `passTypeIdentifier`, `teamIdentifier`, `serialNumber`, `webServiceURL`, `authenticationToken`, barcode, and fields), PNG art (`icon`, `logo`, `strip`), `manifest.json` file hashes, and a detached PKCS#7 `signature`. If one byte changes without rebuilding the manifest and signature, iOS rejects the file.',
    },
    {
      type: 'p',
      text: 'Static tickets stop there, but loyalty cards must refresh. When `pass.json` sets an HTTPS `webServiceURL` and a random `authenticationToken` (16+ chars), iOS calls the five routes defined in [Apple’s PassKit Web Service docs](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes):',
    },
    {
      type: 'ol',
      items: [
        '`POST /v1/devices/{deviceId}/registrations/{passTypeId}/{serial}` — Saves the iPhone `pushToken` for that card serial after checking the `ApplePass` auth header.',
        '`GET /v1/devices/{deviceId}/registrations/{passTypeId}?passesUpdatedSince={tag}` — Returns JSON serials changed since the phone’s last sync tag.',
        '`GET /v1/passes/{passTypeId}/{serial}` — Streams a freshly signed `.pkpass` binary, or returns `304 Not Modified` when `If-Modified-Since` matches.',
        '`DELETE /v1/devices/{deviceId}/registrations/{passTypeId}/{serial}` — Deletes the token row when a buyer removes the card.',
        '`POST /v1/log` — Receives iOS PassKit error logs so your team can spot broken fields fast.',
      ],
    },
    {
      type: 'p',
      text: 'Note what the APNs push sends: an empty JSON body (`{}`) over HTTP/2 using your Pass Type ID cert as the topic. That push never holds the new stamp count. It just tells the iPhone to call routes #2 and #3. Apple also caps `locations` geofence pins at **10 GPS coordinates per `.pkpass`**, so multi-branch chains should embed the 10 nearest stores around each member rather than dumping every site.',
    },
    {
      type: 'code',
      lang: 'json',
      caption: 'Minimal Apple Wallet pass.json structure with changeMessage alerts and 10-pin geofence limit.',
      code: `{
  "formatVersion": 1,
  "passTypeIdentifier": "pass.com.example.loyalty",
  "teamIdentifier": "ABCDE12345",
  "serialNumber": "m_0042",
  "organizationName": "Example Studio",
  "description": "VIP 10-Stamp Card",
  "webServiceURL": "https://example.com/api/apple-wallet/",
  "authenticationToken": "random-token-16-chars-min",
  "locations": [
    { "latitude": 33.1434, "longitude": -117.1661, "relevantText": "Check in to earn your stamp." }
  ],
  "storeCard": {
    "primaryFields": [
      { "key": "stamps", "label": "STAMPS", "value": "7 / 10", "changeMessage": "You now have %@ stamps." }
    ]
  }
}`,
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Checking ApplePass auth and serving a fresh .pkpass file on GET /v1/passes.',
      code: `// Check ApplePass header and return 304 or fresh .pkpass bytes.
export async function getApplePass(req: Request, serial: string) {
  const token = (req.headers.get('authorization') ?? '').replace(/^ApplePass\\s+/, '');
  const row = token ? await db.walletPass.findUnique({ where: { serial } }) : null;
  if (!row || !safeEqual(row.authToken, token)) {
    return new Response('Unauthorized', { status: 401 });
  }
  // Skip rebuild if iPhone already holds latest timestamp.
  const since = req.headers.get('if-modified-since');
  if (since && new Date(since) >= row.updatedAt) {
    return new Response(null, { status: 304 });
  }
  const buf = await signPkpass(row.memberId, row.serial);
  return new Response(buf, {
    headers: {
      'Content-Type': 'application/vnd.apple.pkpass',
      'Last-Modified': row.updatedAt.toUTCString(),
    },
  });
}`,
    },
    {
      type: 'h2',
      id: 'google-wallet-class-object-architecture',
      text: 'Google Wallet: LoyaltyClass, LoyaltyObject, and RS256 JWTs',
    },
    {
      type: 'p',
      text: 'Google splits state across two cloud records, as shown in [Google Wallet class and object docs](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work). A `LoyaltyClass` (`{issuerId}.{classKey}`) stores shared brand settings: business name, logo URL, program title, and layout rules. Because editing a `LoyaltyClass` changes every issued card at once, run class edits through reviewed deploy scripts, never live user routes.',
    },
    {
      type: 'p',
      text: 'Each member gets one `LoyaltyObject` (`{issuerId}.{memberKey}`) linked to that class. Save that stable object ID in your database so repeat save clicks reuse the same record instead of making duplicate cards. To render a "Save to Google Wallet" link, your server signs an `RS256` JWT with your Google Cloud service account private key—never in browser code—and appends it to `https://pay.google.com/gp/v/save/{jwt}`.',
    },
    {
      type: 'p',
      text: 'Be clear about JWT security during code review. `RS256` signing proves issuer integrity so users cannot fake point totals in the URL. It does **not** encrypt the payload; anyone can Base64-decode the token. Put only safe display fields (`accountId`, random barcode token, and stamp count) inside the JWT.',
    },
    {
      type: 'h2',
      id: 'mutation-traps-put-vs-patch',
      text: 'Mutation traps: PUT vs PATCH, array wipes, and push caps',
    },
    {
      type: 'p',
      text: 'Two Google API rules catch teams off guard. First, [Google Wallet update docs](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates) split full `PUT` from partial `PATCH`. Sending a `PUT` with only `loyaltyPoints` wipes out omitted `barcode`, `linksModuleData`, and text rows. Always use `PATCH` for point changes—and remember that **patching an array replaces the whole array**. If two jobs write to `messages[]` or `textModulesData[]`, rebuild the full intended array from your database before patching.',
    },
    {
      type: 'p',
      text: 'Second, [Google Wallet push docs](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/trigger-push-notifications) cap how many lock-screen alerts one object can fire in 24 hours. Third, Google applies **Material You dynamic styling and dark-mode contrast checks** to `hexBackgroundColor` on the `LoyaltyClass`—so exact pastel or low-contrast hex codes can render darker than your Figma mockup. Test both light and dark Android themes on a real phone before finalizing card art. Also, NFC Smart Tap needs separate Google certification and supported POS readers.',
    },
    {
      type: 'code',
      lang: 'json',
      caption: 'Partial Google Wallet LoyaltyObject PATCH payload preserving barcode and linksModuleData.',
      code: `{
  "loyaltyPoints": {
    "label": "Stamps",
    "balance": { "int": 7 }
  },
  "textModulesData": [
    { "id": "reward_status", "header": "Next Reward", "body": "3 visits left for your VIP spin" }
  ]
}`,
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Signing a Google Wallet RS256 Save URL on the server with jose.',
      code: `// Sign Save-to-Google-Wallet link on server; keep private key out of client JS.
import { importPKCS8, SignJWT } from 'jose';

export async function makeGoogleSaveUrl(issuerId: string, memberId: string, stamps: number) {
  const key = await importPKCS8(process.env.GOOGLE_WALLET_PRIVATE_KEY!, 'RS256');
  // Reuse deterministic object ID so retries update one pass.
  const jwt = await new SignJWT({
    iss: process.env.GOOGLE_WALLET_CLIENT_EMAIL!,
    aud: 'google',
    typ: 'savetowallet',
    payload: {
      loyaltyObjects: [{
        id: \`\${issuerId}.m_\${memberId}\`,
        classId: \`\${issuerId}.vip_stamps\`,
        state: 'ACTIVE',
        loyaltyPoints: { label: 'Stamps', balance: { int: stamps } },
      }],
    },
  }).setProtectedHeader({ alg: 'RS256', typ: 'JWT' }).sign(key);
  return \`https://pay.google.com/gp/v/save/\${jwt}\`;
}`,
    },
    {
      type: 'h2',
      id: 'certificate-renewal-and-custody',
      text: 'Certificate renewal, APNs 410 cleanup, and key custody',
    },
    {
      type: 'p',
      text: 'Shipping pass #1 takes days; keeping passes working in month 13 takes clear ownership. Apple Pass Type ID certs expire one year after issue. Saved `.pkpass` cards stay visible in Apple Wallet after normal expiry, **but new saves and APNs updates fail** until you renew the cert under the exact same `passTypeIdentifier`. Cert *revocation* is far harsher and breaks trust right away—never revoke an active cert during normal yearly renewal.',
    },
    {
      type: 'ul',
      items: [
        '**Name a renewal owner:** Keep the Apple Developer account and Google Wallet Console under the client’s company name, store keys in server secrets, and alert 30 days before expiry.',
        '**Test rotation on real phones:** Issue a test card before swapping keys, load the renewed Pass Type ID cert, push a stamp change, and check that the saved iPhone card pulls the new value under the same `serialNumber`.',
        '**Clean up `410 Gone` tokens:** When APNs returns HTTP `410` (deleted card or dead device), remove that registration row without printing full push tokens into plain logs.',
      ],
    },
    {
      type: 'h2',
      id: 'worked-dual-platform-example',
      text: 'Worked example: syncing member M-42 across iOS and Android',
    },
    {
      type: 'callout',
      tone: 'tip',
      title: 'Illustrative M-42 flow plus live Glitz & Glamour Studio proof.',
      text: 'Say fictional member M-42 has 6 of 10 stamps and holds passes on both an iPhone and an Android work phone. Finishing a visit writes stamp #7 once in PostgreSQL, then queues two sync jobs. If Google’s API lags for 20 seconds, the retry worker patches object M-42 to 7 without adding a second stamp.',
    },
    {
      type: 'p',
      text: 'We run this exact two-pipe setup in production for [Glitz & Glamour Studio](/case-studies/glitz-and-glamour-studio) in San Marcos, California (Suite 101). That build pairs `passkit-generator@^3.5.7` and `@parse/node-apn@^7.1.0` on `/api/apple-wallet/v1/*` with `jose@^6.1.3` against `walletobjects.googleapis.com`. For the SQL transaction and redemption locks behind that flow, read [automatic loyalty stamps after appointment completion](/blog/automatic-loyalty-stamps-after-appointment-completion). To see front-desk workflows, check our [salon loyalty software](/solutions/salon-loyalty-software) page, run 24-month math in the [Wallet loyalty cost calculator](/tools/wallet-loyalty-cost-calculator), or browse our [engineering guides hub](/blog).',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/wallet-dual-passes.webp',
      alt: 'Dual Apple Wallet and Google Wallet 10-stamp loyalty cards synced from one Glitz & Glamour Studio ledger',
      caption:
        'Dual Apple Wallet and Google Wallet loyalty passes in Glitz & Glamour Studio: both devices display identical stamp balances from one PostgreSQL member ledger.',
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
        '[Apple Developer — Apple Wallet Get Started](https://developer.apple.com/wallet/get-started/) — Pass Type IDs and signed bundles.',
        '[Apple Developer — Adding a Web Service to Update Passes](https://developer.apple.com/documentation/walletpasses/adding-a-web-service-to-update-passes) — Five callback routes and APNs pull flow.',
        '[Google for Developers — How Google Wallet Loyalty Classes and Objects Work](https://developers.google.com/wallet/retail/loyalty-cards/overview/how-classes-objects-work) — Class templates vs member objects.',
        '[Google for Developers — Update Passes](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/updates) — PUT replacement vs PATCH array rules.',
        '[Google for Developers — Trigger Push Notifications](https://developers.google.com/wallet/retail/loyalty-cards/use-cases/trigger-push-notifications) — 24-hour notification caps.',
      ],
    },
    {
      type: 'cta',
      title: 'Need clean PassKit and Google Wallet sync with zero vendor lock-in?',
      text: 'Send us your POS or booking setup and reward rules. We will scope a fixed-quote dual-Wallet build that your team owns.',
      ctaLabel: 'Scope your Wallet build',
      href: '/contact?service=apple-google-wallet-development',
    },
  ],
  faqs: [
    {
      question: 'Why does my Apple Wallet card update quietly without a lock-screen banner?',
      answer:
        'Apple Wallet shows a lock-screen alert only when the new `.pkpass` changes a field value that defines a `changeMessage` string with `%@`, and notifications stay enabled on the phone.',
    },
    {
      question: 'How does PUT differ from PATCH in the Google Wallet REST API?',
      answer:
        'A PUT call replaces the full LoyaltyObject or LoyaltyClass and wipes optional fields you leave out. A PATCH call edits only sent fields, though patching an array still replaces that whole array.',
    },
    {
      question: 'Can one member use both Apple Wallet and Google Wallet on one account?',
      answer:
        'Yes. Keep the true balance under one member ID in PostgreSQL and push updates to both the registered Apple serials and the Google LoyaltyObject ID.',
    },
    {
      question: 'Does an RS256 Save to Google Wallet JWT encrypt member fields?',
      answer:
        'No. RS256 signing proves the token came from your server so users or scripts cannot spoof points, but the payload stays Base64-readable. Keep private data on your server.',
    },
    {
      question: 'What breaks if our Apple Pass Type ID certificate expires?',
      answer:
        'Passes already saved on iPhones stay visible in Apple Wallet, but your server cannot sign new passes or send APNs updates until you renew the cert under the same Pass Type ID.',
    },
  ],
};
