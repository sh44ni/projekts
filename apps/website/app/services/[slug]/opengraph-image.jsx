import { getPublishedServices, getServiceBySlug } from '../../../../../content/services';
import { renderOgImage } from '../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedServices().map((service) => ({ slug: service.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  return renderOgImage({
    eyebrow: 'Service',
    title: service?.h1 || service?.title || 'Software Development Service',
    subtitle: service?.shortLine || 'Custom software, apps, AI automation, and growth engineering.',
  });
}
