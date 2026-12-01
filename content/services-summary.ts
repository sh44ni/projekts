import type { ServiceItem } from './types';

export type ServiceSummary = Pick<ServiceItem, 'slug' | 'title' | 'shortLine' | 'tags' | 'preview'>;

export const SERVICES_SUMMARY: ServiceSummary[] = [
  {
    "slug": "custom-software-development",
    "title": "Custom software development",
    "shortLine": "Internal portals, operations platforms and two-way integrations built around how your team actually works.",
    "tags": [
      "Internal portals",
      "Integrations",
      "Architecture"
    ],
    "preview": "architecture"
  },
  {
    "slug": "web-application-development",
    "title": "Web application development",
    "shortLine": "Fast, accessible customer portals, booking platforms and real-time operational dashboards.",
    "tags": [
      "Customer portals",
      "Web platforms",
      "Dashboards"
    ],
    "preview": "web"
  },
  {
    "slug": "mobile-app-development",
    "title": "Mobile app development",
    "shortLine": "Native-feel iOS and Android apps with shared backends, offline resilience and store release support.",
    "tags": [
      "iOS & Android",
      "Cross-platform",
      "Store launch"
    ],
    "preview": "phone"
  },
  {
    "slug": "mvp-development",
    "title": "MVP development for startups",
    "shortLine": "Launch-ready web and mobile MVPs scoped to the core workflow that proves demand—built to scale after.",
    "tags": [
      "Lean scoping",
      "Rapid build",
      "Launch-ready"
    ],
    "preview": "roadmap"
  },
  {
    "slug": "ai-automation",
    "title": "AI automation",
    "shortLine": "Grounded AI agents, document pipelines and workflow automations with human-in-the-loop guardrails.",
    "tags": [
      "AI agents",
      "Document intake",
      "Workflow sync"
    ],
    "preview": "flow"
  },
  {
    "slug": "product-design",
    "title": "Product design (UI/UX)",
    "shortLine": "User flows, interactive Figma prototypes and production design systems engineers can ship cleanly.",
    "tags": [
      "UX flows",
      "Figma prototypes",
      "Design systems"
    ],
    "preview": "design-canvas"
  },
  {
    "slug": "search-engine-optimization",
    "title": "Search Engine Optimization (SEO)",
    "shortLine": "Technical SEO, search-intent site architecture and structured schema that compound qualified organic discovery.",
    "tags": [
      "Technical SEO",
      "Search intent",
      "Schema"
    ],
    "preview": "seo-discovery"
  },
  {
    "slug": "paid-advertising",
    "title": "Paid Advertising — Google Ads & Meta Ads",
    "shortLine": "High-intent Google Search and Meta creative campaigns paired with dedicated landing pages and verified attribution.",
    "tags": [
      "Google Ads",
      "Meta Ads",
      "Attribution"
    ],
    "preview": "campaign-lab"
  },
  { slug: 'apple-google-wallet-development', title: 'Apple & Google Wallet development', shortLine: 'Booking-linked loyalty passes, reward ledgers and reliable customer updates.', tags: ['Wallet passes', 'Loyalty ledger', 'CRM integration'], preview: 'phone' },
  { slug: 'nextjs-seo-audit', title: 'Next.js SEO audit & implementation', shortLine: 'Rendering, canonical and route diagnostics with implementation checks.', tags: ['Rendering', 'Indexability', 'Implementation'], preview: 'seo-discovery' },
];
