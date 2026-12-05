import { getCaseStudyBySlug, getPublishedCaseStudies } from '../../../../../content/case-studies';
import { renderOgImage } from '../../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return getPublishedCaseStudies().map((study) => ({ slug: study.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  return renderOgImage({
    eyebrow: study?.industry ? `Case Study · ${study.industry}` : 'Case Study',
    title: study?.title || study?.client || 'Client Case Study',
    subtitle: study?.cardHeadline || study?.headline || '',
  });
}
