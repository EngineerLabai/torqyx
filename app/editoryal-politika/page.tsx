import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { getBrandCopy } from "@/config/brand";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { buildPageMetadata, NOINDEX_FOLLOW_ROBOTS } from "@/utils/metadata";
import { buildBreadcrumbJsonLd } from "@/utils/seo";

const pageCopyTr = {
  title: "Editoryal Politika",
  description:
    "TORQYX'in içerik standartları, doğrulama süreci ve hesaplama metodolojisi hakkında editoryal politika.",
  imageAlt: "Editoryal politika görseli",
};

const pageCopyEn = {
  title: "Editorial Policy",
  description:
    "TORQYX editorial standards, verification process, and calculation methodology for all published content.",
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

const ContentTr = () => (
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
          Hesaplama modülleri, akademik literatürdeki çözümlü örnek senaryolarla Vitest birim testleriyle
          doğrulanır. Test sayısı ve kapsam her sürümde artırılır.
        </li>
        <li>
          İçeriklerde doğrulanmamış iddia, yapay dolgu metin veya uydurma saha verisi yayınlanmaz; eksik
          veriler kamuya açılmadan önce standart literatürden doğrulanır.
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
          Her hesaplayıcı modülü yayına alınmadan önce en az bir çözümlü örnek senaryoyla el ile doğrulanır.
        </li>
        <li>
          Standart revizyonları veya kullanıcı geri bildirimleri içerik güncellemesini tetikler; her içerik
          dosyasında <code>dateModified</code> alanı güncelleme tarihini gösterir.
        </li>
        <li>
          Hata bildirimleri için İletişim sayfasını kullanabilirsiniz. Bildirilen hatalar 7 iş günü içinde
          incelenir.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Yazar ve sorumluluk</h2>
      <p>
        TORQYX, bağımsız bir makine mühendisi/geliştirici tarafından hazırlanır ve sürdürülür.{" "}
        {/* [DOLDUR: yazar adı ve LinkedIn bağlantısı] */}
        Tüm modüller tek elden geliştirilir; dış kaynak veya yapay zeka üretimi içerik doğrulanmadan
        yayınlanmaz.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Reklam ve bağımsızlık</h2>
      <p>
        Platformda ileride Google AdSense reklamları gösterilebilir. Reklam geliri editoryal kararlara
        etki etmez; hesaplama sonuçları ve içerik seçimi ticari kaygıdan bağımsız olarak belirlenir.
        Sponsorlu içerik yayınlanmaz.
      </p>
    </section>

    <p className="text-xs text-slate-500">Son güncelleme: 2026-11-30 {/* [KONTROL: yayın tarihi] */}</p>
  </>
);

const ContentEn = () => (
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
          peer-reviewed engineering literature. Claims that cannot be sourced are not published.
        </li>
        <li>
          Calculation modules are verified against worked examples from academic literature using Vitest unit
          tests. Test coverage is expanded with every release.
        </li>
        <li>
          Unverified claims, filler copy, or fabricated field metrics are never published; all technical
          parameters are cross-checked against standard engineering literature before release.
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
          Every calculator module is manually verified against at least one solved example scenario before
          publication.
        </li>
        <li>
          Standard revisions or user feedback trigger content updates; each content file carries a{" "}
          <code>dateModified</code> field that reflects the update date.
        </li>
        <li>
          Use the Contact page to report errors. Reported issues are reviewed within 7 business days.
        </li>
      </ul>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">4. Authorship and responsibility</h2>
      <p>
        TORQYX is prepared and maintained by an independent mechanical engineer and developer.{" "}
        {/* [DOLDUR: author name and LinkedIn link] */}
        All modules are developed in-house; externally sourced or AI-generated content is not published
        without manual verification.
      </p>
    </section>

    <section className="space-y-2">
      <h2 className="text-lg font-semibold text-slate-900">5. Advertising and independence</h2>
      <p>
        Google AdSense advertisements may be displayed on the platform in the future. Ad revenue does not
        influence editorial decisions; calculation results and content selection are determined independently
        of commercial considerations. Sponsored content is not published.
      </p>
    </section>

    <p className="text-xs text-slate-500">Last updated: 2026-11-30 {/* [KONTROL: publication date] */}</p>
  </>
);

export default async function EditorialPolicyPage() {
  const locale = await getLocaleFromCookies();
  const copy = locale === "en" ? pageCopyEn : pageCopyTr;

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
        {locale === "en" ? <ContentEn /> : <ContentTr />}
      </article>
    </PageShell>
  );
}
