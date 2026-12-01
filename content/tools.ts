import type { BlogBlock, SeoFields, ServiceFaq } from './types';
import { LEADER_IDS } from './portfolio';
import { assertSeoFields } from './validate';

export interface Tool extends SeoFields {
  slug: string;
  title: string;
  mode: 'tco' | 'wallet';
  updatedAt?: string;
  metaDescription?: string;
  description: string;
  service: string;
  guide: string;
  example: string;
  body?: BlogBlock[];
  faqs?: ServiceFaq[];
}

export const TOOLS: Tool[] = [
  { slug: 'wallet-loyalty-cost-calculator', title: 'Wallet loyalty cost calculator', mode: 'wallet', updatedAt: '2026-11-30', description: 'Compare a managed loyalty service with a custom Wallet integration using your own setup, operating and staff costs.', service: 'apple-google-wallet-development', guide: 'apple-google-wallet-loyalty-cards-for-business', example: 'For an illustrative managed service with 300 setup, 120/month and 2 admin hours/month at 25/hour, 24-month cost is 4,380. A custom option with 5,000 setup, 60/month and the same administration costs totals 7,640. These are fictional inputs, not our prices.' },
  { slug: 'custom-software-tco-calculator', title: 'Custom software TCO calculator', mode: 'tco', updatedAt: '2026-11-30', description: 'Compare subscription software and a custom build across implementation, licensing, maintenance and internal administration.', service: 'custom-software-development', guide: 'custom-software-vs-off-the-shelf-saas-tco-guide', example: 'Illustrative subscription costs: 1,200 setup + 24 × (100 platform + 12 people × 35 + 8 admin hours × 25) = 18,480. Illustrative custom costs: 14,000 setup + 24 × (180 support + 3 admin hours × 25) = 20,120. The 1,640 difference is a calculation, not a price or recommendation.' },
];

export function getPublishedTools(): Tool[] {
  for (const t of TOOLS) assertSeoFields('tool', t, LEADER_IDS);
  return TOOLS;
}

export function getTool(slug: string): Tool | undefined {
  return getPublishedTools().find((t) => t.slug === slug);
}
