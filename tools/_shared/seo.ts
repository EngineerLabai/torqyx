import { getToolCopy, toolCatalog } from "./catalog";
import { getAuthorJsonLdRef, getPublisherJsonLdRef } from "@/config/author";
import type { WebApplicationSchemaInput } from "@/types/structured-data";
import type { Locale } from "@/utils/locale";
import { DEFAULT_LOCALE } from "@/utils/locale";
import { resolveSeoTitle } from "@/utils/metadata";
import { buildLanguageAlternates, buildLocalizedCanonical } from "@/utils/seo";
import { buildLocalizedToolFeatureList } from "@/utils/tool-feature-list";

export type ToolSeo = {
  name: string;
  title: string;
  description: string;
  href: string;
  canonical: string;
  alternates: {
    tr: string;
    en: string;
    "x-default": string;
  };
  featureList?: string[];
};

const toolById = new Map(toolCatalog.map((tool) => [tool.id, tool]));
const toolByHref = new Map(toolCatalog.map((tool) => [tool.href, tool]));

const normalizePath = (value: string) =>
  value.replace(/^\/+/, "").replace(/^tools\//, "").replace(/\/$/, "");

const titleize = (value: string) => {
  if (!value) return "Tool";
  const last = value.split("/").filter(Boolean).slice(-1)[0] ?? value;
  return last
    .split(/[-_\s]+/)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
};

export function getToolSeo(toolPath: string, locale: Locale = DEFAULT_LOCALE): ToolSeo {
  const normalized = normalizePath(toolPath);
  const href = normalized ? `/tools/${normalized}` : "/tools";
  const tool = toolById.get(normalized) ?? toolByHref.get(href) ?? toolByHref.get(`/${normalized}`) ?? null;

  const toolCopy = tool ? getToolCopy(tool, locale) : null;
  const name = toolCopy?.title ?? tool?.title ?? titleize(normalized);
  const description =
    toolCopy?.description ??
    tool?.description ??
    (locale === "tr"
      ? "Mekanik hesaplama aracı. Parametreleri girin ve sonucu adım adım inceleyin."
      : "Engineering calculator. Enter parameters and review step-by-step results.");

  const resolved = resolveSeoTitle({
    title: name,
    seoTitle: toolCopy?.seoTitle,
    locale,
  });
  const metaDescription = toolCopy?.seoDescription?.trim() || description;
  const canonical = buildLocalizedCanonical(tool?.href ?? href, locale);
  const alternates = buildLanguageAlternates(tool?.href ?? href);

  const featureList = buildLocalizedToolFeatureList(tool, locale);

  return {
    name,
    title: resolved.fullTitle,
    description: metaDescription,
    href: tool?.href ?? href,
    canonical,
    alternates,
    ...(featureList ? { featureList } : {}),
  };
}

export function buildToolApplicationSchema(
  toolPath: string,
  locale: Locale = DEFAULT_LOCALE,
): WebApplicationSchemaInput {
  const meta = getToolSeo(toolPath, locale);
  const normalized = normalizePath(toolPath);
  const tool = toolById.get(normalized) ?? toolByHref.get(meta.href) ?? null;
  const applicationCategory = tool?.type === "guide" ? "ReferenceApplication" : "UtilitiesApplication";

  return {
    name: meta.name,
    description: meta.description,
    applicationCategory,
    applicationSubCategory: tool?.category === "Mechanical" ? "Mechanical engineering utility" : "Engineering utility",
    operatingSystem: "Web",
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
    url: meta.canonical,
    ...(meta.featureList ? { featureList: meta.featureList } : {}),
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: locale === "tr" ? "TRY" : "USD",
    },
    author: getAuthorJsonLdRef(),
    publisher: getPublisherJsonLdRef(),
  };
}

export function buildToolSchema(toolPath: string, locale: Locale = DEFAULT_LOCALE) {
  const application = buildToolApplicationSchema(toolPath, locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        ...application,
      },
    ],
  };
}
