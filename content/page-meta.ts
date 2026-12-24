import type { SeoFields } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export const PAGE_META: Record<string, SeoFields & { updatedAt?: string }> = {
  '/': {
    author: 'zeeshan-khan',
    reviewedBy: 'christian-lavalle',
    primaryKeyword: 'custom business software development',
    expectedTitle: 'Custom Software, Websites & Local SEO | Projekts Vision',
    expectedH1: 'Grow your business. Simplify your work. Own your technology.',
    secondaryKeywords: [
      'custom software company',
      'local SEO services for small business',
      'website developers for small business',
      'business automation services',
      'fixed quote software development',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-03',
    lastReviewedAt: '2026-12-03',
    ogTitle: 'Custom Software, Websites & Local SEO | Projekts Vision',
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
        note: 'Glitz & Glamour Studio verified booking desk (314 organic booking requests, 69 registered clients; Dec 16, 2026 snapshot) and Search Console export (266 clicks, 11,851 impressions over 90 days; 64/69 sitemap URLs indexed as of Dec 1, 2026).',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing & Construction 5-macro / 15-Kanban stage CRM, AI Proposal Studio, 16 organic Google leads in 90 days, 21 active deals worth over $150,000 across all sources (Dec 16, 2026 snapshot), and Oct 11, 2026 Search Console export (68 clicks, 24,081 impressions).',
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
    expectedTitle: 'About Us | Software Company Since 2021 | Projekts Vision',
    expectedH1: 'A senior software development company built around your business since 2021',
    secondaryKeywords: [
      'software development company',
      'custom software engineering team',
      'AI workflow and technical SEO agency',
      'Americas Oman Pakistan software team',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-24',
    lastReviewedAt: '2026-12-24',
    ogTitle: 'About Us | Software Company Since 2021 | Projekts Vision',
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
    updatedAt: '2026-12-03',
    lastReviewedAt: '2026-12-03',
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
    expectedTitle: 'Software Development Services | Projekts Vision',
    expectedH1: 'Software, websites, AI & local SEO built around your business goals',
    secondaryKeywords: [
      'custom web and mobile app services',
      'AI workflow automation services',
      'technical SEO and Next.js audit',
      'Apple and Google Wallet loyalty development',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: '10 Software Development, AI & SEO Services — Fixed Quotes',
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
  '/services/custom-software-development': {
    author: 'zeeshan-khan',
    reviewedBy: 'christian-lavalle',
    primaryKeyword: 'custom business software development',
    expectedTitle: 'Custom Software & CRM Development | Projekts Vision',
    expectedH1: 'Custom software and CRM development for small businesses',
    secondaryKeywords: [
      'custom CRM development',
      'custom business software',
      'custom software development for small business',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-24',
    lastReviewedAt: '2026-12-24',
    ogTitle: 'Custom Business Software Development | Projekts Vision',
    review: 'pending-sme',
    sources: [
      {
        label: 'OWASP Application Security Verification Standard (ASVS)',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        claim: 'Role-based access control and server-side validation belong at every operational portal boundary.',
      },
    ],
    evidence: [
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing 15-stage CRM pipeline, Proposal Studio, and 81 canonical URLs.',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/telal.md',
        note: 'Telal Al-Bidaya bilingual EN/AR RTL property ERP on FastAPI and SQLite WAL.',
      },
    ],
  },
  '/blog': {
    author: 'bilal-ahmed',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'software development and SEO guides',
    secondaryKeywords: [
      'custom software architecture guides',
      'Apple and Google Wallet loyalty guides',
      'AI workflow automation playbooks',
      'Next.js technical SEO checklists',
      'custom software cost and MVP guides',
    ],
    searchIntent: 'informational',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: '21 Software Development, Wallet, AI & Technical SEO Guides',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Search Central — SEO Starter Guide',
        url: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide',
        claim: 'Crawlable HTML links, clear heading hierarchy, and descriptive titles help search engines discover and understand pages.',
      },
      {
        label: 'Apple Developer — Wallet & PassKit Documentation',
        url: 'https://developer.apple.com/wallet/',
        claim: 'Apple PassKit signs .pkpass bundles and delivers silent background pass updates through APNs.',
      },
      {
        label: 'Next.js App Router Documentation',
        url: 'https://nextjs.org/docs/app',
        claim: 'React Server Components stream and render HTML on the server so primary content is available on initial fetch.',
      },
    ],
    evidence: [
      {
        type: 'diagram',
        ref: '/diagrams/blog-cluster-map.svg',
        note: 'Cluster architecture map connecting 21 guides across 6 engineering and search tracks to services, solutions, and planning tools.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Verified Glitz & Glamour Studio Search Console 90-day totals (266 clicks, 11,851 impressions; 64 of 69 sitemap URLs indexed as of Dec 1, 2026).',
      },
      {
        type: 'data',
        ref: 'content/posts.ts',
        note: '21 hand-authored software, Wallet, AI, mobile, product design, and SEO guides grouped into 6 topic clusters.',
      },
    ],
  },
  '/solutions': {
    author: 'zeeshan-khan',
    reviewedBy: 'umar-farooq',
    primaryKeyword: 'business workflow software solutions',
    secondaryKeywords: [
      'industry software solutions',
      'custom booking and loyalty software',
      'vertical CRM and ERP software',
      'workflow automation software',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: '13 Business Workflow & Industry Software Solutions — Owned SQL',
    review: 'pending-sme',
    sources: [
      {
        label: 'OWASP Application Security Verification Standard (ASVS)',
        url: 'https://owasp.org/www-project-application-security-verification-standard/',
        claim: 'Enforcing role-based access control and input validation at every API boundary protects multi-role business workflows.',
      },
      {
        label: 'Apple Developer — Wallet & PassKit Documentation',
        url: 'https://developer.apple.com/wallet/',
        claim: 'PassKit web services issue cryptographically signed passes and push field updates to customer lock screens.',
      },
    ],
    evidence: [
      {
        type: 'diagram',
        ref: '/diagrams/solutions-workflow-map.svg',
        note: 'Architecture map pairing 7 industry platforms and 6 cross-industry workflow systems on one owned SQL data layer.',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Glitz & Glamour Studio San Marcos build with auto-stamped Wallet passes, 7-stage (29-step) EN/ES contracts, and 64/69 indexed URLs (Dec 1, 2026).',
      },
      {
        type: 'metric',
        ref: '.local-seo/evidence/riseup.md',
        note: 'Rise Up Roofing 5-macro / 15-Kanban stage CRM + AI Proposal Studio and Oct 11, 2026 Search Console export (68 clicks, 24,081 impressions).',
      },
      {
        type: 'code',
        ref: '.local-seo/evidence/telal.md',
        note: 'Telal Al-Bidaya v2 internal ERP on FastAPI and SQLite WAL with EN/AR RTL, 3-decimal OMR, 5% VAT TaxInvoice, and Puppeteer PDFs.',
      },
    ],
  },
  '/tools': {
    author: 'christian-lavalle',
    reviewedBy: 'zeeshan-khan',
    primaryKeyword: 'software cost calculators',
    secondaryKeywords: [
      'custom software TCO calculator',
      'Wallet loyalty cost calculator',
      'build vs buy software cost comparison',
      'software ownership cost planning',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'Free Software Cost Calculators — Custom TCO & Wallet Loyalty',
    review: 'pending-sme',
    sources: [
      {
        label: 'Apple Developer Program — Membership & Pass Signing',
        url: 'https://developer.apple.com/programs/',
        claim: 'Apple Developer Program membership ($99/year standard fee) gives businesses direct custody of Pass Type ID certificates.',
      },
      {
        label: 'Google Wallet Developer Documentation',
        url: 'https://developers.google.com/wallet',
        claim: 'Google Wallet REST APIs allow businesses to issue and update Loyalty Objects directly without per-member platform fees.',
      },
    ],
    evidence: [
      {
        type: 'diagram',
        ref: '/diagrams/tools-cost-comparison-framework.svg',
        note: 'Three-step 24-to-36-month cost modeling diagram comparing SaaS seats and workaround drag against owned builds.',
      },
      {
        type: 'code',
        ref: 'content/tools.ts',
        note: 'Un-gated Custom Software TCO and Wallet Loyalty Cost calculators with transparent formulas and worked examples.',
      },
      {
        type: 'data',
        ref: '.local-seo/evidence/glitz.md',
        note: 'Glitz & Glamour Studio production case replacing recurring loyalty SaaS subscriptions with owned Wallet pass infrastructure.',
      },
    ],
  },
  '/case-studies': {
    author: 'zeeshan-khan',
    reviewedBy: 'christian-lavalle',
    primaryKeyword: 'software development case studies',
    secondaryKeywords: [
      'custom software case studies',
      'Wallet loyalty and booking case study',
      'technical SEO client results',
      'AI workflow automation case studies',
    ],
    searchIntent: 'commercial',
    updatedAt: '2026-12-01',
    lastReviewedAt: '2026-12-01',
    ogTitle: 'Software Development Case Studies & Verified Client Results',
    review: 'pending-sme',
    sources: [
      {
        label: 'Google Search Central — Search Console Performance Report',
        url: 'https://support.google.com/webmasters/answer/7576553',
        claim: 'Comparing matched date ranges in Google Search Console measures clicks, impressions, CTR, and position without seasonal distortion.',
      },
      {
        label: 'Apple Developer — Wallet & PassKit Documentation',
        url: 'https://developer.apple.com/wallet/',
        claim: 'Apple PassKit signs loyalty passes and pushes lock-screen balance updates over APNs.',
      },
    ],
    evidence: [
      {
        type: 'screenshot',
        ref: '/case-studies/glitz/bookings-dec26.webp',
        note: 'Glitz & Glamour booking desk with 314 actual requests and fictional clients.',
      },
      {
        type: 'screenshot',
        ref: '/case-studies/glitz/clients-dec26.webp',
        note: 'Client list and digital member card showing the same loyalty stamp balance.',
      },
      {
        type: 'metric',
        ref: 'glitz-organic-bookings',
        note: '314 organic booking requests and 69 registered clients.',
      },
      {
        type: 'metric',
        ref: 'riseup-google-leads',
        note: '16 organic Google leads in 90 days and an all-source pipeline of 21 active deals worth over $150,000.',
      },
    ],
  },
};

export function getPageMeta(path: string): (SeoFields & { updatedAt?: string }) | undefined {
  const meta = PAGE_META[path];
  if (meta) assertSeoFields('page', { path, ...meta }, LEADER_IDS);
  return meta;
}
