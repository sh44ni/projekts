import type { BlogPost } from '../types';

export const capiPost: BlogPost = {
  slug: 'google-ads-meta-capi-server-side-attribution',
  title: 'Google Ads & Meta Conversions API: Server-Side Attribution Guide',
  seoTitle: 'Server-Side Attribution: Google Ads & Meta CAPI Guide',
  metaDescription:
    'Set up server-side attribution with Meta Conversions API event_id deduplication, Google Ads Enhanced Conversions, Consent Mode v2, and fast Next.js.',
  ogTitle: 'Google Ads & Meta Conversions API: Server-Side Attribution Guide',
  excerpt:
    'Why browser-only ad pixels drop real leads—and how Next.js backend validation, Meta CAPI event_id deduplication, Google Enhanced Conversions, and Consent Mode v2 restore clean attribution.',
  category: 'SEO & Ads',
  cluster: 'SEO & Ads',
  readingTime: '10 min read',
  publishedAt: '2026-11-14',
  updatedAt: '2026-12-24',
  lastReviewedAt: '2026-12-24',
  author: 'bilal-ahmed',
  reviewedBy: 'zeeshan-khan',
  editorId: 'bilal-ahmed',
  primaryKeyword: 'server-side attribution',
  secondaryKeywords: [
    'Meta Conversions API event_id deduplication',
    'Google Ads Enhanced Conversions',
    'GCLID and fbclid CRM tracking',
    'Google Consent Mode v2',
    'Next.js server-side conversion tracking',
  ],
  searchIntent: 'informational',
  review: 'pending-sme',
  image: '/blog/covers/paid-ads-capi-attribution.webp',
  ctaLabel: 'Audit your ad attribution & landing speed',
  relatedServiceSlug: 'paid-advertising',
  relatedServiceSlugs: ['paid-advertising', 'search-engine-optimization', 'web-application-development'],
  relatedSolutionSlug: 'custom-booking-platform',
  relatedCaseStudySlug: 'glitz-and-glamour-studio',
  proboScene: 'paid-advertising',
  sources: [
    {
      label: 'Meta Marketing API — Handling Duplicate Pixel and Conversions API Events.',
      url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/',
      claim: 'Redundant browser and server events require matching event_name and event_id values so Meta keeps one deduplicated conversion.',
    },
    {
      label: 'Meta Marketing API — Customer Information Parameters.',
      url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/',
      claim: 'Contact identifiers such as email and phone must be normalized and SHA-256 hashed before transmission, while fbp and fbc remain unhashed.',
    },
    {
      label: 'Google Ads API — Enhanced Conversions for Web.',
      url: 'https://developers.google.com/google-ads/api/docs/conversions/enhance-conversions',
      claim: 'Enhanced Conversions supplements conversion tags or API uploads with SHA-256 hashed first-party customer data tied to transaction IDs.',
    },
    {
      label: 'Google Tag Platform — Set Up Consent Mode on Websites.',
      url: 'https://developers.google.com/tag-platform/security/guides/consent',
      claim: 'Consent Mode v2 communicates ad_storage, analytics_storage, ad_user_data, and ad_personalization states before tag execution.',
    },
  ],
  evidence: [
    {
      type: 'diagram',
      ref: 'public/diagrams/google-ads-meta-capi-server-side-attribution-flow.svg',
      note: 'End-to-end server-side attribution flow from click ID capture and PostgreSQL validation to Meta CAPI event_id deduplication and Google Enhanced Conversions.',
    },
    {
      type: 'screenshot',
      ref: 'public/case-studies/glitz/admin-analytics.webp',
      note: 'First-party PageView and UTM analytics dashboard shipped in Glitz & Glamour Studio (San Marcos, CA Suite 101) as of Dec 1, 2026.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'First-party PageView UTM schema (prisma/schema.prisma#L321-L345) plus Dec 1, 2026 code audit findings C06 (passive timer caveat) and C08 (explicit booking conversion trigger requirement).',
    },
  ],
  takeaways: [
    'Emit conversion events only after your server validates and saves a real lead in PostgreSQL—never on raw DOM button clicks.',
    'Generate one UUID `event_id` per saved lead and pass it to both Meta Pixel (`eventID`) and Meta CAPI (`event_id`) to prevent double-counting.',
    'Server tracking is not a consent loophole: gate ad payloads on user consent state while keeping first-party UTM logs lean.',
  ],
  diagram: {
    title: 'Deduplicated Browser + Server Loop',
    status: 'Attribution guide',
    steps: [
      { code: '01', title: 'Persist Click IDs', detail: 'Save gclid, gbraid, fbclid, UTMs, and consent state.' },
      { code: '02', title: 'Validate in SQL', detail: 'Commit real lead row and mint one shared UUID event_id.' },
      { code: '03', title: 'Dual Dispatch', detail: 'Send matched event_id to Pixel + CAPI and SHA-256 to Google.' },
      { code: '04', title: 'Sync CRM Stages', detail: 'Upload qualified inspections and won jobs back via click ID.' },
    ],
  },
  body: [
    {
      type: 'p',
      text: '**Server-side attribution** links Google Ads Enhanced Conversions and the Meta Conversions API straight to your backend database. Ad platforms then train on verified leads instead of raw button clicks. Mint one shared `event_id` on database save, hash contact fields with SHA-256, and enforce user consent on every request.',
    },
    {
      type: 'p',
      text: 'Most broken ad accounts suffer from an engineering gap, not a bidding mystery. An ad manager runs campaigns in Google Ads and Meta Business Manager while a separate web vendor ships slow client-side pages or counts unvalidated "Submit" clicks as leads. When platform reports show 40 leads and your sales desk sees 14 real inquiries, automated bidding flies blind.',
    },
    {
      type: 'p',
      text: 'Through our [paid advertising](/services/paid-advertising) and [web application development](/services/web-application-development) work, we wire landing speed, form validation, and conversion APIs inside one codebase. Here is how to build clean, consent-aware attribution across Google and Meta.',
    },
    {
      type: 'h2',
      id: 'why-browser-only-pixels-drop-leads',
      text: 'Why browser-only ad pixels lose leads and skew bidding',
    },
    {
      type: 'p',
      text: 'Depending on device mix, consent opt-in rates, and ad-blocker share, browser-only scripts (`gtag.js` and `fbevents.js`) routinely drop **25% to 45%** of real mobile leads before ad platforms see them. Client tags break in four predictable ways:',
    },
    {
      type: 'ul',
      items: [
        '**Short browser cookie windows:** Safari Intelligent Tracking Prevention (ITP) and mobile in-app browsers shorten client-set cookie lifetimes, dropping attribution when high-ticket buyers return days later to book.',
        '**Script blockers and cellular lag:** Privacy browsers, extensions, and slow third-party script queues block or delay client tags on mobile data.',
        '**Premature page redirects:** Navigating away to a thank-you URL right on form submit cancels pending browser `fetch` calls before Meta or Google records the hit.',
        '**False-positive button goals:** Firing `Lead` tags when someone clicks a button—even if validation fails or a spam bot filled the form—trains Smart Bidding to buy cheap junk clicks.',
      ],
    },
    {
      type: 'image',
      src: '/diagrams/google-ads-meta-capi-server-side-attribution-flow.svg',
      alt: 'Event flow diagram for server-side attribution across Google Ads Enhanced Conversions and Meta CAPI',
      caption:
        'Validated server-side attribution sequence: capture click IDs on entry, save the lead in PostgreSQL, mint one UUID event_id, and dispatch deduplicated browser and server signals.',
      width: 1200,
      height: 675,
    },
    {
      type: 'h2',
      id: 'meta-capi-event-id-deduplication',
      text: 'How server-side attribution deduplicates Meta Pixel and CAPI events',
    },
    {
      type: 'p',
      text: 'Dropping the browser Meta Pixel loses helpful session signals. Running both Pixel and CAPI without a shared key counts every lead twice. Per [Meta’s deduplication docs](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/), send both events with matching `event_name` and `event_id` values.',
    },
    {
      type: 'p',
      text: 'Mint that UUID on your server *only after* the lead validates and saves in PostgreSQL. Return `eventId` in the JSON reply so the browser calls `fbq("track", "Lead", {}, { eventID: eventId })`. At the same time, your server posts the matching payload to Meta’s Graph API.',
    },
    {
      type: 'p',
      text: 'Follow [Meta customer parameter rules](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/) when building `user_data`: trim and lowercase emails before SHA-256 hashing, and strip non-digits from phones before hashing. **Never** hash `_fbp`, `_fbc`, `client_ip_address`, or `client_user_agent`. When `?fbclid=...` arrives without an `_fbc` cookie, format it on the server as `fb.1.${timestampMs}.${fbclid}`.',
    },
    {
      type: 'code',
      lang: 'ts',
      caption: 'Next.js route handler validating a lead, minting one shared event_id, and dispatching Meta CAPI.',
      code: `import crypto from 'node:crypto';

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export async function recordValidatedLead(reqBody: {
  email: string;
  phoneE164: string;
  landingUrl: string;
  fbp?: string;
  fbc?: string;
  fbclid?: string;
  gclid?: string;
  adConsentGranted: boolean;
}, ip: string, ua: string) {
  const eventId = crypto.randomUUID();

  // 1. Persist verified lead + click IDs in PostgreSQL first
  const lead = await db.lead.create({
    data: {
      email: reqBody.email.trim().toLowerCase(),
      phone: reqBody.phoneE164,
      gclid: reqBody.gclid ?? null,
      fbclid: reqBody.fbclid ?? null,
      attributionEventId: eventId,
    },
  });

  // 2. Respect consent before sending ad-network user data
  if (!reqBody.adConsentGranted) {
    return { leadId: lead.id, eventId, capiSent: false };
  }

  const fbcValue =
    reqBody.fbc || (reqBody.fbclid ? \`fb.1.\${Date.now()}.\${reqBody.fbclid}\` : undefined);

  await fetch(\`https://graph.facebook.com/v21.0/\${process.env.META_PIXEL_ID}/events\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      data: [
        {
          event_name: 'Lead',
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: 'website',
          event_source_url: reqBody.landingUrl,
          user_data: {
            em: [sha256(reqBody.email.trim().toLowerCase())],
            ph: [sha256(reqBody.phoneE164.replace(/\\D/g, ''))],
            fbp: reqBody.fbp,
            fbc: fbcValue,
            client_ip_address: ip,
            client_user_agent: ua,
          },
        },
      ],
      access_token: process.env.META_CAPI_TOKEN,
    }),
  });

  return { leadId: lead.id, eventId, capiSent: true };
}`,
    },
    {
      type: 'h2',
      id: 'meta-emq-score-recovery-table',
      text: 'How do you lift Meta Event Match Quality from 4/10 to 8–9/10?',
    },
    {
      type: 'p',
      text: 'Event Match Quality (EMQ) scores how accurately Meta ties a server conversion back to a logged-in account. Sending only email typically stalls around 4/10 to 5/10. Pairing SHA-256 hashed email and E.164 phone with unhashed `_fbp`, `_fbc`, IP, and user agent lifts typical lead events into the 8/10 to 9/10 band.',
    },
    {
      type: 'table',
      caption: 'Illustrative Meta CAPI Event Match Quality (EMQ) progression by signal layer.',
      columns: ['Signal combination sent in user_data', 'Hashing rule', 'Typical EMQ band', 'Why it matters'],
      rows: [
        ['Email (`em`) only', 'SHA-256 lowercase trimmed', '4.0–5.2 / 10', 'Misses buyers who booked using a work address instead of their social login email.'],
        ['Email (`em`) + Phone (`ph`)', 'SHA-256 E.164 digits only', '6.0–7.1 / 10', 'Bridges work vs personal accounts across mobile leads.'],
        ['`em` + `ph` + `client_ip_address` + `client_user_agent`', 'Hash `em`/`ph`; send IP & UA raw', '7.2–8.1 / 10', 'Adds session-level match confidence without touching cookies.'],
        ['Full set + `_fbp` + `_fbc` + `external_id`', 'Never hash `_fbp` or `_fbc`', '8.2–9.3 / 10', 'Links click-level browser identity directly to the saved PostgreSQL lead.'],
      ],
    },
    {
      type: 'h2',
      id: 'google-enhanced-conversions-and-gclid',
      text: 'Google Ads Enhanced Conversions, GCLID, gbraid, and SHA-256 rules',
    },
    {
      type: 'p',
      text: 'Google Ads uses its own click ID chain. On page entry, store `gclid` along with `gbraid` and `wbraid` (used on iOS traffic when `gclid` is blocked). Pass those IDs inside hidden form fields.',
    },
    {
      type: 'p',
      text: 'Pair click IDs with [Google Ads Enhanced Conversions for Web](https://developers.google.com/google-ads/api/docs/conversions/enhance-conversions). Send SHA-256 hashed, normalized data—trimmed lowercase email and E.164 phone with `+`—next to a unique `transaction_id`. Google then deduplicates browser tag hits against server uploads. Enhanced Conversions improves match rates within consent rules, though it never recovers every single click.',
    },
    {
      type: 'h2',
      id: 'consent-mode-v2-and-first-party-analytics',
      text: 'Consent Mode v2, privacy gates, and first-party UTM analytics',
    },
    {
      type: 'p',
      text: 'Moving tags to your backend does **not** bypass privacy laws or consent prompts. Set up [Google Consent Mode v2](https://developers.google.com/tag-platform/security/guides/consent) so `ad_storage`, `analytics_storage`, `ad_user_data`, and `ad_personalization` states gate both client scripts and server calls.',
    },
    {
      type: 'p',
      text: 'Next to gated ad events, store lean first-party `PageView` and UTM rows in your own database. Always verify event triggers in source code:',
    },
    {
      type: 'image',
      src: '/case-studies/glitz/admin-analytics.webp',
      alt: 'First-party PageView and UTM analytics view inside Glitz & Glamour Studio admin console',
      caption:
        'First-party PageView and UTM telemetry in Glitz & Glamour Studio (San Marcos, CA Suite 101): tracks landing paths and campaign tags in PostgreSQL without third-party script bloat.',
      width: 1440,
      height: 900,
    },
    {
      type: 'callout',
      tone: 'warn',
      title: 'Real code-audit lesson: passive dwell timers vs explicit conversion hooks.',
      text: 'In our December 1, 2026 code audit of Glitz & Glamour Studio (`glitzandglamours.com`), we verified its PostgreSQL `PageView` table cleanly logs `utmSource`, `utmMedium`, `utmCampaign`, and device without cross-site ad cookies. Yet checks `C06` and `C08` caught two common traps. Passive `PageTracker` waited 12 seconds (and GA4 waited 25 seconds), missing quick mobile bounces, while no explicit GA4 `gtag` booking event fired in code. Always wire explicit server-confirmed booking events before scaling paid ads.',
    },
    {
      type: 'p',
      text: 'See how we inspect rendering, Core Web Vitals, and tag weight together in our [Next.js SEO & technical audit service](/services/nextjs-seo-audit) and our [Glitz & Glamour Studio case study](/case-studies/glitz-and-glamour-studio) (plus more work on our [case studies hub](/case-studies)).',
    },
    {
      type: 'h2',
      id: 'direct-nextjs-route-vs-sgtm',
      text: 'Direct Next.js API route vs Server-Side GTM container',
    },
    {
      type: 'p',
      text: 'You can dispatch server conversions either straight from your own API (`POST /api/leads`) or through a Server-Side Google Tag Manager (`sGTM`) container on `metrics.yourdomain.com`:',
    },
    {
      type: 'table',
      caption: 'Choosing between direct backend API dispatch and a Server-Side GTM container.',
      columns: ['Criteria', 'Direct Next.js / FastAPI route', 'Server-Side GTM container (`sGTM`)'],
      rows: [
        [
          'Best fit.',
          'Custom web apps saving leads in PostgreSQL.',
          'Teams running 4+ ad tags across CMS sites.',
        ],
        [
          'Data accuracy.',
          'Fires inside the exact database save step.',
          'Strong via server webhook; weaker from browser.',
        ],
        [
          'Monthly server cost.',
          '$0 extra container rent; uses your app host.',
          'Monthly cloud container hosting bill.',
        ],
        [
          'Upkeep.',
          'Tested in Git; alert on non-200 API replies.',
          'Template updates in GTM; watch container health.',
        ],
      ],
    },
    {
      type: 'h2',
      id: 'crm-closed-loop-and-landing-speed',
      text: 'Closing the attribution loop inside your CRM and landing pages',
    },
    {
      type: 'p',
      text: 'Save `gclid`, `gbraid`, `fbclid`, `utm_campaign`, and `landingUrl` on the CRM lead row. When staff mark a lead `inspection_scheduled` or `closed_won` later (see our [AI workflow automation services](/services/ai-automation)), upload that stage back to Google and Meta. Pair clean signals with fast SSR pages and [technical SEO](/services/search-engine-optimization), and review channel budgets in our [Google Ads vs Meta Ads guide](/blog/google-ads-vs-meta-ads-for-service-businesses).',
    },
    {
      type: 'h2',
      id: 'twelve-point-tracking-qa-checklist',
      text: '12-point pre-launch QA checklist for Google Ads and Meta CAPI',
    },
    {
      type: 'ol',
      items: [
        'Render paid landing routes server-side on mobile with minimal blocking JS.',
        'Store `gclid`, `gbraid`, `wbraid`, `fbclid`, and all five `utm_*` tags on entry.',
        'Format `fbclid` into `fb.1.<timestampMs>.<fbclid>` when `_fbc` cookie is missing.',
        'Gate browser tags and server calls on Google Consent Mode v2 state.',
        'Filter bots (Turnstile + server schema check) before any lead event fires.',
        'Mint one UUID `event_id` per saved SQL lead—never on raw button clicks.',
        'Send the exact same `event_id` to browser `fbq` (`eventID`) and Meta CAPI.',
        'Verify Meta **Test Events** receives both hits and marks one **Deduplicated**.',
        'Check Meta Events Manager **Event Match Quality** reaches >= 8/10 after 48 hours of traffic.',
        'SHA-256 hash trimmed lowercase email and E.164 phone; keep `_fbp` and `_fbc` raw.',
        'Send matching `transaction_id` + hashed contact fields to Google Enhanced Conversions.',
        'Open Google Ads **Enhanced Conversions Diagnostics** and confirm zero unhashed PII or formatting alerts.',
        'Wire explicit backend booking events instead of relying on passive dwell timers.',
        'Alert on non-`200` CAPI or Google API responses weekly to catch expired tokens.',
      ],
    },
    {
      type: 'p',
      text: 'Need clean landing pages and server-side conversion pipelines wired before raising ad spend? Check our [pricing model](/pricing)—written fixed project quotes for Next.js landing and CAPI engineering, flat monthly contracts for ongoing Google and Meta campaign management, zero hourly billing, and 100% client-owned ad accounts.',
    },
    {
      type: 'h2',
      id: 'sources',
      text: 'Sources',
    },
    {
      type: 'ul',
      items: [
        '[Meta Marketing API — Handling Duplicate Pixel and Conversions API Events](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/) — `event_name` and `event_id` deduplication contract.',
        '[Meta Marketing API — Customer Information Parameters](https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/customer-information-parameters/) — SHA-256 hashing and unhashed `_fbp` / `_fbc` rules.',
        '[Google Ads API — Enhanced Conversions for Web](https://developers.google.com/google-ads/api/docs/conversions/enhance-conversions) — Hashed first-party customer matching and transaction IDs.',
        '[Google Tag Platform — Set Up Consent Mode on Websites](https://developers.google.com/tag-platform/security/guides/consent) — Consent Mode v2 signal parameters.',
      ],
    },
    {
      type: 'cta',
      title: 'Fix broken ad attribution before scaling monthly spend',
      text: 'Book a technical tracking walkthrough. We will inspect your landing speed, GTM/GA4 setup, Enhanced Conversions, and Meta CAPI deduplication end to end.',
      ctaLabel: 'Audit my ads & tracking setup',
      href: '/contact?service=paid-advertising',
    },
  ],
  faqs: [
    {
      question: 'Do we still need the browser Meta Pixel after enabling Meta Conversions API?',
      answer:
        'Yes. Meta recommends running both the browser Pixel and server Conversions API together with a matching `event_name` and `event_id`. Browser hits supply real-time session context when allowed, while server CAPI recovers validated leads dropped by browser blockers or redirect timing.',
    },
    {
      question: 'Why does Meta Ads Manager show twice as many leads as our CRM?',
      answer:
        'Double-counting usually happens when browser Pixel and server CAPI send different `event_id` values (or omit `event_id`), or when tags fire on unvalidated "Submit" clicks instead of verified PostgreSQL saves.',
    },
    {
      question: 'Does server-side attribution let us bypass cookie consent banners?',
      answer:
        'No. Server-to-server dispatch changes how approved data travels, not your legal consent obligations. Always check user consent state (including Google Consent Mode v2 signals) before forwarding hashed personal data to Google or Meta.',
    },
    {
      question: 'Should we use a Server-Side GTM container or a direct Next.js API route?',
      answer:
        'If your Next.js or FastAPI backend already validates forms and writes to PostgreSQL, dispatching CAPI and Enhanced Conversions from your server worker avoids extra monthly sGTM hosting fees and guarantees database-verified events. Use sGTM when marketing teams manage many ad tags across third-party CMS sites.',
    },
    {
      question: 'Which customer fields should and should not be SHA-256 hashed in Meta CAPI?',
      answer:
        'Normalize and SHA-256 hash personal contact fields such as email (`em`), phone (`ph`), and name/city fields. Never hash `fbp`, `fbc`, `client_ip_address`, `client_user_agent`, or `event_id`.',
    },
  ],
  published: true,
};
