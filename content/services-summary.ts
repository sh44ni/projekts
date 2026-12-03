import type { ServiceItem } from './types';

export type ServiceSummary = Pick<ServiceItem, 'slug' | 'title' | 'shortLine' | 'tags' | 'preview'>;

export const SERVICES_SUMMARY: ServiceSummary[] = [
  {
    slug: 'custom-software-development',
    title: 'Custom software development',
    shortLine: 'Custom CRMs, internal ERPs, and two-way API sync built to fit how your staff works.',
    tags: ['Custom CRMs', 'API sync', 'Full ownership'],
    preview: 'architecture',
  },
  {
    slug: 'web-application-development',
    title: 'Web application development',
    shortLine: 'Fast Next.js booking systems, client portals, and role-based web dashboards.',
    tags: ['Client portals', 'Booking apps', 'Next.js'],
    preview: 'web',
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile app development',
    shortLine: 'iOS and Android apps built on Expo React Native with shared APIs and store release.',
    tags: ['iOS & Android', 'Expo RN', 'Store launch'],
    preview: 'phone',
  },
  {
    slug: 'mvp-development',
    title: 'MVP development for startups',
    shortLine: 'Focused six-week web and mobile MVPs that test real demand on clean owned code.',
    tags: ['6-week scope', 'Rapid build', 'Owned repo'],
    preview: 'roadmap',
  },
  {
    slug: 'ai-automation',
    title: 'AI automation',
    shortLine: 'Schema-checked AI concierges, intake pipelines, and CRM tools with staff takeover.',
    tags: ['AI agents', 'Staff takeover', 'Schema checks'],
    preview: 'flow',
  },
  {
    slug: 'product-design',
    title: 'Product design (UI/UX)',
    shortLine: 'Clear user flows, clickable Figma prototypes, and UI token kits ready for code.',
    tags: ['User flows', 'Figma kits', 'UI tokens'],
    preview: 'design-canvas',
  },
  {
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization (SEO)',
    shortLine: 'Local SEO for small businesses, clean site structure, schema, and codebase crawl fixes.',
    tags: ['Local SEO', 'Technical SEO', 'Schema'],
    preview: 'seo-discovery',
  },
  {
    slug: 'paid-advertising',
    title: 'Paid Advertising — Google Ads & Meta Ads',
    shortLine: 'Google Search and Meta PPC campaigns paired with fast landing pages and clean conversion tracking.',
    tags: ['Google Ads', 'Meta Ads', 'PPC tracking'],
    preview: 'campaign-lab',
  },
  {
    slug: 'apple-google-wallet-development',
    title: 'Apple & Google Wallet development',
    shortLine: 'Auto-stamped Apple PassKit and Google Wallet loyalty cards tied to bookings or POS.',
    tags: ['PassKit', 'Google Wallet', 'Loyalty stamps'],
    preview: 'phone',
  },
  {
    slug: 'nextjs-seo-audit',
    title: 'Next.js SEO audit & implementation',
    shortLine: 'SSR streaming, canonical, sitemap, and Core Web Vitals fixes shipped in your repo.',
    tags: ['App Router SSR', 'Indexability', 'Code fixes'],
    preview: 'seo-discovery',
  },
];
