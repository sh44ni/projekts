import type { ServiceItem } from '../types';

export const paidAdvertisingService: ServiceItem = {
  slug: 'paid-advertising',
  title: 'Paid Advertising — Google Ads & Meta Ads',
  h1: 'Google Ads & Meta Ads management',
  seoTitle: 'Google Ads & Meta Ads Management | Projekts Vision',
  metaDescription:
    'Google Ads & Meta Ads management paired with fast landing pages and verified server-side Meta Conversions API, GA4, and GTM attribution on monthly plans.',
  pricingModel: 'monthly',
  shortLine:
    'High-intent Google Search and Meta creative campaigns paired with dedicated landing pages and verified attribution.',
  tags: ['Google Ads', 'Meta Ads', 'Attribution'],
  preview: 'campaign-lab',
  previewCaption:
    'Google Search intent capture and Meta creative testing wired directly to server-verified lead conversions.',
  workbenchH2: 'Ad spend only compounds when landing speed and server tracking work together',
  painPointsHeading: 'Why paid ad budgets burn cash before proving pipeline return',
  whatWeBuildHeading: 'Paid acquisition, tracking & landing work we manage',
  useCasesHeading: 'Where Google Ads, Meta Ads & clean tracking align',
  heroScene: {
    src: '/services/paid-advertising.webp',
    alt: 'Commercial campaign production shoot in a dark cyclorama studio with cinema camera and softbox lighting',
    contextLabel: 'Google Search intent & Meta creative lab',
    caption: 'High-intent search capture and thumb-stopping social creative wired to server-side CAPI attribution.',
    width: 1280,
    height: 720,
  },
  proboRole: 'Attribution Lab',
  proboTip: 'Ad spend only scales cleanly when GTM, GA4, Google Ads, and Meta CAPI verify real qualified leads.',
  contactScene: 'ads',
  // CONFIRM: Confirm verified paid ad account proof before linking any case study metrics.
  reviewerId: 'bilal-ahmed',
  updatedAt: '2026-11-27',
  intro:
    'Paid clicks waste budget fast when traffic lands on slow generic homepages or when browser cookie loss hides which ads produced paying customers. Our Google Ads & Meta Ads management pairs high-intent search capture and social creative testing with fast custom landing pages and server-side conversion tracking—run on a straightforward monthly contract tailored to your channels and volume, with full account ownership and zero hourly billing.',
  painPoints: [
    {
      title: 'Broken pixels report button clicks instead of qualified leads',
      detail:
        'Counting thank-you page views or raw form starts trains Google and Meta bidding algorithms to buy cheap low-intent traffic.',
    },
    {
      title: 'Slow generic pages kill post-click conversion rates',
      detail:
        'Paying for high-intent clicks only to drop visitors onto slow multi-purpose homepages forces high cost-per-lead before campaigns ever stabilize.',
    },
    {
      title: 'iOS privacy and ad blockers blind browser-only pixels',
      detail:
        'Relying purely on client-side Meta Pixel scripts undercounts real conversions and breaks retargeting audiences without server-side Conversions API events.',
    },
    {
      title: 'Opaque agency markups lock up your ad account history',
      detail:
        'Running ads inside agency-owned accounts leaves your business starting from zero if you ever change partners.',
    },
  ],
  whatWeBuild: [
    'Google Search campaigns structured around buyer-intent keywords, tight match types, and ongoing negative keyword hygiene',
    'Meta Ads (Facebook & Instagram) prospecting and retargeting matrices testing clear creative hooks and offers',
    'Conversion-focused landing pages engineered for fast mobile load times and sharp ad-to-headline message match',
    'Verified GA4, Google Tag Manager, Google Ads Enhanced Conversions, and Meta Conversions API server-side attribution',
  ],
  // CONFIRM: Confirm standard deliverables for Google Ads & Meta Ads engagements.
  deliverables: [
    'Account architecture, keyword/negative matrices, and audience structure built inside your own Google & Meta accounts',
    'Responsive search copy, creative testing briefs, and dedicated landing-page alignment recommendations',
    'End-to-end conversion verification logs across browser events, deduplicated `event_id` pairs, and server CAPI tests',
    'Monthly transparent spend, lead-quality, and test-learning reports tied to real pipeline rather than vanity clicks',
  ],
  useCases: [
    {
      title: 'High-intent Google Search capture',
      body:
        'Meet buyers actively searching for specific services, software problems, or local solutions right now—filtering out research-only queries with disciplined negative keyword lists.',
    },
    {
      title: 'Meta Ads demand generation & retargeting',
      body:
        'Introduce clear service offers visually across Instagram and Facebook feeds while retargeting recent high-intent visitors from your [SEO landing pages](/services/search-engine-optimization).',
    },
    {
      title: 'Ad-matched conversion landing pages',
      body:
        'Pair ad groups with fast, uncluttered [web landing flows](/services/web-application-development) built for mobile thumbs, clear trust cues, and instant quote submission.',
    },
    {
      title: 'Verified tracking QA without cookie gaps',
      body:
        'Wire clean browser + server-side events using matching `event_id` deduplication so ad platforms optimize toward genuine form or booking submissions.',
      example:
        'Full technical breakdown in our [Google Ads & Meta CAPI attribution guide](/blog/google-ads-meta-capi-server-side-attribution).',
    },
  ],
  comparison: {
    title: 'Google Search Ads vs Meta Ads: which channel comes first?',
    intro:
      'Choosing the wrong first channel wastes early test budgets. Start where buyer behavior already matches your offer.',
    columns: ['Factor', 'Google Search Ads', 'Meta Ads (Facebook & Instagram)'],
    rows: [
      ['Buyer mindset', 'Actively searching for a fix, vendor, or quote today', 'Scrolling feed; needs pattern interrupt and clear value hook'],
      ['Best for', 'Emergency/local services, B2B software buyers, high-intent quotes', 'Visual offers, consumer services, remarketing, new category education'],
      ['Creative workload', 'Strong copy, extensions, and keyword-matched landing pages', 'Ongoing image/video creative rotation to avoid audience fatigue'],
      ['Attribution criticals', 'Enhanced Conversions & GCLID preservation into CRM', 'Browser Pixel + Server Meta Conversions API (`event_id` dedup)'],
      ['Recommended mix', 'Capture existing search demand first when query volume exists', 'Add or lead with Meta when creating visual demand or retargeting'],
    ],
  },
  bodySections: [
    {
      id: 'verified-server-side-attribution',
      h2: 'Tracking setups we verify before spending a dollar of budget',
      // CONFIRM: Add verified client paid-ad spend, CPL, and conversion-rate results once owner-approved.
      paragraphs: [
        'Signal flow matters as much as creative: **Ad Click (GCLID / fbclid)** -> **Fast Mobile Landing Page** -> **Browser Event + Server CAPI Endpoint (`event_id` deduplicated)** -> **Verified CRM Lead Status**. Until live client ad-account metrics are approved for public case studies, we publish no fabricated ROAS multipliers and treat clean tracking hygiene as the non-negotiable starting baseline.',
      ],
      h3s: [
        {
          title: 'Browser + Server deduplication',
          text: 'Every conversion dispatches a shared `event_id` across Google/Meta tags and your server endpoint so events are recovered without double-counting.',
        },
        {
          title: 'Qualified-event filtering',
          text: 'Firing conversions only after validated backend lead submission keeps bidding models focused on real prospects rather than accidental clicks.',
        },
        {
          title: 'Consent & clean UTM capture',
          text: 'Preserves `utm_source`, `utm_campaign`, `gclid`, and `fbclid` cleanly inside submission payloads so your sales desk sees campaign context per lead.',
        },
        {
          title: 'Pre-launch Tag Assistant & Meta Test Events QA',
          text: 'Every funnel clears live event-inspector diagnostics before paid campaigns move out of paused status.',
        },
      ],
    },
    {
      id: 'budgets-ownership-and-audit',
      h2: 'Account ownership, ad spend billing & monthly management pricing',
      // CONFIRM: Confirm direct platform media billing policy, any recommended minimum monthly ad spend, partner certifications, and whether a free initial account audit is offered.
      paragraphs: [
        'Campaign management runs on a straightforward **monthly contract** tailored to your channels and testing volume—never open-ended hourly billing. Your company pays Google Ads and Meta Ads media spend directly to the platforms inside your own ad accounts and Business Manager, keeping 100% ownership of historical audiences, pixel data, and ad creatives.',
        'Need stronger foundations before turning ads on? Pair acquisition smoothly with [startup MVP launches](/services/mvp-development), fast [custom web development](/services/web-application-development), and compounding [technical SEO](/services/search-engine-optimization). See full terms on our [pricing page](/pricing) or book a tracking review via [contact](/contact?service=paid-advertising).',
      ],
    },
  ],
  stack: [
    {
      name: 'Google Ads & Search Console intent mapping',
      why: 'Aligns paid keyword capture with organic query insights so neither channel wastes overlap.',
    },
    {
      name: 'Meta Business Manager & Conversions API',
      why: 'Recovers browser-blocked conversions securely from the server using deduplicated event matching.',
    },
    {
      name: 'Google Tag Manager (web & server containers) & GA4',
      why: 'Clean tag governance, form listener triggers, and Enhanced Conversions testing across devices.',
    },
    {
      name: 'Next.js custom landing pages',
      why: 'Delivers fast mobile first-paint speeds and tight ad-to-headline alignment directly inside your domain.',
    },
  ],
  timeline: [
    {
      label: 'Days 1–30',
      title: 'Tracking QA, accounts & launch baseline',
      body: 'Audit historical accounts, configure server-side CAPI/GTM verification, match landing flows, and launch initial intent/creative tests.',
    },
    {
      label: 'Days 31–60',
      title: 'Query pruning & creative testing',
      body: 'Cut wasted search terms, rotate creative hooks around real lead quality, and tighten audience exclusions.',
    },
    {
      label: 'Days 61–90',
      title: 'Landing iteration & CPA stabilization',
      body: 'Split-test landing friction, double down on converting keyword/creative pairs, and calibrate budgets cleanly.',
    },
    {
      label: 'Ongoing Monthly',
      title: 'Controlled scaling & attribution checks',
      body: 'Expand winning offers steadily, monitor tracking health against platform changes, and report against real booked leads.',
    },
  ],
  costDrivers: {
    title: 'Server-side conversion flow & monthly scope drivers',
    status: 'Monthly management plan',
    steps: [
      { label: '01 · Channels', title: 'Google, Meta, or both', meta: 'Single-channel focus vs coordinated capture + social' },
      { label: '02 · Tracking', title: 'GTM, GA4 & Server CAPI', meta: 'One-time or integrated event deduplication setup' },
      { label: '03 · Pages', title: 'Landing page builds', meta: 'Refining existing URLs vs custom Next.js routes' },
      { label: '04 · Velocity', title: 'Creative & test cadence', meta: 'Active campaign volume and geographic markets' },
    ],
  },
  processSummary: [
    'Audit existing accounts, pixels, and landing bottlenecks to clear tracking blind spots.',
    'Structure intent-focused Google Search ad groups and Meta creative test matrices.',
    'Verify browser and server-side conversion events cleanly before scaling spend.',
    'Cut wasted terms weekly, refresh ad creative, and report around qualified pipeline.',
  ],
  relatedServiceSlugs: ['search-engine-optimization', 'web-application-development', 'mvp-development', 'product-design'],
  relatedPostSlugs: [
    'google-ads-meta-capi-server-side-attribution',
    'google-ads-vs-meta-ads-for-service-businesses',
    'how-much-does-custom-software-development-cost',
  ],
  faqs: [
    {
      question: 'How much does Google Ads & Meta Ads management cost?',
      answer:
        'Management runs on a transparent monthly contract tailored to your channels and testing volume—with zero hourly billing. Any dedicated landing-page builds are scoped upfront under a written fixed project quote. Review full engagement details on our [pricing page](/pricing).',
    },
    {
      question: 'Do we pay ad spend directly to Google and Meta?',
      // CONFIRM: Confirm client direct billing to Google Ads / Meta Ads platforms.
      answer:
        'Yes. You attach your billing method inside your own Google Ads and Meta Business Manager accounts so media spend is paid directly to the platforms with full invoice visibility.',
    },
    {
      question: 'Who owns the Google Ads and Meta Ads accounts and tracking data?',
      answer:
        'Your company retains 100% ownership of ad accounts, audiences, Meta Pixels, GA4 properties, and landing pages. We operate via partner access only.',
    },
    {
      question: 'Why do we need Meta Conversions API (CAPI) alongside the browser Pixel?',
      answer:
        'Ad blockers and mobile browser restrictions routinely drop client-side Pixel events. Sending matched server-side CAPI events with matching `event_id` keys improves conversion visibility without double-counting.',
    },
    {
      question: 'Should service businesses start with Google Ads or Meta Ads?',
      answer:
        'Start with Google Search Ads when buyers actively search for your service already. Lead with or add Meta Ads when strong visual proof or lower-funnel retargeting drives discovery.',
    },
    {
      question: 'Do you also build or improve the landing pages our ads send clicks to?',
      answer:
        'Yes. Ad performance depends heavily on mobile page speed and offer clarity after the click, so we align campaigns directly with fast dedicated landing experiences.',
    },
    {
      question: 'Is there a minimum monthly ad spend or long-term lock-in required?',
      // CONFIRM: Confirm minimum recommended ad spend, contract term, and free audit policy.
      answer:
        'We recommend enough test budget per channel to gather statistically meaningful conversion feedback within 30 days and outline exact monthly terms clearly in writing before launch—request a scope review on our [contact page](/contact?service=paid-advertising).',
    },
    {
      question: 'What Google or Meta certifications does your team hold?',
      // CONFIRM: List verified individual/agency Google Partner or Meta Blueprint credentials if held.
      answer:
        'Our focus stays on engineering-grade server tracking QA, disciplined keyword negative lists, and landing conversion testing rather than badge claims—share your account setup via [contact](/contact?service=paid-advertising) for a candid walkthrough.',
    },
  ],
  published: true,
};
