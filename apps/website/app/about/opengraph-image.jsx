import { renderOgImage } from '../../../../lib/og-image';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return renderOgImage({
    eyebrow: 'About · Est. 2021',
    title: 'Senior engineering & search growth team behind Projekts Vision',
    subtitle: 'Operating across the Americas, Oman, and Pakistan with direct senior delivery.',
  });
}
