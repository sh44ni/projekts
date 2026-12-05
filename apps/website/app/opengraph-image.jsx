import { renderOgImage } from '../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Software & AI Automation · Est. 2021',
    title: 'Custom software development and AI automation that run your business',
    subtitle: 'Web platforms, mobile apps, MVPs, technical SEO, and paid growth with full code ownership.',
  });
}
