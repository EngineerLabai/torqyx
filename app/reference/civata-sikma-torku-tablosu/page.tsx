import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import BoltTorqueTableClient from "@/components/reference/BoltTorqueTableClient";
import BoltTorqueContent from "@/components/reference/BoltTorqueContent";
import JsonLd from "@/components/seo/JsonLd";
import { getAuthorJsonLdRef, getPublisherJsonLdRef } from "@/config/author";
import { getReferenceTableDates } from "@/data/reference-tables-meta";
import { formatVerifiedDate } from "@/data/tool-documentation";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { buildPageMetadata } from "@/utils/metadata";
import { buildLocalizedCanonical, buildOgImageUrl, clampSchemaHeadline, SITE_URL } from "@/utils/seo";
import { withLocalePrefix } from "@/utils/locale-path";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  return buildPageMetadata({
    title: isTr ? "Cıvata Sıkma Torku Tablosu" : "Bolt Tightening Torque Table",
    description: isTr
      ? "M3–M36 metrik cıvatalar için 8.8, 10.9 ve 12.9 kalitede ISO 898-1 proof yükü (c=0,75) ve T = K·F·d ile sıkma torku tablosu."
      : "Metric bolt tightening torque table for M3–M36 threads in classes 8.8, 10.9, and 12.9 using ISO 898-1 proof load (c=0.75) and T = K·F·d.",
    path: "/reference/civata-sikma-torku-tablosu",
    locale,
  });
}

export default async function BoltTorqueTablePage() {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  const canonicalUrl = buildLocalizedCanonical("/reference/civata-sikma-torku-tablosu", locale);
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
        name: isTr ? "Cıvata Sıkma Torku Tablosu" : "Bolt Tightening Torque Table",
        item: canonicalUrl,
      },
    ],
  };

  const articleHeadline = clampSchemaHeadline(
    isTr
      ? "Metrik Cıvata Sıkma Torku Tablosu (M3–M36, 8.8, 10.9, 12.9)"
      : "Metric Bolt Tightening Torque Table (M3–M36, Classes 8.8, 10.9, 12.9)",
  );
  const articleDescription = isTr
    ? "M3–M36 metrik cıvatalar için 8.8, 10.9 ve 12.9 kalitede ISO 898-1 proof yükü (c=0,75) ve nut-factor (K) tabanlı sıkma torku tablosu."
    : "Standard metric bolt tightening torque table from M3 to M36 covering property classes 8.8, 10.9, and 12.9 using ISO 898-1 proof load (c=0.75) and nut factor K.";
  const articleImage = buildOgImageUrl({
    title: articleHeadline,
    description: articleDescription,
    locale,
    path: "/reference/civata-sikma-torku-tablosu",
  });

  const tableDates = getReferenceTableDates("/reference/civata-sikma-torku-tablosu");
  const modifiedIso = tableDates?.dateModified ?? "2026-12-13";
  const visibleUpdated = formatVerifiedDate(modifiedIso, locale);

  const articleData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: articleHeadline,
    description: articleDescription,
    url: canonicalUrl,
    image: [articleImage],
    inLanguage: isTr ? "tr-TR" : "en-US",
    datePublished: tableDates?.schemaPublished ?? "2026-04-15T00:00:00Z",
    dateModified: tableDates?.schemaModified ?? `${modifiedIso}T00:00:00Z`,
    author: getAuthorJsonLdRef(),
    publisher: getPublisherJsonLdRef(),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  return (
    <PageShell>
      <JsonLd data={breadcrumbsData} id="bolt-torque-breadcrumbs-schema" />
      <JsonLd data={articleData} id="bolt-torque-article-schema" />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href={`/${locale}`} className="hover:text-slate-900 transition">
                {isTr ? "Ana Sayfa" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">/</li>
            <li>
              <Link href={referenceHubPath} className="hover:text-slate-900 transition">
                {isTr ? "Referans" : "Reference"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-400">/</li>
            <li className="font-semibold text-slate-900" aria-current="page">
              {isTr ? "Cıvata Sıkma Torku Tablosu" : "Bolt Tightening Torque Table"}
            </li>
          </ol>
        </nav>

        {/* Page Hero Header */}
        <header className="space-y-3 border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-semibold text-emerald-800">
            <span>{isTr ? "Mühendislik Referans Tablosu" : "Engineering Reference Table"}</span>
            <span className="h-1 w-1 rounded-full bg-emerald-600" />
            <span>ISO 898-1 &amp; Nut-Factor K</span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            {isTr
              ? "Metrik Cıvata Sıkma Torku Tablosu (M3 – M36)"
              : "Metric Bolt Tightening Torque Table (M3 – M36)"}
          </h1>

          <p className="max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {isTr
              ? "ISO 898-1 proof gerilmesi S_p ve sökülüp tekrar takılan bağlantılar için varsayılan c = 0,75 oranı (F_i = 0,75·A_s·S_p) ile M3–M36 metrik cıvataların kaplamasız/siyah (K=0,30), çinko kaplı/bilinmiyor (K=0,20) ve yağlanmış (K=0,18) koşullardaki sıkma torkları. Tüm değerler TORQYX Cıvata Hesaplayıcı motoru ile üretilmiştir; kritik bağlantılarda tam VDI 2230 hesabı veya üretici verisi kullanın."
              : "Standard metric bolt tightening torque table from M3 to M36 for property classes 8.8, 10.9, and 12.9 calculated at ISO 898-1 proof load ratio c = 0.75 (F_i = 0.75·A_s·S_p) across uncoated/black (K=0.30), zinc-plated/unknown (K=0.20), and lubricated (K=0.18) conditions. For critical joints, use a full VDI 2230 calculation or manufacturer test data."}
          </p>
          <p className="text-xs font-medium text-slate-500">
            {isTr ? `Son güncelleme: ${visibleUpdated}` : `Last updated: ${visibleUpdated}`}
          </p>
        </header>

        {/* Interactive Filterable Table */}
        <section aria-labelledby="torque-table-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 id="torque-table-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
              {isTr ? "Tork ve Ön Yük Veri Tablosu" : "Torque and Preload Data Table"}
            </h2>
          </div>

          <BoltTorqueTableClient />
        </section>

        {/* Technical Guide, Theory, Worked Example, Pitfalls, and Related Links */}
        <section className="border-t border-slate-200 pt-10">
          <BoltTorqueContent locale={locale} />
        </section>
      </div>
    </PageShell>
  );
}
