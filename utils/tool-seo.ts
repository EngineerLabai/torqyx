import type { Metadata } from "next";
import { getAuthorJsonLdRef, getPublisherJsonLdRef } from "@/config/author";
import type { WebApplicationSchemaInput } from "@/types/structured-data";
import type { Locale } from "@/utils/locale";
import { getBrandCopy } from "@/config/brand";
import { NOINDEX_FOLLOW_ROBOTS, buildPageMetadata } from "@/utils/metadata";
import { buildLocalizedCanonical, CANONICAL_SITE_URL, SITE_URL } from "@/utils/seo";
import { getToolIndexReadyLocales, isToolLocaleIndexReady } from "@/utils/tool-content-readiness";
import { buildLocalizedToolFeatureList } from "@/utils/tool-feature-list";
import { getToolCopy, toolCatalog, type ToolCatalogItem } from "@/tools/_shared/catalog";

const normalize = (value: string) => value.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");

type ToolSeoPayload = {
  tool: ToolCatalogItem | null;
  title: string;
  seoTitle?: string;
  description: string;
  seoDescription?: string;
  path: string;
  canonical: string | undefined;
  featureList?: string[];
};

const resolveTool = (toolKey: string): { tool: ToolCatalogItem | null; path: string } => {
  const normalized = normalize(toolKey);
  const candidates = [
    normalized.startsWith("tools/") ? `/${normalized}` : `/tools/${normalized}`,
    `/${normalized}`,
  ];

  const tool =
    toolCatalog.find((item) => item.id === normalized) ??
    toolCatalog.find((item) => candidates.includes(item.href)) ??
    toolCatalog.find((item) => normalize(item.href) === normalized) ??
    null;

  const path = tool?.href ?? candidates[0];

  return { tool, path };
};

const buildSeoDescription = (
  tool: ToolCatalogItem | null,
  description: string,
  brandTagline: string,
) => {
  if (!tool) return brandTagline;
  return description.replace(/\s+/g, " ").trim();
};

export const buildToolSeo = (toolKey: string, locale: Locale): ToolSeoPayload => {
  const { tool, path } = resolveTool(toolKey);
  const brand = getBrandCopy(locale);

  const toolCopy = tool ? getToolCopy(tool, locale) : null;
  const seoTitle = toolCopy?.seoTitle?.trim() || undefined;
  const title = seoTitle ?? toolCopy?.title ?? brand.siteName;
  const description = buildSeoDescription(tool, toolCopy?.description ?? brand.tagline, brand.tagline);
  const seoDescription = toolCopy?.seoDescription?.trim() || undefined;
  const canonical = buildLocalizedCanonical(path, locale);

  const featureList = buildLocalizedToolFeatureList(tool, locale);

  return {
    tool,
    title,
    seoTitle,
    description,
    seoDescription,
    path,
    canonical,
    ...(featureList ? { featureList } : {}),
  };
};

export const buildToolMetadata = (toolKey: string, locale: Locale): Metadata => {
  const seo = buildToolSeo(toolKey, locale);
  const canonicalUrl = seo.canonical ?? new URL(seo.path, CANONICAL_SITE_URL).toString();

  const readyLocales = seo.tool ? getToolIndexReadyLocales(seo.tool.id) : (["tr", "en"] as const);
  const hasBothIndexReady = readyLocales.includes("tr") && readyLocales.includes("en");

  return buildPageMetadata({
    title: seo.title,
    seoTitle: seo.seoTitle,
    description: seo.description,
    seoDescription: seo.seoDescription,
    path: seo.path,
    locale,
    openGraph: {
      url: canonicalUrl,
    },
    robots: seo.tool && !isToolLocaleIndexReady(seo.tool.id, locale) ? NOINDEX_FOLLOW_ROBOTS : undefined,
    alternatesLanguages: hasBothIndexReady ? undefined : null,
  });
};

export const buildToolJsonLd = (toolKey: string, locale: Locale): WebApplicationSchemaInput => {
  const seo = buildToolSeo(toolKey, locale);
  const toolCopy = seo.tool ? getToolCopy(seo.tool, locale) : null;

  return {
    name: toolCopy?.title ?? seo.title,
    description: seo.description,
    url: seo.canonical ?? new URL(seo.path, SITE_URL).toString(),
    applicationCategory: seo.tool?.type === "guide" ? "ReferenceApplication" : "UtilitiesApplication",
    applicationSubCategory: seo.tool?.category === "Mechanical" ? "Mechanical engineering utility" : "Engineering utility",
    operatingSystem: "Web",
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    ...(seo.featureList ? { featureList: seo.featureList } : {}),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: locale === "tr" ? "TRY" : "USD",
    },
    author: getAuthorJsonLdRef(),
    publisher: getPublisherJsonLdRef(),
  };
};
