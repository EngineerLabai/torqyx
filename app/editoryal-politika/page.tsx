import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { getAuthorShortBio } from "@/config/author";
import { getBrandCopy } from "@/config/brand";
import { VERIFIED_TEST_COUNT } from "@/config/metrics";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { getMessages } from "@/utils/messages";
import { buildPageMetadata } from "@/utils/metadata";
import { buildBreadcrumbJsonLd } from "@/utils/seo";

const pageCopyTr = {
  title: "Editoryal Politika",
  description:
    `TORQYX içerik ilkeleri, hesaplama metodolojisi, kaynak standartları ve ${VERIFIED_TEST_COUNT} otomatik test kapsamı hakkında editoryal politika.`,
  imageAlt: "Editoryal politika görseli",
};

const pageCopyEn = {
  title: "Editorial Policy",
  description:
    `TORQYX editorial standards, calculation methodology, reference sources, and ${VERIFIED_TEST_COUNT} automated test coverage policy.`,
  imageAlt: "Editorial policy visual",
};

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const brandContent = getBrandCopy(locale);
  const copy = locale === "en" ? pageCopyEn : pageCopyTr;

  return buildPageMetadata({
    title: `${copy.title} | ${brandContent.siteName}`,
    description: copy.description,
    path: "/editoryal-politika",
    locale,
  });
}

const ContentTr = ({ adSupportNotice }: { adSupportNotice: string }) => (
  <>
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">1. Kapsam ve amaç</h2>
      <p>
        Bu politika, TORQYX platformunda yayınlanan tüm hesaplayıcı belgelerini, rehberleri, blog yazılarını,
        sözlük maddelerini ve referans tablolarını kapsar. Temel amaç, içeriklerin teknik doğruluğunu,
        şeffaflığını ve tekrarlanabilirliğini güvence altına almaktır.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">2. İçerik standartları</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Tüm hesaplamalar; ISO, DIN, EN, VDI veya ASME gibi uluslararası kabul görmüş standartlara ya da
          akademik mühendislik kaynaklarına dayandırılır. Kaynak gösterilemeyen bilgi yayınlanmaz.
        </li>
        <li>
          Kod tabanında hesap motorlarını kontrol eden {VERIFIED_TEST_COUNT} otomatik test bulunur.
        </li>
        <li>
          Platform eğitim ve ön tasarım amaçlıdır; kritik uygulamalarda resmi standartlar ve üretici verileri
          esas alınmalıdır.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">3. Doğrulama ve güncelleme süreci</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Standart revizyonları veya kullanıcı geri bildirimleri içerik güncellemesini tetikler.
        </li>
        <li>
          Kullanıcılardan gelen hata bildirimleri incelenir; doğrulanan hatalar düzeltilir ve gerektiğinde
          otomatik test olarak eklenir. Bildirimler için{" "}
          <Link
            href={withLocalePrefix("/iletisim", "tr")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            İletişim sayfasını
          </Link>{" "}
          kullanabilirsiniz.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Yazar ve sorumluluk</h2>
      <p>{getAuthorShortBio("tr")}</p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Reklam ve bağımsızlık</h2>
      <p>
        {adSupportNotice} Reklam geliri editoryal kararlara etki etmez; hesaplama sonuçları ve içerik
        seçimi ticari kaygıdan bağımsız olarak belirlenir. Sponsorlu içerik yayınlanmaz.
      </p>
    </section>

    <p className="text-xs text-slate-500">Son güncelleme: 2026-12-06</p>
  </>
);

const ContentEn = ({ adSupportNotice }: { adSupportNotice: string }) => (
  <>
    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">1. Scope and purpose</h2>
      <p>
        This policy covers all calculator documentation, guides, blog posts, glossary entries, and reference
        tables published on the TORQYX platform. The primary objective is to ensure the technical accuracy,
        transparency, and reproducibility of all content.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">2. Content standards</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          All calculations are grounded in internationally recognised standards (ISO, DIN, EN, VDI, ASME) or
          established engineering literature.
        </li>
        <li>
          The codebase includes {VERIFIED_TEST_COUNT} automated tests that check the calculation engines.
        </li>
        <li>
          The platform is intended for education and preliminary design; official standards and manufacturer
          data must be used for critical applications.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">3. Verification and update process</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          Standard revisions or user feedback trigger content updates.
        </li>
        <li>
          Bug reports from users are reviewed; confirmed errors are fixed and, where appropriate, added as
          automated tests. Use the{" "}
          <Link
            href={withLocalePrefix("/iletisim", "en")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            Contact page
          </Link>{" "}
          to report issues.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Authorship and responsibility</h2>
      <p>{getAuthorShortBio("en")}</p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Advertising and independence</h2>
      <p>
        {adSupportNotice} Ad revenue does not influence editorial decisions; calculation results and content
        selection are determined independently of commercial considerations. Sponsored content is not published.
      </p>
    </section>

    <p className="text-xs text-slate-500">Last updated: 2026-12-06</p>
  </>
);

export default async function EditorialPolicyPage() {
  const locale = await getLocaleFromCookies();
  const copy = locale === "en" ? pageCopyEn : pageCopyTr;
  const { adSupportNotice } = getMessages(locale).common;

  return (
    <PageShell>
      <JsonLd
        id="editorial-policy-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd(
          [
            { name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" },
            { name: copy.title, path: "/editoryal-politika" },
          ],
          locale,
        )}
      />
      <PageHero
        title={copy.title}
        description={copy.description}
        imageSrc={getHeroImageSrc("about")}
        imageAlt={copy.imageAlt}
      />

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm md:text-base">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{copy.title}</h2>
        {locale === "en" ? (
          <ContentEn adSupportNotice={adSupportNotice} />
        ) : (
          <ContentTr adSupportNotice={adSupportNotice} />
        )}
      </article>
    </PageShell>
  );
}
