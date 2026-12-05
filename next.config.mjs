import fs from "node:fs";

const redirectsData = JSON.parse(
  fs.readFileSync(new URL("./content/redirects.json", import.meta.url), "utf8"),
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Mutable CRM state and local fixtures belong in persistent runtime storage,
  // never in the server dependency bundle (including standalone releases).
  outputFileTracingExcludes: {
    "/*": [
      "./data/**/*",
      "./.local-seo/**/*",
      "./.env*",
      "./**/*.sqlite*",
      "./**/crm-documents/**/*",
    ],
  },
  async redirects() {
    return redirectsData.map(({ source, destination }) => ({
      source,
      destination,
      permanent: true,
    }));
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
    return [{ source: "/favicon.ico", destination: "/favicon.svg" }];
  },
};

export default nextConfig;
