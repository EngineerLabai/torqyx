import type { Metadata } from "next";
import { getBrandCopy } from "@/config/brand";
import type { Locale } from "@/utils/locale";
import {
  DEFAULT_OG_IMAGE_META,
  buildCanonical,
  buildLanguageAlternates,
  buildLocalizedCanonical,
  buildOgImageMeta,
} from "@/utils/seo";

type PageMetadataOptions = {
  title: string;
  seoTitle?: string;
  description?: string;
  seoDescription?: string;
  path: string;
  locale: Locale;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
  robots?: Metadata["robots"];
  image?: typeof DEFAULT_OG_IMAGE_META;
  openGraph?: Metadata["openGraph"];
  twitter?: Metadata["twitter"];
  alternatesLanguages?: NonNullable<Metadata["alternates"]> extends { languages?: infer L } ? L | null : null;
  alternatesTypes?: Record<string, string>;
  useLocalizedCanonical?: boolean;
  absoluteTitle?: boolean;
};

export const SEO_TITLE_MAX_LENGTH = 60;
export const SEO_DESCRIPTION_MAX_LENGTH = 160;
export const BRAND_TITLE_SUFFIX = " | TORQYX";

export const NOINDEX_FOLLOW_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
  },
};

export const NOINDEX_NOFOLLOW_ROBOTS: Metadata["robots"] = {
  index: false,
  follow: false,
  googleBot: {
    index: false,
    follow: false,
  },
};

const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export type ResolvedSeoTitle = {
  baseTitle: string;
  fullTitle: string;
  hasBrandSuffix: boolean;
  nextTitle: Metadata["title"];
};

/**
 * Resolve page `<title>` without any programmatic truncation:
 * 1. Prefer explicit `seoTitle`, otherwise `title`.
 * 2. Append `" | TORQYX"` if total length stays <= 60 characters (unless `absoluteTitle` or brand home).
 * 3. If > 60 characters with brand suffix, drop `" | TORQYX"` and keep base title intact.
 */
export const resolveSeoTitle = ({
  title,
  seoTitle,
  locale,
  absoluteTitle = false,
}: {
  title: string;
  seoTitle?: string;
  locale: Locale;
  absoluteTitle?: boolean;
}): ResolvedSeoTitle => {
  const siteName = getBrandCopy(locale).siteName;
  const preferred = normalizeWhitespace(seoTitle?.trim() || title);
  const rawTitle = preferred.length > 0 && !/^untitled$/i.test(preferred) ? preferred : siteName;
  const suffixPattern = new RegExp(`\\s*(?:\\||-|—)\\s*${escapeRegExp(siteName)}$`, "i");
  const baseTitle = rawTitle.replace(suffixPattern, "").trim() || siteName;

  if (absoluteTitle || baseTitle.toLowerCase() === siteName.toLowerCase()) {
    return {
      baseTitle,
      fullTitle: baseTitle,
      hasBrandSuffix: false,
      nextTitle: { absolute: baseTitle },
    };
  }

  const brandedTitle = `${baseTitle}${BRAND_TITLE_SUFFIX}`;
  if (brandedTitle.length <= SEO_TITLE_MAX_LENGTH) {
    return {
      baseTitle,
      fullTitle: brandedTitle,
      hasBrandSuffix: true,
      nextTitle: baseTitle,
    };
  }

  return {
    baseTitle,
    fullTitle: baseTitle,
    hasBrandSuffix: false,
    nextTitle: { absolute: baseTitle },
  };
};

const normalizeDescription = (
  description: string | undefined,
  seoDescription: string | undefined,
  locale: Locale,
) => {
  const fallbackByLocale: Record<Locale, string> = {
    tr: "TORQYX; mühendislik hesapları, teknik referanslar ve doğrulama için tek bir çalışma alanı sunar.",
    en: "TORQYX combines engineering calculations, technical references, and validation in one workspace.",
  };

  const normalized = normalizeWhitespace(seoDescription?.trim() || description || "");
  if (!normalized || /^untitled$/i.test(normalized)) {
    return fallbackByLocale[locale];
  }

  return normalized;
};

export const buildPageMetadata = ({
  title,
  seoTitle,
  description,
  seoDescription,
  path,
  locale,
  type = "website",
  keywords,
  noIndex = false,
  robots,
  image,
  openGraph,
  twitter,
  alternatesLanguages: alternatesLanguagesArg,
  alternatesTypes,
  useLocalizedCanonical = true,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata => {
  const resolvedTitle = resolveSeoTitle({ title, seoTitle, locale, absoluteTitle });
  const normalizedDescription = normalizeDescription(description, seoDescription, locale);
  const canonical = useLocalizedCanonical
    ? buildLocalizedCanonical(path, locale)
    : buildCanonical(path) ?? path;
  const alternatesLanguages = alternatesLanguagesArg === undefined ? buildLanguageAlternates(path) : alternatesLanguagesArg;
  const alternates = {
    canonical,
    ...(alternatesLanguages ? { languages: alternatesLanguages } : {}),
    ...(alternatesTypes ? { types: alternatesTypes } : {}),
  };
  const resolvedImage =
    image ??
    buildOgImageMeta({
      title: resolvedTitle.baseTitle,
      description: normalizedDescription,
      locale,
      path,
    });
  const openGraphMeta: Metadata["openGraph"] = {
    title: resolvedTitle.fullTitle,
    description: normalizedDescription,
    type,
    url: canonical,
    images: [resolvedImage],
    locale: locale === "tr" ? "tr_TR" : "en_US",
    ...openGraph,
  };
  const twitterMeta: Metadata["twitter"] = {
    card: "summary_large_image",
    title: resolvedTitle.fullTitle,
    description: normalizedDescription,
    images: [resolvedImage.url],
    ...twitter,
  };

  return {
    title: resolvedTitle.nextTitle,
    description: normalizedDescription,
    keywords,
    robots:
      robots ??
      (noIndex
        ? {
            index: false,
            follow: false,
            googleBot: {
              index: false,
              follow: false,
            },
          }
        : undefined),
    alternates,
    openGraph: openGraphMeta,
    twitter: twitterMeta,
  };
};
