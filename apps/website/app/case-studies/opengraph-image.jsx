import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Case Studies',
    title: 'Verified Client Platforms, Wallet Loyalty & Search Growth',
    subtitle: 'Real production deployments, matched-window Search Console metrics, and delivered stacks.',
  });
}
