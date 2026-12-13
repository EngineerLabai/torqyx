import { ORGANIZATION_DESCRIPTION } from "@/config/brand";
import { VERIFIED_TEST_COUNT } from "@/config/metrics";
import { REFERENCE_TABLE_METADATA } from "@/data/reference-tables-meta";
import { buildSitemapEntries } from "@/lib/sitemap-entries";
import { getToolCopy, toolCatalog } from "@/tools/_shared/catalog";
import { getIndexableContentList } from "@/utils/content";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";
import { SITE_URL } from "@/utils/seo";

const MAX_EN_CALCULATORS = 15;
const MAX_EN_GUIDES = 10;
const MAX_TR_LINKS = 15;

const oneLine = (value: string) => value.replace(/\s+/g, " ").trim();

const toAbsoluteSitemapUrl = (path: string, locale: Locale, sitemapUrls: Set<string>): string | null => {
  const url = new URL(withLocalePrefix(path, locale), SITE_URL).toString();
  return sitemapUrls.has(url) ? url : null;
};

const ABOUT_PAGES = [
  {
    path: "/hakkinda",
    title: { tr: "Hakkında", en: "About TORQYX" },
    description: {
      tr: `TORQYX makine mühendisliği hesaplama yaklaşımı, kod tabanındaki ${VERIFIED_TEST_COUNT} otomatik test ve standart kaynakları.`,
      en: `TORQYX mechanical engineering calculation approach, ${VERIFIED_TEST_COUNT} automated unit tests in the codebase, standard references, and application boundaries.`,
    },
  },
  {
    path: "/metodoloji",
    title: { tr: "Hesaplama Metodolojisi", en: "Calculation Methodology & Validation" },
    description: {
      tr: `Formül kaynakları, standart referansları, kod tabanındaki ${VERIFIED_TEST_COUNT} otomatik test ve hata inceleme süreci.`,
      en: `TORQYX engineering calculation approach: formula sources, standard references, ${VERIFIED_TEST_COUNT} automated tests in the codebase, and bug report handling.`,
    },
  },
  {
    path: "/editoryal-politika",
    title: { tr: "Editoryal Politika", en: "Editorial Policy" },
    description: {
      tr: `TORQYX içerik ilkeleri, hesaplama metodolojisi ve ${VERIFIED_TEST_COUNT} otomatik test kapsamı hakkında editoryal politika.`,
      en: `TORQYX editorial standards, calculation methodology, reference sources, and ${VERIFIED_TEST_COUNT} automated test coverage policy.`,
    },
  },
  {
    path: "/iletisim",
    title: { tr: "İletişim", en: "Contact Us" },
    description: {
      tr: "Teknik hesaplama soruları, standart uyumluluğu, özellik önerileri ve hata bildirimleri için iletişim.",
      en: "Get in touch for technical calculation inquiries, standard compliance questions, feature requests, or bug reports.",
    },
  },
] as const;

export async function buildLlmsTxt(): Promise<string> {
  const [sitemapEntries, enGuides] = await Promise.all([
    buildSitemapEntries(),
    getIndexableContentList("guides", { locale: "en" }),
  ]);
  const sitemapUrls = new Set(sitemapEntries.map((entry) => entry.url));

  const orderedCalculators = [...toolCatalog]
    .filter((tool) => tool.type === "calculator" && tool.href.startsWith("/tools/"))
    .sort((a, b) => Number(Boolean(b.hasAutomatedTests)) - Number(Boolean(a.hasAutomatedTests)));

  const calculatorLines: string[] = [];
  for (const tool of orderedCalculators) {
    if (calculatorLines.length >= MAX_EN_CALCULATORS) break;
    const url = toAbsoluteSitemapUrl(tool.href, "en", sitemapUrls);
    if (!url) continue;
    const copy = getToolCopy(tool, "en");
    const desc = oneLine(copy.seoDescription || copy.description);
    calculatorLines.push(`- [${oneLine(copy.title)}](${url}): ${desc}`);
  }

  const guideLines: string[] = [];
  for (const guide of enGuides) {
    if (guideLines.length >= MAX_EN_GUIDES) break;
    const url = toAbsoluteSitemapUrl(`/guides/${guide.slug}`, "en", sitemapUrls);
    if (!url) continue;
    const desc = oneLine(guide.seoDescription || guide.description);
    guideLines.push(`- [${oneLine(guide.title)}](${url}): ${desc}`);
  }

  const referenceLines: string[] = [];
  for (const table of REFERENCE_TABLE_METADATA) {
    const url = toAbsoluteSitemapUrl(table.path, "en", sitemapUrls);
    if (!url) continue;
    referenceLines.push(`- [${table.title.en}](${url}): ${oneLine(table.description.en)}`);
  }

  const aboutLines: string[] = [];
  for (const page of ABOUT_PAGES) {
    const url = toAbsoluteSitemapUrl(page.path, "en", sitemapUrls);
    if (!url) continue;
    aboutLines.push(`- [${page.title.en}](${url}): ${oneLine(page.description.en)}`);
  }

  const trLines: string[] = [];
  for (const page of ABOUT_PAGES) {
    if (trLines.length >= MAX_TR_LINKS) break;
    const url = toAbsoluteSitemapUrl(page.path, "tr", sitemapUrls);
    if (!url) continue;
    trLines.push(`- [${page.title.tr}](${url}): ${oneLine(page.description.tr)}`);
  }
  for (const table of REFERENCE_TABLE_METADATA) {
    if (trLines.length >= MAX_TR_LINKS) break;
    const url = toAbsoluteSitemapUrl(table.path, "tr", sitemapUrls);
    if (!url) continue;
    trLines.push(`- [${table.title.tr}](${url}): ${oneLine(table.description.tr)}`);
  }
  for (const tool of orderedCalculators) {
    if (trLines.length >= MAX_TR_LINKS) break;
    const url = toAbsoluteSitemapUrl(tool.href, "tr", sitemapUrls);
    if (!url) continue;
    const copy = getToolCopy(tool, "tr");
    const desc = oneLine(copy.seoDescription || copy.description);
    trLines.push(`- [${oneLine(copy.title)}](${url}): ${desc}`);
  }

  const sections: string[] = [
    "# TORQYX",
    "",
    `> ${ORGANIZATION_DESCRIPTION.en}`,
    "",
    "TORQYX is a bilingual mechanical engineering platform with Turkish (default, /tr) and English (/en) editions. All calculators are free to use and run deterministic engineering formulas directly in the browser.",
    "",
    "## Calculators",
    "",
    ...calculatorLines,
    "",
    "## Guides",
    "",
    ...guideLines,
    "",
    "## Reference tables",
    "",
    ...referenceLines,
    "",
    "## About",
    "",
    ...aboutLines,
    "",
    "## Türkçe",
    "",
    ...trLines,
  ];

  return `${sections.join("\n")}\n`;
}
