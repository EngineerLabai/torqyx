import type { MetadataRoute } from "next";
import { getIndexableContentList } from "@/utils/content";
import { getReferenceTableDates, type ReferenceTableMeta } from "@/data/reference-tables-meta";
import { getToolLastUpdated } from "@/data/tool-documentation";
import { toolCatalog } from "@/tools/_shared/catalog";
import { standardsManifest } from "@/data/standards";
import { materials } from "@/src/data/materials";
import { getToolGuideBySlug } from "@/lib/tool-guides";
import { withLocalePrefix } from "@/utils/locale-path";
import { SITE_URL, buildLanguageAlternates } from "@/utils/seo";
import { getCategoryIndex, getTagIndex } from "@/utils/taxonomy";
import { getToolIndexReadyLocales } from "@/utils/tool-content-readiness";
import { isMaterialIndexable } from "@/utils/material-indexing";
import { INDEXING_CONFIG, MATERIALS_LIST_INDEXABLE, isStandardsPageIndexable } from "@/config/indexing";

const resolveUrl = (path: string) => new URL(path, SITE_URL).toString();
export const SITEMAP_LOCALES = ["tr", "en"] as const;
export type SitemapLocale = (typeof SITEMAP_LOCALES)[number];

const baseStaticPaths = [
  "/tools",
  "/tools/power-drives",
  "/tools/fasteners-strength",
  "/tools/fluids-heat",
  "/tools/manufacturing-tolerance",
  "/tools/utilities",
  "/blog",
  "/guides",
  "/glossary",
  "/faq",
  "/iletisim",
  "/gizlilik",
  "/cerez-politikasi",
  "/kullanim-sartlari",
  "/hakkinda",
  "/metodoloji",
  "/editoryal-politika",
  "/sorumluluk-reddi",
  "/reference/civata-sikma-torku-tablosu",
  "/reference/kama-olculeri-ve-tolerans-tablosu",
  "/reference/celik-mekanik-ozellikleri-tablosu",
  "/reference/metrik-dis-olculeri-tablosu",
  "/reference/iso-vg-viskozite-siniflari-tablosu",
] as const;

const staticPaths = [
  ...baseStaticPaths,
  ...(INDEXING_CONFIG.showSalesPolicy ? ["/satis-iade-teslimat"] : []),
  ...(INDEXING_CONFIG.indexStandards ? ["/standards"] : []),
  ...(INDEXING_CONFIG.indexProjectHub
    ? [
        "/project-hub",
        "/project-hub/devreye-alma",
        "/project-hub/part-tracking",
        "/project-hub/project-tools",
        "/project-hub/rfq",
      ]
    : []),
  ...(INDEXING_CONFIG.indexQualityTools
    ? [
        "/quality-tools",
        "/quality-tools/5n1k",
        "/quality-tools/5why",
        "/quality-tools/8d",
        "/quality-tools/kaizen",
        "/quality-tools/poka-yoke",
      ]
    : []),
  ...(INDEXING_CONFIG.indexFixtureTools
    ? [
        "/fixture-tools",
        "/fixture-tools/locating",
        "/fixture-tools/clamping",
        "/fixture-tools/base-plate",
      ]
    : []),
];

const NOINDEX_TOOL_HREFS = new Set(["/tools/gear-design/simulations"]);

const toolRoutes = Array.from(
  new Map(
    toolCatalog
      .filter((tool) => tool.href.startsWith("/tools/") && !NOINDEX_TOOL_HREFS.has(tool.href))
      .map((tool) => [tool.href, tool]),
  ).values(),
);

const toOptionalDate = (value?: string) => {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

const buildSitemapLanguageAlternates = (path: string, supportedLocales: readonly SitemapLocale[]) => {
  const allAlternates = buildLanguageAlternates(path);
  const languages: Record<string, string> = {};

  supportedLocales.forEach((locale) => {
    languages[locale] = allAlternates[locale];
  });

  const defaultLocale = supportedLocales.includes("tr") ? "tr" : supportedLocales[0];
  if (defaultLocale) {
    languages["x-default"] = allAlternates[defaultLocale];
  }

  return languages;
};

export async function buildSitemapEntries(localeFilter?: SitemapLocale): Promise<MetadataRoute.Sitemap> {
  const localizedContent = await Promise.all(
    SITEMAP_LOCALES.map(async (locale) => {
      const [blog, guides, glossary, tags, categories] = await Promise.all([
        getIndexableContentList("blog", { locale }),
        getIndexableContentList("guides", { locale }),
        getIndexableContentList("glossary", { locale }),
        getTagIndex(locale),
        getCategoryIndex(locale),
      ]);

      return { locale, blog, guides, glossary, tags, categories };
    }),
  );
  const toolGuides = await Promise.all(
    toolRoutes.flatMap((tool) =>
      SITEMAP_LOCALES.map(async (locale) => ({
        locale,
        path: tool.href,
        guide: await getToolGuideBySlug({
          slug: tool.href.replace(/^\/tools\//u, ""),
          locale,
        }),
      })),
    ),
  );
  const supportedLocalesFor = (
    predicate: (content: (typeof localizedContent)[number]) => boolean,
  ): SitemapLocale[] => localizedContent.filter(predicate).map((content) => content.locale);

  const entries: MetadataRoute.Sitemap = [];
  const seen = new Set<string>();
  const addEntry = (
    path: string,
    locale: SitemapLocale,
    options?: {
      lastModified?: Date;
      changeFrequency?: MetadataRoute.Sitemap[number]["changeFrequency"];
      priority?: number;
      supportedLocales?: readonly SitemapLocale[];
    },
  ) => {
    if (localeFilter && locale !== localeFilter) return;
    const key = `${locale}:${path}`;
    if (seen.has(key)) return;
    seen.add(key);

    const entry: MetadataRoute.Sitemap[number] = {
      url: resolveUrl(withLocalePrefix(path, locale)),
      changeFrequency: options?.changeFrequency ?? "weekly",
      priority: options?.priority ?? 0.8,
      alternates: {
        languages: buildSitemapLanguageAlternates(path, options?.supportedLocales ?? SITEMAP_LOCALES),
      },
    };

    if (options?.lastModified) {
      entry.lastModified = options.lastModified;
    }

    entries.push(entry);
  };

  staticPaths.forEach((path) => {
    const refDates = path.startsWith("/reference/")
      ? getReferenceTableDates(path as ReferenceTableMeta["path"])
      : null;
    const refLastModified = toOptionalDate(refDates?.dateModified);
    SITEMAP_LOCALES.forEach((locale) => {
      const localeContent = localizedContent.find((content) => content.locale === locale);
      if (path === "/glossary" && (localeContent?.glossary.length ?? 0) < 3) return;
      const supportedLocales =
        path === "/glossary"
          ? localizedContent
              .filter((content) => content.glossary.length >= 3)
              .map((content) => content.locale)
          : undefined;
      addEntry(path, locale, {
        supportedLocales,
        ...(refLastModified ? { lastModified: refLastModified } : {}),
      });
    });
  });

  if (MATERIALS_LIST_INDEXABLE) {
    SITEMAP_LOCALES.forEach((locale) => {
      addEntry("/materials", locale, {
        changeFrequency: "weekly",
        priority: 0.75,
      });
    });
  }

  if (INDEXING_CONFIG.indexMaterialDetails) {
    materials.forEach((material) => {
      const indexableLocales = SITEMAP_LOCALES.filter((locale) => isMaterialIndexable(material, locale));
      indexableLocales.forEach((locale) => {
        addEntry(`/materials/${material.id}`, locale, {
          supportedLocales: indexableLocales,
          changeFrequency: "monthly",
          priority: 0.65,
        });
      });
    });
  }

  SITEMAP_LOCALES.forEach((locale) => {
    addEntry("/changelog", locale, {
      changeFrequency: "weekly",
      priority: 0.8,
    });
  });

  for (const { locale, blog, guides, glossary } of localizedContent) {
    blog.forEach((post) => {
      addEntry(`/blog/${post.slug}`, locale, {
        lastModified: toOptionalDate(post.dateModified ?? post.date),
        changeFrequency: "weekly",
        priority: 0.7,
        supportedLocales: supportedLocalesFor((content) =>
          content.blog.some((candidate) => candidate.slug === post.slug),
        ),
      });
    });

    guides.forEach((guide) => {
      addEntry(`/guides/${guide.slug}`, locale, {
        lastModified: toOptionalDate(guide.dateModified ?? guide.date),
        changeFrequency: "monthly",
        priority: 0.75,
        supportedLocales: supportedLocalesFor((content) =>
          content.guides.some((candidate) => candidate.slug === guide.slug),
        ),
      });
    });

    glossary.forEach((term) => {
      addEntry(`/glossary/${term.slug}`, locale, {
        lastModified: toOptionalDate(term.dateModified ?? term.date),
        changeFrequency: "monthly",
        priority: 0.7,
        supportedLocales: supportedLocalesFor((content) =>
          content.glossary.some((candidate) => candidate.slug === term.slug),
        ),
      });
    });

    // Tag and category archive pages are noindex: excluded from sitemap.

    for (const tool of toolRoutes) {
      const path = tool.href;
      const lastModified = toOptionalDate(tool.lastUpdated ?? getToolLastUpdated(tool.id));
      const supportedToolLocales = getToolIndexReadyLocales(tool.id);
      if (!supportedToolLocales.includes(locale)) continue;
      addEntry(path, locale, {
        lastModified,
        changeFrequency: "monthly",
        priority: 0.9,
        supportedLocales: supportedToolLocales,
      });
      const guide = toolGuides.find((candidate) => candidate.path === path && candidate.locale === locale)?.guide;
      if (guide?.source === "file") {
        const supportedGuideLocales = toolGuides
          .filter((candidate) => candidate.path === path && candidate.guide?.source === "file")
          .map((candidate) => candidate.locale);
        addEntry(`${path}/guide`, locale, {
          lastModified,
          changeFrequency: "monthly",
          priority: 0.8,
          supportedLocales: supportedGuideLocales,
        });
      }
    }

    toolCatalog
      .map((tool) => tool.href)
      .filter((href) => !href.startsWith("/tools/"))
      .forEach((href) => {
        addEntry(href, locale, {
          changeFrequency: "weekly",
          priority: href === "/reference" ? 0.85 : 0.75,
        });
      });

    if (locale === "tr") {
      addEntry("/", locale, {
        changeFrequency: "weekly",
        priority: 1.0,
      });
    } else {
      addEntry("/", locale, {
        changeFrequency: "weekly",
        priority: 0.95,
      });
    }

    standardsManifest.categories.forEach((category) => {
      if (!isStandardsPageIndexable(category.slug)) return;
      addEntry(`/standards/${category.slug}`, locale, {
        changeFrequency: "monthly",
        priority: 0.65,
      });
    });
  }

  return entries;
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export function buildSitemapXml(entries: MetadataRoute.Sitemap): string {
  const rows = entries.map((entry) => {
    const parts: string[] = [`    <loc>${escapeXml(entry.url)}</loc>`];
    const languages = entry.alternates?.languages;
    if (languages) {
      for (const [lang, href] of Object.entries(languages)) {
        if (href) {
          parts.push(
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(String(href))}" />`,
          );
        }
      }
    }
    if (entry.lastModified) {
      const iso =
        entry.lastModified instanceof Date
          ? entry.lastModified.toISOString()
          : new Date(entry.lastModified).toISOString();
      parts.push(`    <lastmod>${escapeXml(iso)}</lastmod>`);
    }
    if (entry.changeFrequency) {
      parts.push(`    <changefreq>${escapeXml(entry.changeFrequency)}</changefreq>`);
    }
    if (entry.priority !== undefined) {
      parts.push(`    <priority>${String(entry.priority)}</priority>`);
    }
    return `  <url>\n${parts.join("\n")}\n  </url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...rows,
    "</urlset>",
    "",
  ].join("\n");
}
