import { getPublishedSolutions, getSolution } from '../../../../../content/solutions';
import { renderOgImage } from '../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedSolutions().map((solution) => ({ slug: solution.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  return renderOgImage({
    eyebrow: 'Business Solution',
    title: solution?.title || 'Workflow Software Solution',
    subtitle: solution?.intro || '',
  });
}
