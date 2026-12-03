import { SITE } from './site';

export interface RobotsConfig {
  rules: {
    userAgent: string;
    allow: string;
    disallow: string[];
  };
  sitemap: string;
  host?: string;
}

export function buildRobotsConfig(): RobotsConfig {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/crm', '/crm/', '/explorations'],
    },
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}

export default function robots(): RobotsConfig {
  return buildRobotsConfig();
}
