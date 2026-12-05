import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Planning Tools',
    title: 'Software TCO & Wallet Loyalty Cost Calculators',
    subtitle: 'Compare owned software and subscription costs with transparent assumptions.',
  });
}
