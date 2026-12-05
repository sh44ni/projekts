import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Insights & Guides',
    title: 'Software Architecture, AI Automation & Technical SEO Guides',
    subtitle: 'Practical engineering, budgeting, mobile, Wallet, and attribution playbooks.',
  });
}
