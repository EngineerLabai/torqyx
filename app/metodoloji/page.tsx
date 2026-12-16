import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/utils/seo";
import { getAuthorShortBio } from "@/config/author";
import { getBrandCopy } from "@/config/brand";
import {
  DETAILED_TOOL_DOCUMENTATION_COUNT,
  FORMULA_DISPLAY_TOOL_COUNT,
  VERIFIED_TEST_COUNT,
} from "@/config/metrics";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const pageCopyTr = {
  title: "Hesaplama Metodolojisi ve Doğrulama",
  description:
    `TORQYX'in mühendislik hesaplama yaklaşımı: formül kaynakları, standart referansları, kod tabanındaki ${VERIFIED_TEST_COUNT} otomatik test ve hata inceleme süreci.`,
  imageAlt: "Hesaplama metodolojisi görseli",
};

const pageCopyEn = {
  title: "Calculation Methodology & Validation",
  description:
    `TORQYX engineering calculation approach: formula sources, standard references, ${VERIFIED_TEST_COUNT} automated tests in the codebase, and bug report handling.`,
  imageAlt: "Calculation methodology visual",
};

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const brandContent = getBrandCopy(locale);
  const copy = locale === "en" ? pageCopyEn : pageCopyTr;

  return buildPageMetadata({
    title: `${copy.title} | ${brandContent.siteName}`,
    description: copy.description,
    path: "/metodoloji",
    locale,
  });
}

const contentTr = {
  updated: "Son güncelleme: Aralık 2026",
  intro:
    "TORQYX, makine mühendisliği hesaplamalarında şeffaflık ve tekrarlanabilirlik ilkeleri üzerine inşa edilmiştir. Bu sayfa, platformdaki hesaplayıcıların nasıl çalıştığını, formüllerin ve standart referanslarının kapsamını, kod tabanındaki otomatik test sayısını ve hata bildirim sürecini açıklamaktadır.",
  sections: [
    {
      id: "approach",
      title: "1. Hesaplama Yaklaşımı ve Deterministik Mimari",
      paragraphs: [
        "TORQYX platformundaki hesaplayıcılar deterministik algoritmalarla çalışır: aynı girdi değerleri her zaman aynı sayısal çıktıyı üretir; hesap adımları analitik fizik ve mühendislik mekaniği denklemlerine dayanır.",
        `Araç sayfalarının ${FORMULA_DISPLAY_TOOL_COUNT} tanesinde hesapta kullanılan formüller gösterilir. Formül, varsayım ve doğrulama örneğini birlikte içeren ayrıntılı dokümantasyon şu anda ${DETAILED_TOOL_DOCUMENTATION_COUNT} araçta bulunur.`,
        "Birim tutarlılığı platform genelinde temel bir kuraldır. SI metrik (mm, N, MPa, m/s, bar) ve US Customary (inç, lbf, psi, gpm) birim sistemleri arasındaki dönüşümler ISO standart dönüşüm katsayılarıyla çift yönlü yürütülür.",
      ],
    },
    {
      id: "sources",
      title: "2. Formül ve Standart Kaynakları",
      paragraphs: [
        "Platformda yer alan formüller, makine mühendisliği eğitiminde ve uluslararası endüstriyel tasarımda temel kabul edilen akademik kaynaklardan ve uluslararası standart normlarından doğrudan derlenmiştir. Başlıca kaynaklarımız şunlardır:",
      ],
      bullets: [
        "ISO 286-1 / ISO 286-2 — Tolerans sistemleri, IT kalite sınıfları ve şaft/delik geçme boşlukları",
        "ISO 2768-1 / ISO 2768-2 — Talaşlı imalat için genel doğrusal, açısal ve geometrik toleranslar",
        "ISO 898-1 — Karbon ve alaşımlı çelik cıvataların mekanik özellikleri, gerilme alanı (As) ve akma dayanımı (Re)",
        "ISO 68-1 — ISO genel amaçlı metrik vida diş profili ve temel hatve ilişkileri",
        "VDI 2230 (Blatt 1) — Yüksek mukavemetli cıvatalı bağlantıların analizi ve tork-ön yük ilişkisi prensipleri",
        "AWS D1.1 & EN 1993-1-8 (Eurocode 3) — Çelik yapılarda köşe kaynak boyutlandırması ve boğaz kalınlığı (throat thickness) hesapları",
        "Darcy-Weisbach & Swamee-Jain — Dairesel borularda sürtünme faktörü, akış rejimleri (laminar/türbülans) ve hidrolik basınç kaybı",
        "Shigley's Mechanical Engineering Design (Budynas & Nisbett) — Şaft burulması, eğilme gerilmesi, helisel yay boyutlandırması ve makine elemanları teorisi",
        "Beer & Johnston: Mechanics of Materials — Temel mukavemet, gerilme gerinim ilişkileri ve kesit modülleri",
        "Roark's Formulas for Stress and Strain — Elastik şekil değiştirme ve kiriş gerilme analizleri",
      ],
    },
    {
      id: "testing",
      title: `3. Test Kapsamı (${VERIFIED_TEST_COUNT} Otomatik Test)`,
      paragraphs: [
        `Kod tabanında hesap motorlarını kontrol eden ${VERIFIED_TEST_COUNT} otomatik test bulunur.`,
        "Otomatik testler; kapsanan hesaplayıcı modüllerindeki formül çıktılarını, sınır koşullarını (örneğin sıfır çap veya negatif yük gibi girdi kontrollerini) ve çift yönlü birim dönüşüm tutarlılığını denetler.",
      ],
    },
    {
      id: "validation",
      title: "4. Hata İnceleme Süreci ve Sınır Koşulları",
      paragraphs: [
        "Kullanıcılardan gelen hata bildirimleri incelenir; doğrulanan hatalar düzeltilir ve gerektiğinde otomatik test olarak eklenir.",
        "Araçlarımız ön boyutlandırma ve mühendislik fizibilite hesapları içindir. Hooke yasasının elastik sınırları, akış rejimleri veya malzeme akma eşikleri gibi fiziksel geçerlilik sınırları bazı araçlarda arayüzdeki uyarı ve bilgi notlarıyla kullanıcıya iletilir.",
      ],
    },
    {
      id: "authorship",
      title: "5. Yazarlık ve Hata Bildirme Kanalı",
      paragraphs: [
        getAuthorShortBio("tr"),
        "Bir hata veya tutarsızlık bildirmek için İletişim sayfamızı kullanabilirsiniz.",
      ],
    },
    {
      id: "versioning",
      title: "6. Sürüm, Güncelleme ve İzlenebilirlik Politikası",
      paragraphs: [
        <>
          TORQYX sürekli geliştirilen dinamik bir mühendislik kütüphanesidir. Araçlarda yapılan formül optimizasyonları, yeni eklenen hesaplayıcılar ve standart revizyonları{" "}
          <Link
            href={withLocalePrefix("/changelog", "tr")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            Sürüm notları sayfamızda
          </Link>{" "}
          sürüm numaralarıyla kayıt altına alınır.
        </>,
        <>
          Tüm değişiklik geçmişi sürüm kontrol kayıtlarında ve{" "}
          <Link
            href={withLocalePrefix("/changelog", "tr")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            Sürüm notları sayfamızda
          </Link>{" "}
          izlenebilir şekilde tutulur. Kritik bir formül güncellemesi yapıldığında değişiklik gerekçesi ve eski hesap davranışı yayın notlarında belgelenir.
        </>,
      ],
    },
  ],
};

const contentEn = {
  updated: "Last updated: December 2026",
  intro:
    "TORQYX is built on principles of transparency and reproducibility in mechanical engineering calculations. This page explains how our calculators operate, the scope of published formulas and standard references, the automated test suite in the codebase, and how bug reports are handled.",
  sections: [
    {
      id: "approach",
      title: "1. Calculation Approach & Deterministic Architecture",
      paragraphs: [
        "Calculators on TORQYX run on deterministic algorithms: identical input values produce the same numerical output, based on analytical physics and mechanical engineering equations.",
        `${FORMULA_DISPLAY_TOOL_COUNT} of our calculator pages show the formulas used in the calculation. Detailed documentation combining formulas, assumptions and validation examples is currently available for ${DETAILED_TOOL_DOCUMENTATION_COUNT} calculators.`,
        "Dimensional consistency is enforced across conversions between SI metric units (mm, N, MPa, m/s, bar) and US Customary units (in, lbf, psi, gpm) using ISO standard conversion factors.",
      ],
    },
    {
      id: "sources",
      title: "2. Formula and Standard Sources",
      paragraphs: [
        "Formulas implemented across TORQYX are directly derived from established international standards and foundational mechanical engineering university textbooks. Key sources include:",
      ],
      bullets: [
        "ISO 286-1 / ISO 286-2 — ISO system of limits and fits, standard tolerance grades (IT), and limit deviations for holes and shafts",
        "ISO 2768-1 / ISO 2768-2 — General geometrical and linear manufacturing tolerances for machined parts",
        "ISO 898-1 — Mechanical properties of fasteners made of carbon steel and alloy steel (tensile stress area As, yield strength Re, proof load)",
        "ISO 68-1 — ISO general-purpose metric screw thread basic profile and pitch relations",
        "VDI 2230 (Part 1) — Systematic calculation of high-duty bolted joints and torque-preload principles",
        "AWS D1.1 & EN 1993-1-8 (Eurocode 3) — Design of welded joints, fillet weld sizing, and effective throat thickness calculations",
        "Darcy-Weisbach & Swamee-Jain Equations — Friction factor determination, laminar and turbulent flow regimes, and hydraulic pipe pressure loss",
        "Shigley's Mechanical Engineering Design (Budynas & Nisbett) — Shaft torsion, bending stress, helical compression springs, and machine components theory",
        "Beer & Johnston: Mechanics of Materials — Fundamental strength of materials, stress-strain behavior, and section moduli",
        "Roark's Formulas for Stress and Strain — Elastic deformation and beam stress reference equations",
      ],
    },
    {
      id: "testing",
      title: `3. Automated Test Coverage (${VERIFIED_TEST_COUNT} Automated Tests)`,
      paragraphs: [
        `The codebase includes ${VERIFIED_TEST_COUNT} automated tests that check the calculation engines.`,
        "For covered calculator modules, the automated tests verify formula outputs, boundary and edge inputs (such as zero diameter or negative loads), and bidirectional unit conversion consistency.",
      ],
    },
    {
      id: "validation",
      title: "4. Bug Review Process and Application Limits",
      paragraphs: [
        "Bug reports from users are reviewed; confirmed errors are fixed and, where appropriate, added as automated tests.",
        "Our tools are intended for preliminary sizing, screening, and design feasibility reviews. Physical validity boundaries (such as linear elastic limits, flow regime transitions, or yield stress thresholds) are communicated through interface notes and warnings on some calculators.",
      ],
    },
    {
      id: "authorship",
      title: "5. Authorship & Issue Reporting Channel",
      paragraphs: [
        getAuthorShortBio("en"),
        "Use our Contact page to submit an issue report.",
      ],
    },
    {
      id: "versioning",
      title: "6. Versioning, Updates, and Traceability Policy",
      paragraphs: [
        <>
          TORQYX is a continuously improving engineering platform. All algorithm optimizations, new calculator additions, and standard references are documented with version numbers on our{" "}
          <Link
            href={withLocalePrefix("/changelog", "en")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            Release Notes page
          </Link>
          .
        </>,
        <>
          Full revision history is maintained transparently through version control records and our{" "}
          <Link
            href={withLocalePrefix("/changelog", "en")}
            className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
          >
            Release Notes page
          </Link>
          . Whenever a governing equation or standard edition is updated, the rationale and historical calculation behavior are preserved in release notes.
        </>,
      ],
    },
  ],
};

export default async function MetodolojiPage() {
  const locale = await getLocaleFromCookies();
  const content = locale === "en" ? contentEn : contentTr;

  return (
    <PageShell>
      <JsonLd id="methodology-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([{ name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" }, { name: locale === "tr" ? "Metodoloji" : "Methodology", path: "/metodoloji" }], locale)} />
      <PageHero
        title={locale === "en" ? pageCopyEn.title : pageCopyTr.title}
        description={locale === "en" ? pageCopyEn.description : pageCopyTr.description}
        imageSrc={getHeroImageSrc("about")}
        imageAlt={locale === "en" ? pageCopyEn.imageAlt : pageCopyTr.imageAlt}
      />

      <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm md:text-base">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
          {content.updated}
        </p>
        <p className="leading-relaxed text-slate-600">{content.intro}</p>

        {content.sections.map((section) => (
          <section key={section.id} id={section.id} className="space-y-3">
            <h2 className="text-lg font-semibold text-slate-900">{section.title}</h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
            {"bullets" in section && section.bullets ? (
              <ul className="list-disc space-y-1 pl-5">
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
            {section.id === "authorship" ? (
              <div>
                <Link
                  href={withLocalePrefix("/iletisim", locale)}
                  className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:border-brand hover:text-brand"
                >
                  {locale === "tr" ? "İletişim Sayfası" : "Contact Page"}
                </Link>
              </div>
            ) : null}
          </section>
        ))}
      </article>
    </PageShell>
  );
}
