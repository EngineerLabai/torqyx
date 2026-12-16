import type { ReactNode } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { getAuthorJsonLdRef, getPublisherJsonLdRef } from "@/config/author";
import { formatVerifiedDate } from "@/data/tool-documentation";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildLocalizedCanonical, buildOgImageUrl, clampSchemaHeadline, SITE_URL } from "@/utils/seo";

type ReferenceTableShellProps = {
  locale: Locale;
  path: string;
  schemaIdPrefix: string;
  badgeStandard: string;
  breadcrumbLabel: string;
  headline: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  children: ReactNode;
};

/**
 * Shared layout shell and JSON-LD builder for indexable HTML reference table pages.
 */
export default function ReferenceTableShell({
  locale,
  path,
  schemaIdPrefix,
  badgeStandard,
  breadcrumbLabel,
  headline,
  title,
  description,
  datePublished,
  dateModified,
  children,
}: ReferenceTableShellProps) {
  const isTr = locale === "tr";
  const canonicalUrl = buildLocalizedCanonical(path, locale);
  const referenceHubPath = withLocalePrefix("/reference", locale);

  const breadcrumbsData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: isTr ? "Ana Sayfa" : "Home",
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: isTr ? "Referans Merkezi" : "Reference Center",
        item: `${SITE_URL}${referenceHubPath}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: breadcrumbLabel,
        item: canonicalUrl,
      },
    ],
  };

  const safeHeadline = clampSchemaHeadline(headline);
  const articleImage = buildOgImageUrl({ title: safeHeadline, description, locale, path });
  const articleData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: safeHeadline,
    description,
    url: canonicalUrl,
    image: [articleImage],
    inLanguage: isTr ? "tr-TR" : "en-US",
    datePublished,
    ...(dateModified && dateModified !== datePublished ? { dateModified } : {}),
    author: getAuthorJsonLdRef(),
    publisher: getPublisherJsonLdRef(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  const effectiveDateIso = (dateModified || datePublished).slice(0, 10);
  const visibleUpdated = formatVerifiedDate(effectiveDateIso, locale);

  return (
    <PageShell>
      <JsonLd data={breadcrumbsData} id={`${schemaIdPrefix}-breadcrumbs-schema`} />
      <JsonLd data={articleData} id={`${schemaIdPrefix}-article-schema`} />

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href={`/${locale}`} className="transition hover:text-slate-900">
                {isTr ? "Ana Sayfa" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li>
              <Link href={referenceHubPath} className="transition hover:text-slate-900">
                {isTr ? "Referans" : "Reference"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">
              /
            </li>
            <li className="font-semibold text-slate-900" aria-current="page">
              {breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <header className="space-y-3 border-b border-slate-200 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span>{isTr ? "Mühendislik Referans Tablosu" : "Engineering Reference Table"}</span>
            <span className="h-1 w-1 rounded-full bg-emerald-600" />
            <span>{badgeStandard}</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {title}
          </h1>

          <p className="max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">{description}</p>
          <p className="text-xs font-medium text-slate-500">
            {isTr ? `Son güncelleme: ${visibleUpdated}` : `Last updated: ${visibleUpdated}`}
          </p>
        </header>

        {children}
      </div>
    </PageShell>
  );
}
