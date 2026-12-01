import type { SiteConfig } from './types';

// Publish the established brand/contact. Add a registered legal name only after
// checking the company's registration evidence.
export const SITE: SiteConfig & { sameAs: string[] } = {
  name: 'Projekts Vision',
  domain: 'projektsvision.com',
  url: 'https://projektsvision.com',
  email: 'info@projektsvision.com',
  tagline:
    'Custom software development, web and mobile products, AI workflow automation, technical SEO, and Google & Meta Ads.',
  description:
    'Projekts Vision is an international custom software development and digital growth company delivering custom web platforms, mobile apps, MVPs, AI automation, technical SEO and Google & Meta Ads campaigns since 2021 for startups and growing businesses.',
  // BLOCKED-OWNER: add verified LinkedIn, Clutch, GitHub, Crunchbase, YouTube URLs
  sameAs: [],
};
