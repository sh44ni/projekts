import fs from "node:fs";
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const redirectsData = JSON.parse(
  fs.readFileSync(new URL("../../content/redirects.json", import.meta.url), "utf8"),
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: { root },
  outputFileTracingRoot: root,
  // Mutable CRM state and local fixtures belong in persistent runtime storage,
  // never in the server dependency bundle (including standalone releases).
  outputFileTracingExcludes: {
    "/*": [
      "../../data/**/*",
      "../../.local-seo/**/*",
      "../../.env*",
      "../../**/*.sqlite*",
      "../../**/crm-documents/**/*",
    ],
  },
  async redirects() {
    return [
      { source: '/crm', destination: 'https://control.projektsvision.com/crm', permanent: true },
      {
        source: '/crm/:path*',
        destination: 'https://control.projektsvision.com/crm/:path*',
        permanent: true,
      },
      ...redirectsData.map(({ source, destination }) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  async headers() {
    const securityHeaders = [
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
    ];
    if (process.env.SITE_NOINDEX === "1") {
      securityHeaders.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    }
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async rewrites() {
    return [
      { source: "/favicon.ico", destination: "/favicon.svg" },
      { source: '/uploads/:path*', destination: 'https://control.projektsvision.com/uploads/:path*' },
    ];
  },
};

export default nextConfig;
