import { CLAIMS } from './claims';
import type { ClaimRecord } from './types';

export type CampaignVertical =
  | 'salon-software'
  | 'roofing-software'
  | 'custom-crm'
  | 'software-consolidation'
  | 'business-automation';

export interface CampaignMetric {
  value: string;
  delta?: string;
  label: string;
}

export interface CampaignCapability {
  kicker: string;
  title: string;
  summary: string;
  bullets: string[];
}

export interface CampaignFaq {
  id: string;
  question: string;
  answer: string;
}

export interface CampaignVisualShot {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface CampaignPage {
  slug: string;
  vertical: CampaignVertical;
  published: boolean;
  indexable: false;
  seoTitle: string;
  ogTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  subcopy: string;
  heroCtaLabel: string;
  proboContextId: string;
  proboPromptHint: string;
  heroSummaryKicker: string;
  heroSummaryTitle: string;
  heroVisual?: {
    src: string;
    alt: string;
    caption: string;
  };
  heroHighlights: string[];
  proofHeading: string;
  proofIntro: string;
  proofClientLabel: string;
  proofCaseStudySlug: string;
  proofSolutionSlug: string;
  proofGallery?: CampaignVisualShot[];
  claimIds: string[];
  metrics: CampaignMetric[];
  capabilitiesHeading: string;
  capabilitiesIntro: string;
  capabilities: CampaignCapability[];
  ownershipHeading: string;
  ownershipRemoved: {
    title: string;
    items: string[];
  };
  ownershipOngoing: {
    title: string;
    items: string[];
  };
  packagesHeading: string;
  packagesIntro: string;
  faqs: CampaignFaq[];
  contactHeading: string;
  defaultService: string;
  defaultGoal: string;
}

export const CAMPAIGNS: CampaignPage[] = [
  {
    slug: 'salon-booking-and-loyalty-software',
    vertical: 'salon-software',
    published: true,
    indexable: false,
    seoTitle: 'Custom Salon Booking & Wallet Loyalty Software | Projekts Vision',
    ogTitle: 'Salon Booking, Auto-Stamped Wallet Loyalty & Bilingual Contracts',
    metaDescription:
      'Replace monthly salon loyalty subscriptions with owned online booking, Apple PassKit & Google Wallet stamp cards, AI chat with staff takeover, and EN/ES contracts.',
    eyebrow: 'Salon & Studio Platform · Owned Software',
    h1: 'Custom salon booking and Apple & Google Wallet loyalty software you own',
    lead: 'Unify online appointment booking, auto-stamped Apple PassKit and Google Wallet loyalty cards, bilingual EN/ES event contracts, and AI style booking with one-click staff takeover.',
    subcopy:
      'Built for salons and studios tired of paying monthly loyalty software rent and watching desk staff scan QR codes at checkout. Every booking record, stamp ledger, and client list stays in your own database.',
    heroCtaLabel: 'Get a written scope for your salon',
    proboContextId: 'lp-salon-booking-loyalty',
    proboPromptHint:
      'What goes into building an owned salon booking site with Apple & Google Wallet loyalty stamps and bilingual contracts?',
    heroSummaryKicker: 'Production proof · San Marcos, CA',
    heroSummaryTitle: 'Delivered for Glitz & Glamour Studio (Suite 101)',
    heroVisual: {
      src: '/case-studies/glitz/wallet-dual-passes.webp',
      alt: 'Glitz & Glamour Studio Apple Wallet and Google Wallet 10-stamp loyalty passes synced after appointments',
      caption:
        'Apple Wallet (.pkpass) and Google Wallet 10-stamp loyalty passes auto-updated when visits finish.',
    },
    heroHighlights: [
      'Removed the studio’s prior monthly third-party loyalty software subscription using owned Apple PassKit (APNs) and Google Wallet (RS256) passes.',
      '266 organic clicks and 11,851 search impressions in Google Search Console over Sep 1 – Nov 29, 2026 (reported Dec 1, 2026; 64/69 sitemap URLs indexed).',
      '7-stage (29-step) bilingual English & Spanish bridal contract wizard and Kitty 2.0 vision AI concierge with staff takeover.',
    ],
    proofHeading: 'Measured production proof from Glitz & Glamour Studio',
    proofIntro:
      'Every number below comes from verified Google Search Console exports, Screaming Frog crawls, and shipped production modules for Glitz & Glamour Studio in San Marcos, CA (Suite 101).',
    proofClientLabel: 'Glitz & Glamour Studio (San Marcos, CA — Suite 101)',
    proofCaseStudySlug: 'glitz-and-glamour-studio',
    proofSolutionSlug: 'salon-loyalty-software',
    proofGallery: [
      {
        id: 'glitz-storefront-hero',
        src: '/case-studies/glitz/storefront-hero.webp',
        alt: 'Glitz & Glamour Studio Next.js storefront built for San Marcos Suite 101',
        caption:
          'San Marcos Suite 101 Next.js storefront reaching 64 of 69 indexed sitemap URLs as of Dec 1, 2026.',
      },
      {
        id: 'glitz-contract-wizard',
        src: '/case-studies/glitz/contract-signing-wizard.webp',
        alt: 'Bilingual English and Spanish 7-stage bridal contract signing wizard with tap-to-initial checkpoints',
        caption:
          '7-stage (29-step) English and Spanish bridal contract wizard with 23 tap-to-initial checkpoints.',
      },
      {
        id: 'glitz-ai-kitty',
        src: '/case-studies/glitz/ai-kitty-concierge.webp',
        alt: 'Kitty 2.0 vision AI booking concierge inspecting uploaded client photos with staff takeover',
        caption:
          'Kitty 2.0 vision AI concierge reviewing style photos with one-click staff takeover in /admin/chats.',
      },
    ],
    claimIds: [
      'glitz-gsc-90d-clicks-impr',
      'glitz-gsc-indexed-urls',
      'glitz-single-h1-crawl',
      'glitz-wallet-loyalty-saas-removal',
      'glitz-contract-wizard',
      'glitz-kitty-vision-ai',
    ],
    metrics: [
      {
        value: '266 / 11,851',
        delta: '+77.7% impressions (90d)',
        label:
          'Organic clicks and search impressions in Google Search Console for Sep 1 – Nov 29, 2026 (reported Dec 1, 2026; +6.8% clicks vs prior 90d).',
      },
      {
        value: '64 / 69',
        delta: 'Up from 7/45 (May 7)',
        label:
          'Submitted sitemap URLs indexed in Google URL Inspection as of Dec 1, 2026 (denominator updated after Nov 28 URL consolidation).',
      },
      {
        value: '80 / 80',
        delta: '0 H1 errors',
        label:
          'Indexable HTML pages passing Screaming Frog single-H1 verification in the Nov 12, 2026 crawl.',
      },
      {
        value: '7-stage (29-step)',
        delta: 'EN & ES wizard',
        label:
          'Bilingual English and Spanish bridal/event contract flow covering 31 clauses, 23 tap-to-initial checkpoints, and server-side 50% retainer math.',
      },
    ],
    capabilitiesHeading: 'What your salon platform includes in one shared system',
    capabilitiesIntro:
      'Instead of gluing together separate booking widgets, QR loyalty apps, and static PDF contracts, your studio runs one connected workflow.',
    capabilities: [
      {
        kicker: 'Wallet Loyalty',
        title: 'Auto-stamped Apple & Google Wallet cards',
        summary:
          'Guests save their pass straight to iPhone Apple Wallet or Android Google Wallet with zero app download required.',
        bullets: [
          'Marking a visit completed triggers silent Apple PassKit (APNs) and Google Wallet (RS256) updates automatically.',
          'Idempotent !booking.stampAwarded guard prevents duplicate stamps on repeated admin clicks.',
        ],
      },
      {
        kicker: 'Bilingual Contracts',
        title: '7-stage (29-step) EN/ES bridal & event wizard',
        summary:
          'Event clients review terms in English or Spanish on any phone instead of pinching and zooming flat PDF attachments.',
        bullets: [
          'Walks clients across 31 clauses and 23 tap-to-initial checkpoints with server-computed 50% retainers.',
          'Archives countersigned PDF agreements to private MinIO S3 object storage with audit trails.',
        ],
      },
      {
        kicker: 'AI + Staff Control',
        title: 'Kitty 2.0 vision booking assistant with human takeover',
        summary:
          'Answer style questions after hours while keeping receptionists one click away from every live thread.',
        bullets: [
          'Inspects up to 4 uploaded client style photos and calls 10 live calendar and service catalog tools.',
          'Staff monitor /admin/chats and toggle one-click human takeover (isTakenOver) at any moment, paired with an Expo React Native member app.',
        ],
      },
      {
        kicker: 'Local Visibility',
        title: 'Clean Next.js storefront & technical SEO',
        summary:
          'Structured local service pages built to be crawled, indexed, and converted without third-party subdomain friction.',
        bullets: [
          'Server-rendered HTML, single-H1 discipline, and clean sitemap coverage proven on glitzandglamours.com.',
          'Preserves Google Ads / Meta attribution parameters (gclid, fbclid, utm_*) cleanly through enquiry submission.',
        ],
      },
    ],
    ownershipHeading: 'Transparent ownership & ongoing third-party costs',
    ownershipRemoved: {
      title: 'What you replace and own outright',
      items: [
        'Eliminates recurring monthly third-party loyalty software subscriptions by issuing signed PassKit and Google Wallet passes from your own backend.',
        'Removes manual QR scanning friction at the front desk when stylists finish appointments.',
        '100% ownership of source code, database records, Figma files, and PassKit signing keys upon final payment.',
      ],
    },
    ownershipOngoing: {
      title: 'Third-party bills that remain separate',
      items: [
        'Apple Developer Program membership ($99/yr paid directly to Apple) stays required for PassKit signing certificates and iOS app signing.',
        'Standard cloud VPS hosting, database backups, private object storage, and metered AI or messaging usage remain direct third-party operating costs.',
        'Projects are scoped with written milestones and fixed quotes—never open-ended hourly billing.',
      ],
    },
    packagesHeading: 'Fixed-scope paths for your build',
    packagesIntro:
      'Every salon build starts with a written milestone scope tailored to your booking rules, loyalty mechanics, and bilingual contract needs.',
    faqs: [
      {
        id: 'lp-salon-costs',
        question: 'Are there any ongoing operating fees after we launch?',
        answer:
          'Yes—we keep operating costs transparent rather than claiming zero ongoing expense. Removing a third-party loyalty SaaS subscription eliminates that vendor’s monthly fee, while your Apple Developer membership ($99/yr paid directly to Apple), cloud VPS hosting, storage, and any metered AI or SMS API usage remain separate.',
      },
      {
        id: 'lp-salon-stamps',
        question: 'How do clients get stamps without downloading an app or scanning QR codes?',
        answer:
          'Clients save a native Apple Wallet (.pkpass) or Google Wallet card directly from your booking page. When desk staff mark a visit completed, your backend checks !booking.stampAwarded and pushes an automatic update to their lock screen.',
      },
      {
        id: 'lp-salon-contracts',
        question: 'Can bridal and event contracts support both English and Spanish?',
        answer:
          'Yes. For Glitz & Glamour Studio we built a 7-stage (29-step) bilingual English and Spanish contract signing wizard covering 31 clauses and 23 tap-to-initial checkpoints, with 50% retainer calculation and private PDF archiving.',
      },
      {
        id: 'lp-salon-ai-takeover',
        question: 'What happens if our staff wants to step into an AI booking chat?',
        answer:
          'Your admin console includes a live chat view (/admin/chats) with a one-click human takeover toggle (isTakenOver) so receptionists can pause the AI assistant and reply directly at any point.',
      },
    ],
    contactHeading: 'Get a written scope for your salon platform',
    defaultService: 'apple-google-wallet-development',
    defaultGoal: 'own-more-spend-less',
  },
];

export function getPublishedCampaigns(): CampaignPage[] {
  return CAMPAIGNS.filter((c) => c.published);
}

export function getCampaignBySlug(slug: string): CampaignPage | undefined {
  return getPublishedCampaigns().find((c) => c.slug === slug);
}

export function getVerifiedCampaignClaims(campaign: CampaignPage): ClaimRecord[] {
  const claimIds = new Set(campaign.claimIds);
  return CLAIMS.filter(
    (claim) =>
      claimIds.has(claim.claimId) &&
      claim.status !== 'prohibited' &&
      claim.permissionStatus === 'approved-public'
  );
}
