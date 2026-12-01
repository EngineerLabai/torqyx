import type { MetadataRoute } from "next";
import { IS_INDEXING_ENABLED, SITE_URL, buildCanonical } from "@/utils/seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  if (!IS_INDEXING_ENABLED) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
      sitemap: buildCanonical("/sitemap.xml") ?? "/sitemap.xml",
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/dashboard",
          "/login",
          "/saved-calculations",
          "/health",
          // Material detail pages are NOINDEX_FOLLOW_ROBOTS — block to prevent Soft 404 in GSC
          "/tr/materials/",
          "/en/materials/",
        ],
      },
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
      },
      {
        userAgent: "Google-adstxt",
        allow: ["/", "/ads.txt"],
      },
    ],
    sitemap: [
      buildCanonical("/sitemap.xml") ?? "/sitemap.xml",
      buildCanonical("/sitemap-tr.xml") ?? "/sitemap-tr.xml",
      buildCanonical("/sitemap-en.xml") ?? "/sitemap-en.xml",
    ],
  };
}
