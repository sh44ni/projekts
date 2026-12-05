import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'Workflow Solutions',
    title: 'Software Shaped Around Real Business Workflows',
    subtitle: 'Booking, Wallet loyalty, construction CRM, property ERP, portals, and AI automation.',
  });
}
