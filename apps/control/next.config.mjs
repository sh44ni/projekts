import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export default {
  reactStrictMode: true,
  turbopack: { root },
  outputFileTracingRoot: root,
  outputFileTracingExcludes: { '/*': ['../../data/**/*', '../../.local-seo/**/*', '../../.env*', './.env*', '../../**/*.sqlite*', '../../**/crm-documents/**/*'] },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
      { key: 'Cache-Control', value: 'private, no-store' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
    ] }];
  },
};
