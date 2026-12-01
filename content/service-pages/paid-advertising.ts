import type { ServiceItem } from '../types';

export const paidAdvertisingService: ServiceItem = {
  slug: 'paid-advertising',
  title: 'Paid Advertising — Google Ads & Meta Ads',
  h1: 'Paid advertising services for Google Ads & Meta Ads',
  seoTitle: 'Paid Advertising Services — Google, Meta & Server CAPI',
  ogTitle: 'Paid Advertising Services: Google Ads, Meta Ads & Server CAPI',
  metaDescription:
    'Paid advertising services for Google and Meta Ads with fast Next.js landers, server-side CAPI deduplication, and 100% owned ad accounts. Plan campaigns.',
  author: 'bilal-ahmed',
  reviewedBy: 'christian-lavalle',
  reviewerId: 'christian-lavalle',
  primaryKeyword: 'paid advertising services',
  secondaryKeywords: [
    'Google Ads management',
    'Meta Ads management',
    'Meta Conversions API tracking',
    'Google Ads Enhanced Conversions',
    'landing page conversion tracking',
  ],
  searchIntent: 'commercial',
  updatedAt: '2026-12-01',
  lastReviewedAt: '2026-12-01',
  review: 'pending-sme',
  sources: [
    {
      label: 'Meta Marketing API: Deduplicate Pixel and Conversions API Events',
      url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/',
      claim: 'Matching event_name and event_id keys prevent double-counting across browser and server events.',
    },
    {
      label: 'Google Ads Help: About Enhanced Conversions',
      url: 'https://support.google.com/google-ads/answer/9888656',
      claim: 'Hashed first-party customer fields and GCLID capture improve lead measurement accuracy.',
    },
    {
      label: 'Google Tag Manager: Introduction to Server-Side Tagging',
      url: 'https://developers.google.com/tag-platform/tag-manager/server-side/intro',
      claim: 'Moving measurement tags off the browser cuts client script weight and strengthens data control.',
    },
  ],
  evidence: [
    {
      type: 'screenshot',
      ref: 'public/services/paid-advertising.webp',
      note: 'Commercial campaign creative and conversion lab scene rendered on /services/paid-advertising.',
    },
    {
      type: 'code',
      ref: '.local-seo/evidence/glitz.md',
      note: 'First-party PageView UTM capture, heardFrom booking attribution, and code-audit findings C06/C08 showing why server submit events beat passive browser timers.',
    },
    {
      type: 'data',
      ref: '.local-seo/evidence/riseup.md',
      note: 'Rise Up CRM MarketingPage call/source tracking, Cloudflare Turnstile spam shield, and 5-macro / 15-Kanban stage lead qualification.',
    },
  ],
  pricingModel: 'monthly',
  shortLine:
    'Buyer-intent Google Search ads and Meta creative tests wired to fast landing pages and verified server tracking.',
  tags: ['Google Ads', 'Meta Ads', 'Attribution'],
  preview: 'campaign-lab',
  previewCaption:
    'Illustrative Google Search and Meta CAPI conversion funnel; actual lead costs depend on market bids and offer fit.',
  workbenchH2:
    'Paid advertising services wired to fast pages and server tracking',
  painPointsHeading:
    'Why paid advertising budgets burn cash without clean tracking',
  whatWeBuildHeading:
    'Paid advertising services, landing pages & tracking we manage',
  useCasesHeading:
    'Where Google Ads, Meta Ads & server tracking work together',
  heroScene: {
    src: '/services/paid-advertising.webp',
    alt: 'Paid advertising services studio production shoot for Google Ads and Meta Ads creative campaigns',
    contextLabel: 'Google Search & Meta creative lab',
    caption: 'Search intent capture and social creative testing paired with deduplicated server-side attribution.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Attribution Lab',
  proboTip:
    'Ad spend scales safely only when GTM, GA4, Google Ads, and Meta CAPI count real accepted leads—never raw button clicks.',
  contactScene: 'ads',
  intro:
    'Our paid advertising services manage Google Search Ads and Meta Ads alongside fast mobile landing pages and verified server-side tracking. You keep 100% ownership of your ad accounts, pay media spend straight to Google and Meta, and run on a clear monthly plan with zero hourly billing.',
  painPoints: [
    {
      title: 'Broken tags count button clicks as real leads',
      detail:
        'Firing conversions on page loads or form starts trains Google and Meta bidding models to buy cheap, low-intent clicks instead of real buyers.',
    },
    {
      title: 'Slow homepages waste expensive paid clicks',
      detail:
        'Sending high-cost search traffic to a cluttered homepage kills mobile conversion rates before your first 30-day test even finishes.',
    },
    {
      title: 'Browser cookie limits blind client-only pixels',
      detail:
        'Mobile privacy rules and ad blockers drop browser Meta Pixel scripts. Without server-side events, retargeting pools shrink and lead counts drift.',
    },
    {
      title: 'Agency-owned accounts hold your data hostage',
      detail:
        'When an agency runs ads inside its own Business Manager, your team loses historic pixel signals, negative keyword lists, and creative winners if you leave.',
    },
  ],
  whatWeBuild: [
    'Google Search campaigns built on high-intent buyer terms, tight match rules, and weekly negative keyword cuts.',
    'Meta Ads (Facebook and Instagram) creative matrices testing clear hooks, offers, and warm retargeting pools.',
    'Fast mobile landing pages engineered for sharp ad-to-headline match, spam filtering, and thumb-friendly forms.',
    'Verified GA4, [server-side Google Tag Manager](https://developers.google.com/tag-platform/tag-manager/server-side/intro), Google Ads Enhanced Conversions, and Meta Conversions API.',
  ],
  deliverables: [
    'Campaign structure, keyword and negative lists, and audience rules built inside your own Google and Meta accounts.',
    'Search ad copy, social creative briefs, and dedicated landing-page layout upgrades.',
    'Live Tag Assistant and Meta Test Events logs proving clean `event_id` deduplication.',
    'Monthly spend, search-term, and qualified-lead reports tied to real CRM stages instead of vanity impressions.',
  ],
  useCases: [
    {
      title: 'High-intent Google Search lead capture',
      body:
        'Reach buyers searching for quotes, urgent fixes, or software vendors right now. Strict negative keyword lists block job seekers, students, and DIY queries from eating budget.',
      example:
        'Compare channel trade-offs in our [Google Ads vs Meta Ads service business guide](/blog/google-ads-vs-meta-ads-for-service-businesses).',
    },
    {
      title: 'Meta Ads demand generation & retargeting',
      body:
        'Test clear visual hooks in Facebook and Instagram feeds while retargeting warm readers who visited your [technical SEO pages](/services/search-engine-optimization) without booking.',
    },
    {
      title: 'Fast custom landing pages & CRM lead routing',
      body:
        'Pair each ad group with a dedicated [web landing page](/services/web-application-development) and route form fills straight into [CRM lead qualification workflows](/solutions/crm-lead-qualification-automation).',
      example:
        'On Rise Up Roofing, Cloudflare Turnstile spam shields and a 5-macro, 15-Kanban stage CRM separate junk submissions from real inspection leads.',
    },
    {
      title: 'Server-side tracking QA that closes signal gaps',
      body:
        'During our Dec 2026 code audit on Glitz & Glamour Studio, we saw how passive browser dwell timers and missing explicit `gtag` submit hooks undercount fast mobile bookings. Firing events on backend form acceptance fixes that gap.',
      example:
        'Read the full event flow in our [Google Ads & Meta CAPI attribution guide](/blog/google-ads-meta-capi-server-side-attribution).',
    },
  ],
  comparison: {
    title: 'Google Search Ads vs Meta Ads: which channel fits your offer first?',
    intro:
      'Start with Google Search Ads when buyers already type urgent repair, local service, or software quote queries. Start with Meta Ads when your offer is visual, launches a new service, or retargets warm site visitors. Most growing service brands prove lead quality on one channel first before running both together.',
    columns: ['Decision factor', 'Google Search Ads', 'Meta Ads (Facebook & Instagram)'],
    rows: [
      [
        'Buyer state.',
        'Typing an active problem, service, or quote query right now.',
        'Scrolling a social feed; needs a sharp visual hook and clear offer.',
      ],
      [
        'Best first fit.',
        'Local trades, urgent services, B2B software, and high-intent quotes.',
        'Visual consumer services, new offers, and warm site retargeting.',
      ],
      [
        'Main creative work.',
        'Tight ad groups, extensions, negative lists, and matched landing copy.',
        'Fresh static image, carousel, and short video variants every month.',
      ],
      [
        'Tracking must-have.',
        '`gclid` storage into CRM plus [Google Enhanced Conversions](https://support.google.com/google-ads/answer/9888656).',
        'Browser Pixel + server CAPI paired via [Meta event_id deduplication](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events/).',
      ],
      [
        'Smart launch order.',
        'Start here when clear commercial search volume already exists.',
        'Start here for visual demand or add second to convert search visitors.',
      ],
    ],
  },
  bodySections: [
    {
      id: 'verified-server-side-attribution',
      h2: 'Server-side Meta CAPI & Enhanced Conversions we verify pre-launch',
      paragraphs: [
        'Every campaign we run follows one clean signal path: **Ad Click (`gclid` / `fbclid` + UTMs)** -> **Fast Mobile Landing Page** -> **Validated Server Lead Record** -> **Deduplicated Browser + Server Event** -> **CRM Qualification Stage**.',
        'Until client ad-account exports carry written release sign-off, we publish zero invented ROAS claims or fake CPA numbers. Instead, we treat verifiable event plumbing as step one before turning a single campaign live.',
      ],
      h3s: [
        {
          title: 'Shared `event_id` deduplication',
          text: 'Browser tags and server CAPI send the exact same `event_name` and `event_id` so Meta keeps recovered leads and drops duplicates.',
        },
        {
          title: 'Backend-accepted lead triggers',
          text: 'Conversions fire only after server validation and spam checks pass—never on broken forms, bot hits, or accidental taps.',
        },
        {
          title: 'Click ID & UTM persistence',
          text: 'We store `utm_source`, `utm_campaign`, `gclid`, and `fbclid` on the lead row so your sales desk sees which ad drove each deal.',
        },
        {
          title: 'Live inspector sign-off',
          text: 'Every funnel passes Google Tag Assistant and Meta Test Events diagnostics on staging before media dollars start.',
        },
      ],
    },
    {
      id: 'budgets-ownership-and-audit',
      h2: 'Client-owned ad accounts, direct media billing & monthly pricing',
      paragraphs: [
        'Our management fee is a flat monthly plan sized to your channels, ad groups, and creative test pace—never a percentage skim of your spend and never hourly billing. Your company links its own payment card inside Google Ads and Meta Business Manager, paying media costs straight to the platforms.',
        'You own 100% of your ad accounts, pixel history, custom audiences, and landing pages from day one. Need landing screens designed or coded first? Pair ads with [product design](/services/product-design), [startup MVP launches](/services/mvp-development), or [case study proof](/case-studies).',
      ],
    },
    {
      id: 'campaign-fit-and-consent-boundaries',
      h2: 'Campaign fit, consent boundaries, and tracking acceptance checks',
      paragraphs: [
        'Server-side tagging improves signal reliability, but it never bypasses user privacy or consent rules. Browser and server events must respect your site consent state and platform terms at all times.',
        'Before launch, we trace one real test submission from click parameters into your first-party database and ad-platform diagnostics, verify duplicate-submit handling, and check form error states on a slow mobile connection. Compare plans on our [pricing page](/pricing) or request an account review via [contact](/contact?service=paid-advertising).',
      ],
    },
  ],
  stack: [
    {
      name: 'Google Ads & Search Console sync',
      why: 'Aligns paid keyword bids with organic query data so you do not double-pay where you already rank #1.',
    },
    {
      name: 'Meta Business Manager & CAPI',
      why: 'Sends server-verified lead events with `event_id` matching to recover mobile conversions.',
    },
    {
      name: 'GTM (web + server) & GA4',
      why: 'Keeps browser scripts light while verifying Enhanced Conversions and funnel drop-offs.',
    },
    {
      name: 'Next.js landing pages & Turnstile',
      why: 'Delivers sub-second mobile paint times, tight headline match, and bot-free lead forms.',
    },
  ],
  timeline: [
    {
      label: 'Days 1–30',
      title: 'Tracking QA, pages & baseline launch',
      body: 'Audit past spend, wire GTM/GA4/CAPI deduplication, align landing pages, and launch core tests.',
    },
    {
      label: 'Days 31–60',
      title: 'Negative pruning & hook rotation',
      body: 'Cut wasted search queries weekly, test new Meta visual angles, and check CRM lead quality.',
    },
    {
      label: 'Days 61–90',
      title: 'Landing split-tests & CPA control',
      body: 'Tighten form steps, shift budget into winning ad sets, and cut non-converting placements.',
    },
    {
      label: 'Ongoing Monthly',
      title: 'Steady scaling & signal health',
      body: 'Expand proven campaigns, refresh fatigued ads, and audit event match quality every month.',
    },
  ],
  costDrivers: {
    title: 'What shapes a Google & Meta Ads monthly plan',
    status: 'Monthly management plan',
    steps: [
      {
        code: '01',
        title: 'Channel mix',
        detail: 'Google Search only, Meta Ads only, or coordinated search + retargeting.',
      },
      {
        code: '02',
        title: 'Tracking setup',
        detail: 'Clean existing GTM/GA4 vs fresh server CAPI and CRM click-ID wiring.',
      },
      {
        code: '03',
        title: 'Landing pages',
        detail: 'Tuning current routes vs building dedicated Next.js landing funnels.',
      },
      {
        code: '04',
        title: 'Test cadence',
        detail: 'Number of geographic markets, offers, and monthly creative variants.',
      },
    ],
  },
  processSummary: [
    'Audit past ad accounts, tags, and landing pages to clear tracking blind spots.',
    'Build tight Google Search ad groups and Meta creative test sets in your accounts.',
    'Verify browser and server `event_id` deduplication before turning spend live.',
    'Prune wasted search terms weekly, rotate creative, and report on accepted CRM leads.',
  ],
  relatedServiceSlugs: [
    'search-engine-optimization',
    'web-application-development',
    'product-design',
    'mvp-development',
  ],
  relatedPostSlugs: [
    'google-ads-meta-capi-server-side-attribution',
    'google-ads-vs-meta-ads-for-service-businesses',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much do your paid advertising services cost?',
      answer:
        'Campaign management runs on a fixed monthly plan sized to your channels and test volume—never hourly billing or a percentage of ad spend. Any custom landing pages or CRM integrations use a written fixed project quote up front. See our [monthly plans and fixed quotes](/pricing).',
    },
    {
      question: 'Do we pay Google and Meta media spend directly?',
      answer:
        'Yes. You attach your company card inside your own Google Ads and Meta Business Manager accounts. Every dollar of media spend goes straight to the ad platforms with full invoice access.',
    },
    {
      question: 'Who owns the ad accounts, pixels, and audiences?',
      answer:
        'Your business owns 100% of the Google Ads account, Meta Business Manager, Pixels, GA4 property, custom audiences, and landing pages. We work through partner access only.',
    },
    {
      question: 'Why pair Meta Conversions API (CAPI) with the browser Pixel?',
      answer:
        'Ad blockers and iOS browser limits often block client-side scripts. Sending matching server CAPI events with a shared `event_id` recovers missed leads while preventing double-counting.',
    },
    {
      question: 'Should we start with Google Search Ads or Meta Ads?',
      answer:
        'Start with Google Search Ads when buyers already type queries for your service. Start with or add Meta Ads when visual proof creates demand or when you want to retarget recent website visitors.',
    },
    {
      question: 'Do you build the landing pages our ads point to?',
      answer:
        'Yes. Slow homepages kill conversion rates, so our engineers and designers build fast, focused Next.js landing pages with clear headlines, spam shields, and tracked forms.',
    },
    {
      question: 'How do you stop spam leads from ruining Smart Bidding?',
      answer:
        'We add Cloudflare Turnstile or server checks on forms and fire conversion events only after backend validation succeeds. We can also route leads into a [custom CRM qualification queue](/solutions/crm-lead-qualification-automation).',
    },
    {
      question: 'Do you require a 12-month lock-in or invent ROAS guarantees?',
      answer:
        'No. Nobody can honestly guarantee auction CPCs or ROAS multipliers before testing your market. We agree clear monthly terms in writing and report real spend, search queries, and accepted leads.',
    },
  ],
  published: true,
};
