import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Contact Us',
    title: 'Scope Your Software, AI or Growth Project',
    subtitle: 'Share your workflow goals and receive a plain-English written scope within 1 business day.',
  });
}
