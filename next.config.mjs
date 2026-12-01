import fs from 'node:fs';

const redirectsData = JSON.parse(fs.readFileSync(new URL('./content/redirects.json', import.meta.url), 'utf8'));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.projektsvision.com' }], destination: 'https://projektsvision.com/:path*', permanent: true },
      ...redirectsData.map(({ source, destination }) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return process.env.SITE_NOINDEX === '1' ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }] : [];
  },
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/favicon.svg' }];
  },
};

export default nextConfig;
