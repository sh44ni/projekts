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

function resolveLeader(ref) {
  if (!ref) return null;
  return LEADERSHIP_TEAM.find((l) => l.id === ref || l.name === ref) || null;
}

function toPersonNode(leader) {
  return {
    '@type': 'Person',
    '@id': `${SITE.url}/about/team/${leader.id}#person`,
    name: leader.name,
    jobTitle: leader.role,
    url: `${SITE.url}/about/team/${leader.id}`,
    worksFor: { '@id': `${SITE.url}/#organization` },
    ...(leader.photo ? { image: resolveUrl(leader.photo) } : {}),
    ...(Array.isArray(leader.sameAs) && leader.sameAs.length > 0
      ? { sameAs: leader.sameAs }
      : {}),
  };
}

export function buildMetadata({
  title,
  ogTitle,
  description = SITE.description,
  path = '/',
  published = true,
  noIndex = false,
  type = 'website',
  publishedTime,
  modifiedTime,
  author,
  image,
  imageWidth,
  imageHeight,
} = {}) {
  let fullTitle;
  if (!title) {
    fullTitle = `Custom Software & AI Automation Company | ${SITE.name}`;
  } else if (title.includes(SITE.name)) {
    fullTitle = title;
  } else {
    const withBrand = `${title} | ${SITE.name}`;
    fullTitle = withBrand.length <= 60 ? withBrand : title;
  }
  const socialTitle = ogTitle || fullTitle;

  const canonical = resolveUrl(path);
  const normalizedPath = path === '/' ? '' : String(path || '').replace(/\/+$/, '');
  const ogRouteImage =
    published && !noIndex
      ? `${SITE.url}${normalizedPath}/opengraph-image`
      : `${SITE.url}/opengraph-image`;
  const ogImages = image
    ? [
        imageWidth && imageHeight
          ? { url: resolveUrl(image), width: imageWidth, height: imageHeight }
          : resolveUrl(image),
      ]
    : [{ url: ogRouteImage, width: 1200, height: 630, type: 'image/png' }];
  const twitterImages = image ? [resolveUrl(image)] : [ogRouteImage];
  const authorLeader = resolveLeader(author);
  const authorUrl = authorLeader
    ? resolveUrl(`/about/team/${authorLeader.id}`)
    : typeof author === 'string' && (author.startsWith('/') || author.startsWith('http'))
      ? resolveUrl(author)
      : undefined;

  const metadata = {
    title: fullTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      siteName: SITE.name,
      title: socialTitle,
      description,
      url: canonical,
      images: ogImages,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      ...(type === 'article' && authorUrl ? { authors: [authorUrl] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: twitterImages,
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
  } else {
    metadata.robots = {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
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
    telephone: SITE.phoneE164,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/brand-logo-512.png`,
      width: 512,
      height: 512,
    },
    ...(Array.isArray(SITE.sameAs) && SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    description: SITE.description,
    foundingDate: String(FOUNDED_YEAR),
    areaServed: ['Americas', 'United States', 'Oman', 'Pakistan'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: SITE.email,
        telephone: SITE.phoneE164,
        areaServed: ['Americas', 'United States', 'Oman', 'Pakistan'],
        availableLanguage: ['English'],
      },
    ],
    founder: ['zeeshan-khan', 'umar-farooq']
      .map((id) => resolveLeader(id))
      .filter(Boolean)
      .map((leader) => ({ '@id': `${SITE.url}/about/team/${leader.id}#person` })),
    member: LEADERSHIP_TEAM.map((leader) => ({
      '@type': 'Person',
      '@id': `${SITE.url}/about/team/${leader.id}#person`,
      name: leader.name,
      jobTitle: leader.role,
      url: `${SITE.url}/about/team/${leader.id}`,
      ...(leader.photo ? { image: resolveUrl(leader.photo) } : {}),
      ...(Array.isArray(leader.sameAs) && leader.sameAs.length > 0
        ? { sameAs: leader.sameAs }
        : {}),
    })),
    knowsAbout: [
      { '@type': 'DefinedTerm', name: 'Custom Software Development' },
      { '@type': 'DefinedTerm', name: 'Web Application Development' },
      { '@type': 'DefinedTerm', name: 'Mobile App Development' },
      { '@type': 'DefinedTerm', name: 'MVP Development' },
      { '@type': 'DefinedTerm', name: 'AI Workflow Automation' },
      { '@type': 'DefinedTerm', name: 'UI/UX Product Design' },
      { '@type': 'DefinedTerm', name: 'Search Engine Optimization (SEO)' },
      { '@type': 'DefinedTerm', name: 'Google Ads' },
      { '@type': 'DefinedTerm', name: 'Meta Ads' },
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
  const routePath = post.path || (post.slug ? `/blog/${post.slug}` : '/blog');
  const articleUrl = resolveUrl(routePath);
  const authorRef = post.author || post.editorId;
  const leader = resolveLeader(authorRef);
  const authorNode = leader
    ? toPersonNode(leader)
    : {
        '@type': 'Organization',
        '@id': `${SITE.url}/#organization`,
        name: SITE.name,
        url: `${SITE.url}/`,
      };
  const reviewer = resolveLeader(post.reviewedBy);
  const reviewedByNode = reviewer
    ? toPersonNode(reviewer)
    : post.reviewedBy
      ? { '@type': 'Person', name: post.reviewedBy }
      : null;
  const dateModified = post.updatedAt || post.publishedAt;

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription || post.excerpt || post.description || SITE.description,
    url: articleUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
      url: articleUrl,
      ...(reviewedByNode ? { reviewedBy: reviewedByNode } : {}),
    },
    image: resolveUrl(post.image || `${routePath}/opengraph-image`),
    ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
    ...(dateModified ? { dateModified } : {}),
    author: authorNode,
    ...(post.aboutClient?.name
      ? {
          about: {
            '@type': 'Organization',
            name: post.aboutClient.name,
            ...(post.aboutClient.url ? { url: resolveUrl(post.aboutClient.url) } : {}),
          },
        }
      : {}),
    ...(Array.isArray(post.mentions) && post.mentions.length > 0
      ? {
          mentions: post.mentions.map((name) => ({ '@type': 'Thing', name })),
        }
      : {}),
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#organization`,
      name: SITE.name,
      legalName: SITE.legalName,
      url: `${SITE.url}/`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/brand-logo-512.png`,
        width: 512,
        height: 512,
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

export function buildWebPageSchema({
  title,
  description,
  path = '/',
  author,
  reviewedBy,
  updatedAt,
} = {}) {
  const authorLeader = resolveLeader(author);
  const reviewerLeader = resolveLeader(reviewedBy);
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    url: resolveUrl(path),
    isPartOf: { '@id': `${SITE.url}/#website` },
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    ...(authorLeader ? { author: toPersonNode(authorLeader) } : {}),
    ...(reviewerLeader ? { reviewedBy: toPersonNode(reviewerLeader) } : {}),
  };
}

export function buildProfilePageSchema(leader) {
  if (!leader) return null;
  const personUrl = `${SITE.url}/about/team/${leader.id}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `${leader.name} — ${leader.role}`,
    description: leader.metaDescription || leader.bio,
    url: personUrl,
    ...(leader.updatedAt ? { dateModified: leader.updatedAt } : {}),
    isPartOf: { '@id': `${SITE.url}/#website` },
    mainEntity: {
      ...toPersonNode(leader),
      description: leader.bio,
      knowsAbout: leader.stack,
    },
  };
}

export function buildWebApplicationSchema({
  name,
  description,
  path = '/',
  category = 'BusinessApplication',
  featureList = [],
} = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: resolveUrl(path),
    applicationCategory: category,
    operatingSystem: 'Web',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    ...(Array.isArray(featureList) && featureList.length > 0 ? { featureList } : {}),
    provider: {
      '@id': `${SITE.url}/#organization`,
    },
  };
}
