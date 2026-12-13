import { describe, expect, it, vi } from "vitest";
import { buildSitemapEntries, buildSitemapXml } from "@/lib/sitemap-entries";
import { GET as getSitemapIndex } from "@/app/sitemap.xml/route";
import { GET as getTrSitemap } from "@/app/sitemap-tr.xml/route";
import { GET as getEnSitemap } from "@/app/sitemap-en.xml/route";
import { getRobotsConfig } from "@/lib/robots";

vi.mock("server-only", () => ({}));

describe("locale-split sitemaps", () => {
  it("separates TR and EN URLs into sitemap-tr.xml and sitemap-en.xml cleanly", async () => {
    const [allEntries, trEntries, enEntries] = await Promise.all([
      buildSitemapEntries(),
      buildSitemapEntries("tr"),
      buildSitemapEntries("en"),
    ]);

    expect(trEntries.length).toBeGreaterThan(0);
    expect(enEntries.length).toBeGreaterThan(0);
    expect(trEntries.length + enEntries.length).toBe(allEntries.length);

    for (const entry of trEntries) {
      expect(new URL(entry.url).pathname.startsWith("/tr")).toBe(true);
    }
    for (const entry of enEntries) {
      expect(new URL(entry.url).pathname.startsWith("/en")).toBe(true);
    }

    const trXml = buildSitemapXml(trEntries);
    expect(trXml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(trXml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(trXml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
    expect(trXml).toContain('hreflang="tr"');
  }, 30000);

  it("serves valid XML responses from /sitemap-tr.xml and /sitemap-en.xml route handlers", async () => {
    const [indexRes, trRes, enRes, robotsConfig] = await Promise.all([
      getSitemapIndex(),
      getTrSitemap(),
      getEnSitemap(),
      Promise.resolve(getRobotsConfig()),
    ]);

    expect(indexRes.headers.get("Content-Type")).toContain("application/xml");
    const indexBody = await indexRes.text();
    expect(indexBody).toContain("<sitemapindex");
    expect(indexBody).toContain("https://torqyx.com/sitemap-tr.xml");
    expect(indexBody).toContain("https://torqyx.com/sitemap-en.xml");

    expect(trRes.headers.get("Content-Type")).toContain("application/xml");
    expect(enRes.headers.get("Content-Type")).toContain("application/xml");

    const trBody = await trRes.text();
    const enBody = await enRes.text();
    expect(trBody).toContain("https://torqyx.com/tr/");
    expect(trBody).not.toContain("<loc>https://torqyx.com/en/");
    expect(enBody).toContain("https://torqyx.com/en/");
    expect(enBody).not.toContain("<loc>https://torqyx.com/tr/");

    expect(Array.isArray(robotsConfig.sitemap)).toBe(true);
    const sitemaps = robotsConfig.sitemap as string[];
    expect(sitemaps.some((url) => url.endsWith("/sitemap.xml"))).toBe(true);
    expect(sitemaps.some((url) => url.endsWith("/sitemap-tr.xml"))).toBe(true);
    expect(sitemaps.some((url) => url.endsWith("/sitemap-en.xml"))).toBe(true);
  }, 30000);
});
