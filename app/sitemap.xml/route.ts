import { buildCanonical } from "@/utils/seo";

export const dynamic = "force-static";

const SITEMAP_PATHS = ["/sitemap-tr.xml", "/sitemap-en.xml"] as const;

export function buildSitemapIndexXml(): string {
  const rows = SITEMAP_PATHS.map((path) => {
    const loc = buildCanonical(path) ?? path;
    return `  <sitemap>\n    <loc>${loc}</loc>\n  </sitemap>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    "</sitemapindex>",
    "",
  ].join("\n");
}

export async function GET() {
  const xml = buildSitemapIndexXml();
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
