import {
  CANONICAL_AUTHOR,
  SITE_ORGANIZATION_JSONLD_ID,
  SITE_WEBSITE_JSONLD_ID,
  getAuthorJsonLd,
  getPublisherJsonLdRef,
} from "@/config/author";
import {
  ORGANIZATION_DESCRIPTION,
  ORGANIZATION_KNOWS_ABOUT,
  SITE_CONTACT_EMAIL,
  SITE_LOGO_HEIGHT,
  SITE_LOGO_PATH,
  SITE_LOGO_WIDTH,
  getBrandCopy,
} from "@/config/brand";
import type { Locale } from "@/utils/locale";
import { CANONICAL_SITE_URL, buildLocalizedCanonical } from "@/utils/seo";

export const SITE_LOGO_URL = new URL(SITE_LOGO_PATH, CANONICAL_SITE_URL).toString();
export const SITE_LOGO_JSONLD_ID = `${CANONICAL_SITE_URL}/#logo` as const;

export function buildRootStructuredDataGraph(locale: Locale) {
  const brandContent = getBrandCopy(locale);
  const teamNode = getAuthorJsonLd(locale);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": SITE_ORGANIZATION_JSONLD_ID,
        name: brandContent.siteName,
        url: CANONICAL_SITE_URL,
        foundingDate: String(CANONICAL_AUTHOR.foundingYear),
        description: ORGANIZATION_DESCRIPTION[locale],
        logo: {
          "@type": "ImageObject",
          "@id": SITE_LOGO_JSONLD_ID,
          url: SITE_LOGO_URL,
          contentUrl: SITE_LOGO_URL,
          width: SITE_LOGO_WIDTH,
          height: SITE_LOGO_HEIGHT,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SITE_CONTACT_EMAIL,
          url: buildLocalizedCanonical("/iletisim", locale),
          availableLanguage: ["tr", "en"],
        },
        knowsAbout: [...ORGANIZATION_KNOWS_ABOUT[locale]],
      },
      teamNode,
      {
        "@type": "WebSite",
        "@id": SITE_WEBSITE_JSONLD_ID,
        name: brandContent.siteName,
        url: CANONICAL_SITE_URL,
        description: brandContent.tagline,
        inLanguage: locale === "tr" ? "tr-TR" : "en-US",
        publisher: getPublisherJsonLdRef(),
      },
    ],
  };
}
