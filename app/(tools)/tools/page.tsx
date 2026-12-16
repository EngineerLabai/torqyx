import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/utils/seo";
import ToolLibraryLazy from "@/components/tools/ToolLibraryLazy";
import { getBrandCopy } from "@/config/brand";
import { FORMULA_DISPLAY_TOOL_COUNT, VERIFIED_TEST_COUNT } from "@/config/metrics";
import { TOOL_CATEGORIES } from "@/data/tool-categories";
import { toolCatalog } from "@/tools/_shared/catalog";
import { type Locale } from "@/utils/locale";
import { localePath } from "@/utils/locale-path";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { getMessages } from "@/utils/messages";
import { buildPageMetadata } from "@/utils/metadata";

const formatCategoryList = (items: string[], locale: Locale) => {
  if (items.length <= 1) return items.join("");
  const head = items.slice(0, -1).join(", ");
  const tail = items[items.length - 1];
  return locale === "tr" ? `${head} ve ${tail}` : `${head}, and ${tail}`;
};

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const copy = getMessages(locale).pages.tools;
  const brandContent = getBrandCopy(locale);
  const title = locale === "tr" ? "Mühendislik Hesaplayıcıları" : "Engineering Calculators";
  const description =
    locale === "tr"
      ? "Cıvata, kuvvet, tork, malzeme ve daha fazlası için referansları, varsayımları ve formül adımlarını gösteren hesap araçları."
      : copy.description;

  return buildPageMetadata({
    title,
    description,
    path: "/tools",
    locale,
    openGraph: {
      siteName: brandContent.siteName,
    },
  });
}

type ToolsIndexPageProps = {
  searchParams?: Record<string, string | string[] | undefined> | Promise<Record<string, string | string[] | undefined>>;
};

export default async function ToolsIndexPage({ searchParams }: ToolsIndexPageProps) {
  const locale = await getLocaleFromCookies();
  const copy = getMessages(locale).pages.tools;
  const heroImage = "/images/hero-background.webp";
  const resolvedSearchParams = (await searchParams) ?? undefined;
  const totalToolCount = toolCatalog.length;
  const categoryListText = formatCategoryList(
    TOOL_CATEGORIES.map((category) => category.title[locale]),
    locale,
  );
  const methodologyHref = localePath(locale, "/metodoloji");
  const faqHref = localePath(locale, "/faq");

  return (
    <PageShell>
      <JsonLd id="tools-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([{ name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" }, { name: copy.badge, path: "/tools" }], locale)} />
      <PageHero
        title={copy.title}
        description={copy.description}
        eyebrow={copy.badge}
        imageSrc={heroImage}
        imageAlt={
          locale === "tr"
            ? "TORQYX hesaplayıcı kütüphanesi görseli"
            : "TORQYX engineering tool library visual"
        }
        priority
      />

      <section className="w-full min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        {locale === "tr" ? (
          <div className="space-y-3 text-sm leading-relaxed text-slate-700">
            <h2 className="text-lg font-semibold text-slate-900">
              Mühendislik Hesap Araçları Nasıl Çalışır?
            </h2>
            <p>
              TORQYX araç kütüphanesi {categoryListText} kategorileri altında toplam{" "}
              {totalToolCount} ücretsiz mühendislik aracı sunar. Tüm araçlara kayıt veya ücret
              olmadan erişebilirsiniz. Hesaplamalar tarayıcınızda yapılır; girdileriniz yalnızca bir
              hesabı kaydettiğinizde, sunucu paylaşım bağlantısı oluşturduğunuzda, özet rapor
              sayfasını açtığınızda veya PDF rapor indirdiğinizde sunucuya gönderilir.
            </p>
            <p>
              Kullanmak için ilgili kategoriyi veya aracı seçin, ardından çalışma koşullarınıza
              uygun sayısal girdileri ve birimleri girin. Sonuçlar ve ara değerler tarayıcınızda
              anlık olarak güncellenir; {FORMULA_DISPLAY_TOOL_COUNT} araçta hesaplamada kullanılan
              formülleri doğrudan inceleyebilirsiniz. İhtiyaç duyduğunuzda sonuç alanının altında PDF
              rapor indirebilir, paylaşım bağlantısı oluşturabilir veya özet rapor sayfasını
              açabilirsiniz.
            </p>
            <p>
              Kod tabanında hesap motorlarını kontrol eden {VERIFIED_TEST_COUNT} otomatik test
              bulunur; kullanıcılardan gelen hata bildirimleri incelenir ve doğrulanan hatalar
              düzeltilir. Hesaplama yaklaşımı için{" "}
              <Link
                href={methodologyHref}
                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                Metodoloji
              </Link>{" "}
              sayfasını, kullanım soruları için{" "}
              <Link
                href={faqHref}
                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                SSS
              </Link>{" "}
              sayfasını inceleyebilirsiniz.
            </p>
          </div>
        ) : (
          <div className="space-y-3 text-sm leading-relaxed text-slate-700">
            <h2 className="text-lg font-semibold text-slate-900">
              How the Engineering Calculator Hub Works
            </h2>
            <p>
              The TORQYX tool library brings together {totalToolCount} free engineering calculators,
              bundles, and reference guides across {categoryListText}. Every tool is free to use
              without registration. Calculations run in your browser; your inputs are sent to our
              servers only when you save a calculation, create a server share link, open the summary
              report page, or download a PDF report.
            </p>
            <p>
              To begin, select a category or search for a tool, then enter your operating inputs
              and preferred units. Calculated outputs update immediately, and{" "}
              {FORMULA_DISPLAY_TOOL_COUNT} tools display the underlying formulas directly on the
              page. When needed, you can download a PDF report from the results area, copy a
              shareable link, or open the summary report view.
            </p>
            <p>
              The codebase includes {VERIFIED_TEST_COUNT} automated tests checking the calculation
              engines; user-submitted bug reports are reviewed and confirmed issues are fixed. For
              calculation scope and references, see our{" "}
              <Link
                href={methodologyHref}
                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                Methodology
              </Link>{" "}
              page, or visit the{" "}
              <Link
                href={faqHref}
                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-800"
              >
                FAQ
              </Link>{" "}
              page for common questions.
            </p>
          </div>
        )}
      </section>

      <ToolLibraryLazy locale={locale} searchParams={resolvedSearchParams} />
    </PageShell>
  );
}
