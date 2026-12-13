import { beforeAll, describe, expect, it, vi } from "vitest";
import type { MetadataRoute } from "next";

vi.mock("server-only", () => ({}));

let entries: MetadataRoute.Sitemap;

beforeAll(async () => {
  const { buildSitemapEntries } = await import("@/lib/sitemap-entries");
  entries = await buildSitemapEntries();
}, 30000);

describe("sitemap indexability policy", () => {
  it("excludes English tool routes that are not content-ready", () => {
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    expect(paths).toContain("/tr/tools/gear-design");
    expect(paths).toContain("/en/tools/gear-design");
    expect(paths).not.toContain("/tr/tools/gear-design/simulations");
    expect(paths).not.toContain("/en/tools/gear-design/simulations");
    expect(paths).toContain("/en/tools/bearing-life");
    expect(paths).not.toContain("/tr/materials");
    expect(paths).not.toContain("/en/materials");
    expect(paths).toContain("/tr/standards/threads");
    expect(paths).toContain("/en/standards/threads");
    expect(paths).not.toContain("/tr/standards/fits");
    expect(paths).not.toContain("/en/standards/fits");
    expect(paths).not.toContain("/tr/standards/fluids");
    expect(paths).not.toContain("/en/standards/fluids");
    expect(paths).not.toContain("/tr/standards/materials");
    expect(paths).not.toContain("/en/standards/materials");
    expect(paths).not.toContain("/tr/materials/s235jr");
    expect(paths).not.toContain("/en/materials/s235jr");
  });

  it("excludes local user project records and publishes paired TR/EN changelog URLs", () => {
    const paths = entries.map((entry) => new URL(entry.url).pathname);

    expect(paths).not.toContain("/tr/projects");
    expect(paths).not.toContain("/en/projects");
    expect(paths.filter((path) => path.endsWith("/changelog"))).toEqual(["/tr/changelog", "/en/changelog"]);

    const expectedChangelogLanguages = {
      tr: "https://torqyx.com/tr/changelog",
      en: "https://torqyx.com/en/changelog",
      "x-default": "https://torqyx.com/tr/changelog",
    };

    const trChangelog = entries.find((entry) => new URL(entry.url).pathname === "/tr/changelog");
    const enChangelog = entries.find((entry) => new URL(entry.url).pathname === "/en/changelog");
    expect(trChangelog?.alternates?.languages).toEqual(expectedChangelogLanguages);
    expect(enChangelog?.alternates?.languages).toEqual(expectedChangelogLanguages);
  });

  it("emits only hreflang targets that are also canonical sitemap URLs", () => {
    const sitemapUrls = new Set(entries.map((entry) => entry.url));

    for (const entry of entries) {
      for (const alternate of Object.values(entry.alternates?.languages ?? {})) {
        expect(sitemapUrls.has(String(alternate)), `${entry.url} -> ${String(alternate)}`).toBe(true);
      }
    }
  });

  it("contains no duplicate canonical URLs", () => {
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("taxonomy quality gate", () => {
  it("keeps only tags and categories backed by visible indexable content or a tool", async () => {
    const [
      { getIndexableContentList },
      { getCategoryIndex, getTagIndex, matchesSlug },
      { toolCatalog },
    ] =
      await Promise.all([
        import("@/utils/content"),
        import("@/utils/taxonomy"),
        import("@/tools/_shared/catalog"),
      ]);

    for (const locale of ["tr", "en"] as const) {
      const [blog, guides, glossary, tags, categories] = await Promise.all([
        getIndexableContentList("blog", { locale }),
        getIndexableContentList("guides", { locale }),
        getIndexableContentList("glossary", { locale }),
        getTagIndex(locale),
        getCategoryIndex(locale),
      ]);
      const content = [...blog, ...guides, ...glossary];

      for (const tag of tags) {
        const hasContent = content.some((item) => item.tags.some((value) => matchesSlug(value, tag.slug)));
        const hasTool = toolCatalog.some((tool) =>
          (tool.tags ?? []).some((value) => matchesSlug(value, tag.slug)),
        );
        expect(hasContent || hasTool, `${locale} tag ${tag.slug}`).toBe(true);
      }

      for (const category of categories) {
        const hasContent = content.some((item) => matchesSlug(item.category, category.slug));
        const hasTool = toolCatalog.some(
          (tool) => Boolean(tool.category) && matchesSlug(tool.category ?? "", category.slug),
        );
        expect(hasContent || hasTool, `${locale} category ${category.slug}`).toBe(true);
      }

      const sitemapPaths = entries
        .map((entry) => new URL(entry.url).pathname)
        .filter((path) => path.startsWith(`/${locale}/`));
      // Tag and category archive pages are globally noindex — none should appear in sitemap.
      for (const tag of tags) {
        expect(sitemapPaths.includes(`/${locale}/tags/${tag.slug}`), `${locale} tag ${tag.slug} must be absent`).toBe(false);
      }
      for (const category of categories) {
        expect(sitemapPaths.includes(`/${locale}/categories/${category.slug}`), `${locale} category ${category.slug} must be absent`).toBe(false);
      }
    }
  });

  it("includes enriched EN glossary terms in the sitemap", async () => {
    const [{ getContentBySlug }] = await Promise.all([
      import("@/utils/content"),
    ]);
    const datum = await getContentBySlug("glossary", "datum", { locale: "en", includeDrafts: false });
    const sitemapPaths = entries.map((entry) => new URL(entry.url).pathname);

    // datum.en.mdx is fully enriched (≥300 words, no boilerplate markers) → must appear in sitemap.
    expect(datum).toBeTruthy();
    expect(sitemapPaths).toContain("/en/glossary/datum");
    expect(sitemapPaths).toContain("/en/glossary");
  });
});
