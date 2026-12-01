import type { SeoFields } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export const PAGE_META: Record<string, SeoFields & { updatedAt?: string }> = {
  '/': {
    author: 'zeeshan-khan',
    reviewedBy: 'christian-lavalle',
    primaryKeyword: 'custom software development and AI automation',
    secondaryKeywords: [
      'custom software company',
      'AI workflow automation agency',
      'Next.js and React Native agency',
      'technical SEO and software agency',
      'fixed quote software development',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'Projekts Vision — Custom Software Development & AI Automation',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Search Central — Creating Helpful, Reliable, People-First Content',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
        claim: 'Search engines reward original, people-first technical documentation and verifiable experience.',
      },
      {
        label: 'Apple Developer — Wallet & PassKit Documentation',
        url: 'https://developer.apple.com/wallet/',
        claim: 'Apple PassKit signs passes cryptographically and delivers background pass updates over APNs.',
      },
      {
        label: 'Next.js App Router Documentation',
        url: 'https://nextjs.org/docs/app',
        claim: 'React Server Components render HTML on the server in document order for fast indexing and Core Web Vitals.',
      },
    ],
    evidence: [
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Glitz & Glamour Studio verified Search Console performance (266 clicks and 11,851 impressions over 90 days; 64 of 69 sitemap URLs indexed as of Dec 1, 2026).',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing & Construction 5-macro / 15-Kanban stage CRM, AI Proposal Studio, and Oct 11, 2026 Search Console export (68 clicks, 24,081 impressions).',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/telal.md',
        note: 'Telal Al-Bidaya v2 internal property ERP on FastAPI and SQLite WAL with bilingual EN/AR RTL, 3-decimal OMR, 5% VAT TaxInvoice, and Puppeteer PDF contracts.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/home-integrated-delivery.svg',
        note: 'Architecture diagram connecting web/mobile interfaces, Wallet passes, guarded AI workflows, CRM/ERP databases, and search/ad attribution.',
      },
    ],
  },
  '/about': {
    author: 'zeeshan-khan',
    reviewedBy: 'umar-farooq',
    primaryKeyword: 'software company since 2021',
    secondaryKeywords: [
      'software development company',
      'custom software engineering team',
      'AI workflow and technical SEO agency',
      'Americas Oman Pakistan software team',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'About Projekts Vision — Software Company Since 2021',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Search Central — Creating Helpful, Reliable, People-First Content',
        url: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content',
        claim: 'Clear authorship, editorial review standards, and first-hand production evidence establish trust.',
      },
      {
        label: 'OWASP Application Security Verification Standard (ASVS)',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        claim: 'Role-based access checks, session controls, and input validation belong at every trust boundary.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/portfolio.ts',
        note: 'Founding year (2021), four-leader roster (Zeeshan Khan, Christian Lavalle, Umar Farooq, Bilal Ahmed), and three operating hubs across the Americas, Oman, and Pakistan.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Verified Glitz & Glamour Studio San Marcos platform and Dec 1, 2026 Search Console totals (266 clicks, 11,851 impressions in 90 days; 64/69 URLs indexed).',
      },
      {
        type: 'diagram',
        ref: '/diagrams/about-delivery-hubs.svg',
        note: 'Regional hub structure and four-gate senior delivery and editorial fact-check workflow.',
      },
    ],
  },
  '/contact': {
    author: 'christian-lavalle',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'custom software quote',
    secondaryKeywords: [
      'software project scoping checklist',
      'book a technical SEO audit',
      'fixed price software proposal',
      'mutual NDA software inquiry',
    ],
    searchIntent: 'transactional',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'Get a Written Custom Software Quote in 1 Business Day',
    review: 'pending-sme',
    sources: [
      {
        label: 'OWASP Top 10 Privacy Risks',
        url: 'https://owasp.org/www-project-top-10-privacy-risks/',
        claim: 'Minimizing intake fields and protecting shared technical artifacts under confidentiality controls reduces data exposure.',
      },
      {
        label: 'Google Search Central — Site Moves and Technical Audits',
        url: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes',
        claim: 'Auditing live URLs, HTTP status codes, and canonical signals before changes prevents indexation regressions.',
      },
    ],
    evidence: [
      {
        type: 'code',
        ref: 'components/sections/ContactSection.jsx',
        note: 'Service-specific enquiry form with client validation, idempotent submissionId deduplication, and direct email fallback to info@projektsvision.com.',
      },
      {
        type: 'data',
        ref: 'content/pricing.ts',
        note: 'Written fixed project quotes for new builds, flat monthly plans for ongoing growth/support, and zero hourly billing.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/contact-scoping-workflow.svg',
        note: 'Four-step scoping workflow from brief or mutual NDA to a written fixed proposal within 1 business day.',
      },
    ],
  },
  '/pricing': {
    author: 'christian-lavalle',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'software development pricing',
    secondaryKeywords: [
      'fixed price software development',
      'monthly SEO and ads contract',
      'custom software quote vs retainer',
      'no hourly billing software agency',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'Software Development Pricing — Fixed Quotes & Monthly Plans',
    review: 'pending-sme',
    sources: [
      {
        label: 'Apple Developer Program — Membership & Pass Signing',
        url: 'https://developer.apple.com/programs/',
        claim: 'Organizations hold their own Apple Developer account ($99/year standard fee) so pass certificates stay in client custody.',
      },
      {
        label: 'Google Ads Help — How Billing and Direct Payment Work',
        url: 'https://support.google.com/google-ads/answer/1704418',
        claim: 'Advertisers pay media spend directly inside their own Google Ads billing profile separate from agency management fees.',
      },
    ],
    evidence: [
      {
        type: 'data',
        ref: 'content/pricing.ts',
        note: 'Two-model pricing structure (project-based fixed quotes vs flat monthly contracts) mapped across all 10 services with zero hourly billing.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Production Glitz & Glamour Studio build replacing recurring third-party loyalty SaaS fees with owned Next.js, PostgreSQL, and Wallet pass infrastructure.',
      },
      {
        type: 'diagram',
        ref: '/diagrams/pricing-engagement-models.svg',
        note: 'Side-by-side diagram comparing fixed milestone project quotes, flat monthly plans, and hybrid AI/Wallet care.',
      },
    ],
  },
  '/services': {
    author: 'zeeshan-khan',
    reviewedBy: 'bilal-ahmed',
    primaryKeyword: 'software development services',
    secondaryKeywords: [
      'custom web and mobile app services',
      'AI workflow automation services',
      'technical SEO and Next.js audit',
      'Apple and Google Wallet loyalty development',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: '10 Software Development, AI Automation & SEO Services | Projekts Vision',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Wallet Developer Documentation',
        url: 'https://developers.google.com/wallet',
        claim: 'Google Wallet Loyalty Class and Object REST APIs issue signed JWT passes and push field updates to customer phones.',
      },
      {
        label: 'Google Search Central — JavaScript SEO Basics',
        url: 'https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics',
        claim: 'Server-rendered HTML, self-referencing canonicals, and crawlable links prevent rendering-related indexation drops.',
      },
    ],
    evidence: [
      {
        type: 'screenshot',
        ref: '/case-studies/glitz/loyalty-wallet-pass.webp',
        note: 'Verified production digital loyalty pass UI of Glitz & Glamour Studio (glitzandglamours.com/card) in San Marcos, CA.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Glitz & Glamour Studio Search Console 90-day totals (266 clicks, 11,851 impressions; 64 of 69 sitemap URLs indexed as of Dec 1, 2026).',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing & Construction 5-macro / 15-Kanban CRM + Proposal Studio and Oct 11, 2026 GSC export (68 clicks, 24,081 impressions).',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/telal.md',
        note: 'Telal Al-Bidaya v2 bilingual EN/AR RTL property ERP on FastAPI + SQLite WAL with 5% VAT TaxInvoice and Puppeteer PDF contracts.',
      },
    ],
  },
  '/blog': {},
  '/solutions': {},
  '/tools': {},
  '/case-studies': {},
};

export function getPageMeta(path: string): (SeoFields & { updatedAt?: string }) | undefined {
  const meta = PAGE_META[path];
  if (meta) assertSeoFields('page', { path, ...meta }, LEADER_IDS);
  return meta;
}
