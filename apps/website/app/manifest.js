import { SITE } from '../../../content/site';

export default function manifest() {
  return {
    name: SITE.name,
    short_name: 'Projekts',
    description: SITE.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#050507',
    theme_color: '#050507',
    icons: [
      {
        src: '/brand-logo-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
