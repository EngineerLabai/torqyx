import type { Locale } from "@/utils/locale";
import { buildLocalizedCanonical } from "@/utils/seo";

export const SITE_ORGANIZATION_JSONLD_ID = "https://torqyx.com/#organization" as const;
export const SITE_WEBSITE_JSONLD_ID = "https://torqyx.com/#website" as const;

export const CANONICAL_AUTHOR = {
  slug: "torqyx-muhendislik",
  foundingYear: 2026,
  aboutPath: "/hakkinda",
  jsonLdId: "https://torqyx.com/#engineering-team",
  parentOrganizationId: SITE_ORGANIZATION_JSONLD_ID,
  name: {
    tr: "TORQYX Mühendislik Ekibi",
    en: "TORQYX Engineering Team",
  },
  bylinePrefix: {
    tr: "Hazırlayan:",
    en: "By the",
  },
  byline: {
    tr: "Hazırlayan: TORQYX Mühendislik Ekibi",
    en: "By the TORQYX Engineering Team",
  },
  shortBio: {
    tr: "Bu sitedeki hesaplayıcıları, tabloları ve yazıları TORQYX Mühendislik Ekibi hazırlar. TORQYX 2026 yılında, en az beş yıldır otomotiv sektöründe çalışan bir makine mühendisi tarafından kuruldu.",
    en: "The TORQYX Engineering Team prepares the calculators, tables, and articles on this site. TORQYX was founded in 2026 by a mechanical engineer who has worked in the automotive industry for at least five years.",
  },
} as const;

export type AuthorOrganizationJsonLd = {
  "@type": "Organization";
  "@id": typeof CANONICAL_AUTHOR.jsonLdId;
  name: string;
  url: string;
  parentOrganization: {
    "@id": typeof SITE_ORGANIZATION_JSONLD_ID;
  };
};

export type PublisherJsonLdRef = {
  "@id": typeof SITE_ORGANIZATION_JSONLD_ID;
};

export type AuthorJsonLdRef = {
  "@id": typeof CANONICAL_AUTHOR.jsonLdId;
};

export type WebsiteJsonLdRef = {
  "@id": typeof SITE_WEBSITE_JSONLD_ID;
};

/** Returns the canonical localized author display name. */
export const getAuthorName = (locale: Locale): string => CANONICAL_AUTHOR.name[locale];

/** Returns the localized byline prefix ("Hazırlayan:" / "By the"). */
export const getAuthorBylinePrefix = (locale: Locale): string => CANONICAL_AUTHOR.bylinePrefix[locale];

/** Returns the canonical localized byline string. */
export const getAuthorByline = (locale: Locale): string => CANONICAL_AUTHOR.byline[locale];

/** Returns the canonical localized short author description. */
export const getAuthorShortBio = (locale: Locale): string => CANONICAL_AUTHOR.shortBio[locale];

/** Returns the canonical About page URL for the given locale. */
export const getAuthorUrl = (locale: Locale): string => buildLocalizedCanonical(CANONICAL_AUTHOR.aboutPath, locale);

/** Builds the canonical Organization-typed JSON-LD author object linked to TORQYX. */
export const getAuthorJsonLd = (locale: Locale): AuthorOrganizationJsonLd => ({
  "@type": "Organization",
  "@id": CANONICAL_AUTHOR.jsonLdId,
  name: getAuthorName(locale),
  url: getAuthorUrl(locale),
  parentOrganization: {
    "@id": CANONICAL_AUTHOR.parentOrganizationId,
  },
});

/** Builds the canonical author reference pointing to the engineering team @id in root @graph. */
export const getAuthorJsonLdRef = (): AuthorJsonLdRef => ({
  "@id": CANONICAL_AUTHOR.jsonLdId,
});

/** Builds the canonical publisher reference pointing to TORQYX Organization @id. */
export const getPublisherJsonLdRef = (): PublisherJsonLdRef => ({
  "@id": CANONICAL_AUTHOR.parentOrganizationId,
});

/** Builds the canonical WebSite reference pointing to TORQYX WebSite @id. */
export const getWebsiteJsonLdRef = (): WebsiteJsonLdRef => ({
  "@id": SITE_WEBSITE_JSONLD_ID,
});
