import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const FALLBACK_SITE_URL = "https://torqyx.com";
const VERCEL_APP_HOST = "vercel.app";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
  openAnalyzer: false,
  analyzerMode: "static",
});

const normalizePrimarySiteUrl = (value: string) => {
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  const parsed = new URL(withProtocol.trim());
  parsed.protocol = "https:";
  parsed.hostname = parsed.hostname.replace(/^www\./i, "");
  parsed.pathname = "";
  parsed.search = "";
  parsed.hash = "";
  return parsed.toString().replace(/\/$/, "");
};

const isVercelAppHost = (host: string) => {
  const normalizedHost = host.toLowerCase();
  return normalizedHost === VERCEL_APP_HOST || normalizedHost.endsWith(`.${VERCEL_APP_HOST}`);
};

const isVercelAppUrl = (value: string) => {
  try {
    return isVercelAppHost(new URL(value).hostname);
  } catch {
    return false;
  }
};

const PRIMARY_SITE_URL = (() => {
  const candidates = [
    process.env.SITE_URL,
    process.env.NEXT_PUBLIC_SITE_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
    FALLBACK_SITE_URL,
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;

    try {
      const normalized = normalizePrimarySiteUrl(candidate);
      if (!isVercelAppUrl(normalized)) {
        return normalized;
      }
    } catch {
      continue;
    }
  }

  return FALLBACK_SITE_URL;
})();

const PRODUCTION_REDIRECT_HOSTS = [
  "www.torqyx.com",
  "torqyx.xyz",
  "www.torqyx.xyz",
  "torqyx.vercel.app",
] as const;

const cspReportOnlyPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://apis.google.com https://www.gstatic.com https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self'",
  "connect-src 'self' https://*.googleapis.com https://*.firebaseapp.com https://*.firebaseio.com https://*.firebasestorage.googleapis.com https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net wss://*.firebaseio.com",
  "frame-src 'self' https://*.firebaseapp.com https://accounts.google.com",
  "frame-ancestors 'none'",
  "report-uri /api/csp-report",
].join("; ");

const securityHeaders = [
  {
    // Enforces HTTPS for 1 year and includes subdomains to reduce downgrade/MITM risks.
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
  {
    // Prevents MIME-type sniffing so browsers do not execute files as a different content type.
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    // Limits referrer data on cross-origin requests while keeping same-origin analytics useful.
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    // Blocks this site from being embedded in frames to mitigate clickjacking attacks.
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    // Disables powerful browser features that are not needed to reduce abuse surface.
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    // Starts CSP in report-only mode so violations can be collected without blocking legitimate traffic.
    key: "Content-Security-Policy-Report-Only",
    value: cspReportOnlyPolicy,
  },
];

const nextConfig: NextConfig = {
  transpilePackages: ["next-mdx-remote"],
  // Hide Next.js dev indicator overlays that can appear as floating "ms/fps" HUDs.
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  experimental: {
    webVitalsAttribution: ["LCP", "CLS", "INP"],
    optimizePackageImports: [
      "lucide-react",
      "@radix-ui/react-dialog",
      "@radix-ui/react-dropdown-menu",
      "@radix-ui/react-scroll-area",
      "@radix-ui/react-toast",
      "framer-motion",
      "katex",
      "mathjs",
    ],
  },
  async headers() {
    const existingGlobalHeaders: Array<{ key: string; value: string }> = [];
    const mergedHeaders = [...existingGlobalHeaders];

    for (const header of securityHeaders) {
      const existingIndex = mergedHeaders.findIndex(
        (candidate) => candidate.key.toLowerCase() === header.key.toLowerCase(),
      );

      if (existingIndex >= 0) {
        mergedHeaders[existingIndex] = {
          ...mergedHeaders[existingIndex],
          value: header.value,
        };
        continue;
      }

      mergedHeaders.push(header);
    }

    return [
      {
        source: "/:path*",
        headers: mergedHeaders,
      },
      {
        source: "/ads.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=3600" },
        ],
      },
      {
        source: "/robots.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/og/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/site.webmanifest",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
  async redirects() {
    const domainRedirects =
      process.env.VERCEL_ENV === "production"
        ? PRODUCTION_REDIRECT_HOSTS.map((host) => ({
            source: "/:path*",
            has: [{ type: "host" as const, value: host }],
            destination: `${PRIMARY_SITE_URL}/:path*`,
            statusCode: 308 as const,
          }))
        : [];

    return [
      ...domainRedirects,
      { source: "/en/hakkinda", destination: "/en/about", permanent: true },
      { source: "/en/gizlilik", destination: "/en/privacy", permanent: true },
      { source: "/en/cerez-politikasi", destination: "/en/cookies", permanent: true },
      { source: "/en/kullanim-sartlari", destination: "/en/terms", permanent: true },
      { source: "/en/iletisim", destination: "/en/contact", permanent: true },
      { source: "/tr/about", destination: "/tr/hakkinda", permanent: true },
      { source: "/tr/privacy", destination: "/tr/gizlilik", permanent: true },
      { source: "/tr/cookies", destination: "/tr/cerez-politikasi", permanent: true },
      { source: "/tr/terms", destination: "/tr/kullanim-sartlari", permanent: true },
      { source: "/tr/contact", destination: "/tr/iletisim", permanent: true },
      { source: "/reference", destination: "/tr/referans", permanent: true },
      { source: "/tr/reference", destination: "/tr/referans", permanent: true },
      { source: "/en/referans", destination: "/en/reference", permanent: true },
      { source: "/guides/darcy-weisbach-ve-surtunme-faktoru-rehberi", destination: "/tr/blog/darcy-weisbach-boru-basinc-kaybi", permanent: true },
      { source: "/tr/guides/darcy-weisbach-ve-surtunme-faktoru-rehberi", destination: "/tr/blog/darcy-weisbach-boru-basinc-kaybi", permanent: true },
      { source: "/en/guides/darcy-weisbach-ve-surtunme-faktoru-rehberi", destination: "/en/blog/darcy-weisbach-pipe-pressure-loss", permanent: true },
      { source: "/guides/boru-capi-seciminde-hiz-ve-basinc-dengesi", destination: "/tr/blog/boru-capi-seciminde-hiz-ve-basinc-dengesi", permanent: true },
      { source: "/tr/guides/boru-capi-seciminde-hiz-ve-basinc-dengesi", destination: "/tr/blog/boru-capi-seciminde-hiz-ve-basinc-dengesi", permanent: true },
      { source: "/en/guides/boru-capi-seciminde-hiz-ve-basinc-dengesi", destination: "/en/blog/pipe-sizing-velocity-pressure-balance", permanent: true },
      { source: "/support", destination: "/tr/iletisim", permanent: true },
      { source: "/tr/support", destination: "/tr/iletisim", permanent: true },
      { source: "/en/support", destination: "/en/contact", permanent: true },
      { source: "/faq", destination: "/tr/sss", permanent: true },
      { source: "/sss", destination: "/tr/sss", permanent: true },
      { source: "/tr/faq", destination: "/tr/sss", permanent: true },
      { source: "/en/sss", destination: "/en/faq", permanent: true },
      { source: "/community", destination: "/tr/sss", permanent: true },
      { source: "/community/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/tr/community", destination: "/tr/sss", permanent: true },
      { source: "/tr/community/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/en/community", destination: "/en/faq", permanent: true },
      { source: "/en/community/:slug*", destination: "/en/faq", permanent: true },
      { source: "/topluluk", destination: "/tr/sss", permanent: true },
      { source: "/topluluk/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/tr/topluluk", destination: "/tr/sss", permanent: true },
      { source: "/tr/topluluk/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/en/topluluk", destination: "/en/faq", permanent: true },
      { source: "/en/topluluk/:slug*", destination: "/en/faq", permanent: true },
      { source: "/forum", destination: "/tr/sss", permanent: true },
      { source: "/forum/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/tr/forum", destination: "/tr/sss", permanent: true },
      { source: "/tr/forum/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/en/forum", destination: "/en/faq", permanent: true },
      { source: "/en/forum/:slug*", destination: "/en/faq", permanent: true },
      { source: "/qa", destination: "/tr/sss", permanent: true },
      { source: "/qa/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/tr/qa", destination: "/tr/sss", permanent: true },
      { source: "/tr/qa/:slug*", destination: "/tr/sss", permanent: true },
      { source: "/en/qa/:slug*", destination: "/en/faq", permanent: true },
      { source: "/en/qa", destination: "/en/faq", permanent: true },
      { source: "/pricing", destination: "/tr/tools", permanent: true },
      { source: "/tr/pricing", destination: "/tr/tools", permanent: true },
      { source: "/en/pricing", destination: "/en/tools", permanent: true },
      { source: "/premium", destination: "/tr/tools", permanent: true },
      { source: "/tr/premium", destination: "/tr/tools", permanent: true },
      { source: "/en/premium", destination: "/en/tools", permanent: true },
      { source: "/tr/sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/en/sitemap.xml", destination: "/sitemap.xml", permanent: true },
      { source: "/feed.xml", destination: "/changelog/feed.xml", permanent: true },
      { source: "/logo.png", destination: "/images/logo.png", permanent: true },
      { source: "/tools/gear-module", destination: "/tr/tools/gear-design/calculators/module-calculator", permanent: true },
      { source: "/tr/tools/gear-module", destination: "/tr/tools/gear-design/calculators/module-calculator", permanent: true },
      { source: "/en/tools/gear-module", destination: "/en/tools/gear-design/calculators/module-calculator", permanent: true },
      { source: "/tools/bolt-size-torque", destination: "/tr/tools/bolt-calculator", permanent: true },
      { source: "/tr/tools/bolt-size-torque", destination: "/tr/tools/bolt-calculator", permanent: true },
      { source: "/en/tools/bolt-size-torque", destination: "/en/tools/bolt-calculator", permanent: true },
      { source: "/yazar", destination: "/tr/hakkinda", permanent: true },
      { source: "/yazar/:slug*", destination: "/tr/hakkinda", permanent: true },
      { source: "/tr/yazar", destination: "/tr/hakkinda", permanent: true },
      { source: "/tr/yazar/:slug*", destination: "/tr/hakkinda", permanent: true },
      { source: "/author", destination: "/tr/hakkinda", permanent: true },
      { source: "/author/:slug*", destination: "/tr/hakkinda", permanent: true },
      { source: "/tr/author", destination: "/tr/hakkinda", permanent: true },
      { source: "/tr/author/:slug*", destination: "/tr/hakkinda", permanent: true },
      { source: "/en/yazar", destination: "/en/about", permanent: true },
      { source: "/en/yazar/:slug*", destination: "/en/about", permanent: true },
      { source: "/en/author", destination: "/en/about", permanent: true },
      { source: "/en/author/:slug*", destination: "/en/about", permanent: true },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
