import { SITE } from './site';
import { getPublishedServices } from './services';
import { getPublishedCaseStudies } from './case-studies';
import { getPublishedPosts } from './posts';
import { getPublishedSolutions } from './solutions';
import { TOOLS } from './tools';

export interface SitemapEntry {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    {
      url: `${SITE.url}/`,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE.url}/about`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE.url}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE.url}/pricing`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE.url}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    { url: `${SITE.url}/solutions`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/tools`, changeFrequency: 'monthly', priority: 0.6 },
    // Public legal policies and private operational routes remain outside the sitemap.
  ];

  for (const service of getPublishedServices()) {
    entries.push({
      url: `${SITE.url}/services/${service.slug}`,
      ...(service.updatedAt ? { lastModified: service.updatedAt } : {}),
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  const publishedCaseStudies = getPublishedCaseStudies();
  if (publishedCaseStudies.length > 0) {
    entries.push({
      url: `${SITE.url}/case-studies`,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
    for (const study of publishedCaseStudies) {
      entries.push({
        url: `${SITE.url}/case-studies/${study.slug}`,
        changeFrequency: 'monthly',
        priority: 0.7,
      });
    }
  }

  const publishedPosts = getPublishedPosts();
  if (publishedPosts.length > 0) {
    entries.push({
      url: `${SITE.url}/blog`,
      changeFrequency: 'weekly',
      priority: 0.6,
    });
    for (const post of publishedPosts) {
      entries.push({
        url: `${SITE.url}/blog/${post.slug}`,
        ...(post.updatedAt || post.publishedAt
          ? { lastModified: post.updatedAt || post.publishedAt }
          : {}),
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
  }

  for (const solution of getPublishedSolutions()) entries.push({ url: `${SITE.url}/solutions/${solution.slug}`, lastModified: solution.updatedAt, changeFrequency: 'monthly', priority: 0.7 });
  for (const tool of TOOLS) entries.push({ url: `${SITE.url}/tools/${tool.slug}`, changeFrequency: 'monthly', priority: 0.6 });
  return entries;
}

export default function sitemap(): SitemapEntry[] {
  return buildSitemapEntries();
}
