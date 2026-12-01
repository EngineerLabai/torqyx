import { buildSitemapEntries, buildSitemapXml } from "@/lib/sitemap-entries";

export const dynamic = "force-static";

export async function GET() {
  const entries = await buildSitemapEntries("tr");
  const xml = buildSitemapXml(entries);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
