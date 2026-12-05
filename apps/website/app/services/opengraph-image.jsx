import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Services',
    title: 'Custom Software, Web, Mobile, AI & Search Growth Services',
    subtitle: 'Written fixed project quotes for new builds and monthly contracts for ongoing SEO & ads.',
  });
}
