import { SITE } from '../content/site';
import { FOUNDED_YEAR, LEADERSHIP_TEAM } from '../content/portfolio';
import { parseInlineTokens } from './inline-tokens';

function stripInlineTokens(text = '') {
  return parseInlineTokens(String(text))
    .map((tok) => tok.text)
    .join('');
}

function resolveUrl(pathOrUrl = '/') {
  if (!pathOrUrl) return `${SITE.url}/`;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE.url}${normalized}`;
}

export function buildMetadata({
  title,
  description = SITE.description,
  path = '/',
  published = true,
  noIndex = false,
  type = 'website',
  publishedTime,
  image = '/probo-poster.png',
} = {}) {
  const fullTitle = !title
    ? `Custom Software & AI Automation Company | ${SITE.name}`
    : title.includes(SITE.name)
      ? title
      : `${title} | ${SITE.name}`;

  const canonical = resolveUrl(path);
  const imageUrl = resolveUrl(image);

  const metadata = {
    title: fullTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      siteName: SITE.name,
      title: fullTitle,
      description,
      url: canonical,
      images: [imageUrl],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };

  if (!published || noIndex) {
    metadata.robots = {
      index: false,
      follow: false,
      googleBot: {
        index: false,
        follow: false,
      },
    };
  }

  return metadata;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    email: SITE.email,
    logo: `${SITE.url}/brand-mark.svg`,
    description: SITE.description,
    foundingDate: String(FOUNDED_YEAR),
    areaServed: ['Americas', 'United States', 'Oman', 'Pakistan'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.email,
        availableLanguage: ['English'],
      },
    ],
    founder: [
      { '@type': 'Person', name: 'Zeeshan Khan', jobTitle: 'Founder & Head of Operations' },
      { '@type': 'Person', name: 'Umar Farooq', jobTitle: 'Co-Founder & CEO Pakistan' },
    ],
    member: LEADERSHIP_TEAM.map((leader) => ({
      '@type': 'Person',
      name: leader.name,
      jobTitle: leader.role,
    })),
    knowsAbout: [
      'Custom Software Development',
      'Web Application Development',
      'Mobile App Development',
      'MVP Development',
      'AI Workflow Automation',
      'UI/UX Product Design',
      'Search Engine Optimization (SEO)',
      'Google Ads',
      'Meta Ads',
    ],
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    url: `${SITE.url}/`,
    description: SITE.description,
    publisher: {
      '@id': `${SITE.url}/#organization`,
    },
  };
}

export function buildServiceSchema(service) {
  if (!service) return null;
  const serviceName = service.h1 || service.title || service.name || 'Software development service';
  const serviceDescription =
    service.metaDescription || service.shortLine || service.description || service.intro || SITE.description;
  const serviceUrl = resolveUrl(service.path || (service.slug ? `/services/${service.slug}` : '/'));

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: serviceName,
    serviceType: serviceName,
    description: serviceDescription,
    url: serviceUrl,
    areaServed: ['Americas', 'United States', 'Oman', 'Pakistan'],
    audience: {
      '@type': 'Audience',
      audienceType: 'Startups, growing businesses, and enterprise teams',
    },
    ...(service.heroScene?.src ? { image: resolveUrl(service.heroScene.src) } : {}),
    ...(Array.isArray(service.whatWeBuild) && service.whatWeBuild.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${serviceName} capabilities`,
            itemListElement: service.whatWeBuild.map((item) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: stripInlineTokens(item),
              },
            })),
          },
        }
      : {}),
    provider: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: `${SITE.url}/`,
    },
  };
}

export function buildBreadcrumbSchema(items = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name || item.label,
      item: resolveUrl(item.url || item.href || item.path || '/'),
    })),
  };
}

export function buildFaqSchema(faqs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripInlineTokens(faq.answer),
      },
    })),
  };
}

export function buildArticleSchema(post) {
  if (!post) return null;
  const articleUrl = resolveUrl(post.path || (post.slug ? `/blog/${post.slug}` : '/blog'));
  const leader = post.author
    ? LEADERSHIP_TEAM.find((l) => l.id === post.author || l.name === post.author)
    : null;
  const authorNode = leader
    ? { '@type': 'Person', name: leader.name, jobTitle: leader.role }
    : {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: `${SITE.url}/`,
      };
  const dateModified = post.updatedAt || post.publishedAt;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription || post.excerpt || post.description || SITE.description,
    url: articleUrl,
    mainEntityOfPage: articleUrl,
    image: resolveUrl(post.image || '/probo-poster.png'),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: authorNode,
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: `${SITE.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/brand-mark.svg`,
      },
    },
  };
}

export function buildItemListSchema({ name, url, items = [] } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: resolveUrl(url),
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name || item.title,
      url: resolveUrl(item.url || item.href || '/'),
    })),
  };
}

export function buildCollectionPageSchema({ name, description, url, items = [] } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: resolveUrl(url),
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: buildItemListSchema({ name, url, items }),
  };
}

export function buildBlogSchema({ name, description, url = '/blog', posts = [] } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name,
    description,
    url: resolveUrl(url),
    publisher: { '@id': `${SITE.url}/#organization` },
    blogPost: posts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: resolveUrl(`/blog/${post.slug}`),
      ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
      ...(post.updatedAt || post.publishedAt
        ? { dateModified: post.updatedAt || post.publishedAt }
        : {}),
    })),
  };
}

export function buildAboutPageSchema({ title, description, url = '/about' } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: title,
    description,
    url: resolveUrl(url),
    mainEntity: { '@id': `${SITE.url}/#organization` },
  };
}

export function buildContactPageSchema({ title, description, url = '/contact' } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: title,
    description,
    url: resolveUrl(url),
    mainEntity: {
      '@id': `${SITE.url}/#organization`,
    },
  };
}
