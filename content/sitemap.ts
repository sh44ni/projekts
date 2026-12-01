import { SITE } from './site';
import { getLeadershipTeam } from './portfolio';
import { getPublishedServices } from './services';
import { getPublishedCaseStudies } from './case-studies';
import { getPublishedPosts } from './posts';
import { getPublishedSolutions } from './solutions';
import { TOOLS } from './tools';

const SITE_UPDATED_AT = '2026-11-30';

function resolveUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) return pathOrUrl;
  return `${SITE.url}${pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`}`;
}

export interface SitemapEntry {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
  images?: string[];
}

export function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    {
      url: `${SITE.url}/`,
      lastModified: '2026-12-01',
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE.url}/about`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE.url}/services`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE.url}/pricing`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE.url}/contact`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE.url}/solutions`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE.url}/tools`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    // Public legal policies and private operational routes remain outside the sitemap.
  ];

  for (const leader of getLeadershipTeam()) {
    entries.push({
      url: `${SITE.url}/about/team/${leader.id}`,
      lastModified: leader.updatedAt || '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  for (const service of getPublishedServices()) {
    entries.push({
      url: `${SITE.url}/services/${service.slug}`,
      lastModified: service.updatedAt || SITE_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.8,
    });
  }

  const publishedCaseStudies = getPublishedCaseStudies();
  if (publishedCaseStudies.length > 0) {
    entries.push({
      url: `${SITE.url}/case-studies`,
      lastModified: '2026-12-01',
      changeFrequency: 'monthly',
      priority: 0.7,
    });
    for (const study of publishedCaseStudies) {
      const studyImages = [
        study.heroVisual?.src,
        ...(study.showcaseScreens?.map((s) => s.src) || []),
        ...(study.gallery?.map((g) => g.src) || []),
      ].filter((v): v is string => Boolean(v));
      const uniqueStudyImages = [...new Set(studyImages)].map(resolveUrl);
      entries.push({
        url: `${SITE.url}/case-studies/${study.slug}`,
        lastModified: study.updatedAt || study.publishedAt || SITE_UPDATED_AT,
        changeFrequency: 'monthly',
        priority: 0.7,
        ...(uniqueStudyImages.length ? { images: uniqueStudyImages } : {}),
      });
    }
  }

  const publishedPosts = getPublishedPosts();
  if (publishedPosts.length > 0) {
    entries.push({
      url: `${SITE.url}/blog`,
      lastModified: '2026-12-01',
      changeFrequency: 'weekly',
      priority: 0.6,
    });
    for (const post of publishedPosts) {
      const postImages = [
        post.image,
        ...(Array.isArray(post.body)
          ? post.body
              .filter(
                (b): b is { type: 'image'; src: string } =>
                  Boolean(b && typeof b === 'object' && b.type === 'image' && b.src)
              )
              .map((b) => b.src)
          : []),
      ].filter((v): v is string => Boolean(v));
      const uniquePostImages = [...new Set(postImages)].map(resolveUrl);
      entries.push({
        url: `${SITE.url}/blog/${post.slug}`,
        lastModified: post.updatedAt || post.publishedAt || SITE_UPDATED_AT,
        changeFrequency: 'monthly',
        priority: 0.6,
        ...(uniquePostImages.length ? { images: uniquePostImages } : {}),
      });
    }
  }

  for (const solution of getPublishedSolutions()) {
    entries.push({
      url: `${SITE.url}/solutions/${solution.slug}`,
      lastModified: solution.updatedAt || SITE_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }
  for (const tool of TOOLS) {
    entries.push({
      url: `${SITE.url}/tools/${tool.slug}`,
      lastModified: tool.updatedAt || SITE_UPDATED_AT,
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }
  return entries;
}

export default function sitemap(): SitemapEntry[] {
  return buildSitemapEntries();
}
