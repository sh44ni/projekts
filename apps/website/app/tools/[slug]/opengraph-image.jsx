import { getTool, TOOLS } from '../../../../../content/tools';
import { renderOgImage } from '../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const dynamicParams = false;

export function generateStaticParams() {
  return TOOLS.map((tool) => ({ slug: tool.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const tool = getTool(slug);
  return renderOgImage({
    eyebrow: 'Planning Tool',
    title: tool?.title || 'Software Cost Calculator',
    subtitle: tool?.description || '',
  });
}
