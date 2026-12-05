import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Pricing Policy',
    title: 'Written Fixed Project Quotes & Predictable Monthly Plans',
    subtitle: 'Zero hourly billing, itemized milestone scopes, and 100% source code ownership.',
  });
}
