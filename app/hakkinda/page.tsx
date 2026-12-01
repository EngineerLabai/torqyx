import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { brandConfig, getBrandCopy } from "@/config/brand";
import { VERIFIED_TEST_COUNT } from "@/config/metrics";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";
import { buildBreadcrumbJsonLd, buildLocalizedCanonical } from "@/utils/seo";
import { BookOpen, CheckCircle2, Cpu, FileText, Layers, ShieldCheck, Users } from "lucide-react";

const pageCopy = {
  title: "TORQYX Hakkında — Mühendisler İçin Hesaplama Araçları",
  description:
    `TORQYX'in makine mühendisliği hesaplama metodolojisi, ${VERIFIED_TEST_COUNT} vitest birim testi güvencesi, standart kaynakları ve kapsam sınırları.`,
  imageAlt: "TORQYX hakkında görsel",
  sections: {
    whyTitle: "Neden TORQYX?",
    whyBody:
      "Mekanik tasarım ve üretim hazırlık aşamalarında aynı hesap farklı Excel sayfalarında farklı sonuçlar verebiliyor; çoğu dosyada hangi standardın veya emniyet katsayısının kullanıldığı sonradan anlaşılmıyor. TORQYX, her girdiyi, varsayımı ve ara adımı açık formüllerle göstermek için kuruldu: aynı girdiye her zaman aynı sayısal çıktıyı verir ve sonucu el hesabıyla kontrol edebilmenizi sağlar.",

    editorialTitle: "Geliştirici ve Çalışma Alanları",
    editorialBody:
      "TORQYX, bağımsız bir makine mühendisi/geliştirici tarafından hazırlanır ve sürdürülür. Her hesap modülü ISO, DIN, EN, VDI standartları ve temel mühendislik literatürü esas alınarak kodlanır.",
    editorialDesks: [
      {
        title: "Mekanik Tasarım ve Mukavemet",
        description:
          "Makine elemanları (cıvata, şaft, kama, yay, dişli), statik mukavemet ve yorulma analizleri analitik mühendislik formülleriyle kodlanmıştır.",
      },
      {
        title: "İmalat ve Tolerans Sistemleri",
        description:
          "ISO tolerans sistemleri (ISO 286), genel toleranslar (ISO 2768) ve kaynak hesapları (Eurocode 3) standart normlara uyumlu olarak modellenmiştir.",
      },
      {
        title: "Termal ve Akışkan Sistemleri",
        description:
          "Boru sürtünme kayıpları (Darcy-Weisbach), hidrolik silindir güçleri ve akış rejimleri analitik eşitliklerle hesaplanır.",
      },
      {
        title: "Algoritmik Doğrulama ve Test",
        description:
          `Hesaplama motoru, ${VERIFIED_TEST_COUNT} otomatik birim test (Vitest) ile doğrulanmakta; birim dönüşümleri ve sınır şartları her değişiklikte kontrol edilmektedir.`,
      },
    ],

    methodologyTitle: "Kalite Güvence ve Hesaplama Metodolojisi",
    methodologyItems: [
      {
        title: "Açık Formül ve İzlenebilirlik",
        text: "Hiçbir araçta formüller kapalı kutu değildir; uygulanan fiziksel eşitlikler ve ara adımlar matematiksel notasyonla açıkça gösterilir.",
      },
      {
        title: `${VERIFIED_TEST_COUNT} Otomatik Birim Test`,
        text: "Tüm hesaplayıcılar, akademik literatürdeki çözümlü örnek senaryolarla kod seviyesinde test edilerek sürüm güncellemelerinde geriye dönük tutarlılık korunur.",
      },
      {
        title: "Çift Yönlü Birim Tutarlılığı",
        text: "SI (metrik) ve US Customary (inç, pound) birim sistemleri arasındaki dönüşümler ISO standart katsayılarıyla tutarlı ve tekrarlanabilir biçimde yürütülür.",
      },
      {
        title: "Sınır Şartları ve Güvenlik Limitleri",
        text: "Girdiler fiziksel gerçekçilik sınırlarını veya emniyet katsayısı eşiklerini aştığında kullanıcılara mühendislik uyarıları sunulur.",
      },
      {
        title: "Şeffaf Sürüm Günlüğü (Changelog)",
        text: "Formül güncellemeleri, yeni araç eklemeleri ve standart revizyonları tarih ve versiyon bazında kamuya açık şekilde belgelenir.",
      },
    ],

    literatureTitle: "Referans Alınan Uluslararası Standartlar ve Akademik Literatür",
    literatureDescription:
      "Hesaplama modellerimiz aşağıdaki temel normlar ve mühendislik literatürü esas alınarak inşa edilmiştir:",
    literatureItems: [
      "Shigley's Mechanical Engineering Design — Richard G. Budynas, J. Keith Nisbett",
      "VDI 2230: Systematic calculation of high duty bolted joints (VDI Standartları)",
      "ISO 898-1 / DIN 931 / DIN 933: Cıvata Mekanik Özellikleri ve Geometrileri",
      "ISO 281 & ISO 76: Rulman Dinamik ve Statik Yük Kapasiteleri, Nominal Ömür (L10h)",
      "DIN 6885: Paralel Kama ve Kama Kanalı Boyutlandırma ve Ezilme Gerilmesi",
      "EN 1993-1-8 (Eurocode 3): Çelik Yapılarda Kaynaklı ve Cıvatalı Birleşimlerin Tasarımı",
      "Darcy-Weisbach & Colebrook-White: Boru Hatlarında Sürtünme Faktörü ve Basınç Kaybı",
      "ISO 12241 & ASTM C547: Endüstriyel Tesisatta Isı Yalıtımı ve Termal Genleşme",
    ],

    limitationsTitle: "Mühendislik Sorumluluk Reddi ve Kullanım Kapsamı",
    limitationsItems: [
      "TORQYX platformundaki araçlar ve rehberler; mühendislik ön tasarımı, tasarım doğrulama, akademik çalışma ve fizibilite kontrollerini hızlandırmak amacıyla sunulmaktadır.",
      "Kritik endüstriyel, havacılık, medikal veya can güvenliği taşıyan projelerde; resmi ulusal/uluslararası standartların tam metni, onaylı malzeme test sertifikaları ve yetkili profesyonel mühendis (PE) incelemesi esas alınmalıdır.",
      "İşletme sıcaklığı, dinamik şok yükler, korozyon, montaj tork toleransları ve çevresel faktörler nihai mekanik davranışı etkiler.",
    ],
  },
};

const pageCopyEn = {
  title: "About TORQYX — Engineering Calculators Built for Traceable Design",
  description:
    `TORQYX mechanical engineering calculation methodology, ${VERIFIED_TEST_COUNT} automated Vitest unit tests, standard references, and application boundaries.`,
  imageAlt: "About TORQYX visual",
  sections: {
    whyTitle: "Why TORQYX?",
    whyBody:
      "During mechanical design and production preparation, identical inputs often produce conflicting numbers across legacy spreadsheets because assumptions and cited standards are hidden inside cell formulas. TORQYX publishes every governing equation, assumption, and unit conversion openly so you can cross-check any calculated value by hand.",

    editorialTitle: "Developer & Core Disciplines",
    editorialBody:
      "TORQYX is developed and maintained by an independent mechanical engineer and software developer. Every calculation module is authored from governing international standards (ISO, DIN, EN, VDI) and foundational engineering textbooks.",
    editorialDesks: [
      {
        title: "Mechanical Design & Strength",
        description:
          "Machine elements (fasteners, shafts, keys, springs, gears), static and fatigue strength evaluations coded via analytical equations.",
      },
      {
        title: "Manufacturing & Tolerancing Systems",
        description:
          "ISO tolerance systems (ISO 286), general manufacturing tolerances (ISO 2768), and fillet weld sizing (Eurocode 3) built directly to standard norms.",
      },
      {
        title: "Thermal & Fluid Systems",
        description:
          "Pipe friction losses (Darcy-Weisbach), hydraulic cylinder sizing, and flow regimes solved using analytical equations.",
      },
      {
        title: "Algorithmic Verification & Testing",
        description:
          `The calculation engine is continuously verified by ${VERIFIED_TEST_COUNT} automated unit tests (Vitest), locking dimensional units and boundary condition integrity.`,
      },
    ],

    methodologyTitle: "Quality Assurance & Calculation Methodology",
    methodologyItems: [
      {
        title: "Transparent Formulas & Traceability",
        text: "Calculations are never black boxes; governing physical equations and intermediate variables are published with clear mathematical notation.",
      },
      {
        title: `${VERIFIED_TEST_COUNT} Automated Unit Tests`,
        text: "Every calculator is continuously tested against textbook benchmark problems and boundary conditions to ensure zero regression across deployments.",
      },
      {
        title: "Bidirectional Dimensional Consistency",
        text: "Unit conversions between SI metric and US Customary systems strictly adhere to ISO conversion factors with validated floating-point precision.",
      },
      {
        title: "Boundary Checks & Safety Alerts",
        text: "When inputs violate physical realism or yield factors of safety below recommended standards, proactive engineering warnings are triggered.",
      },
      {
        title: "Transparent Changelog & Versioning",
        text: "Formula enhancements, new tool implementations, and standard updates are documented publicly with precise version logs.",
      },
    ],

    literatureTitle: "Governing International Standards & Academic Literature",
    literatureDescription:
      "Our calculation architectures are built upon recognized academic literature and international engineering codes:",
    literatureItems: [
      "Shigley's Mechanical Engineering Design — Richard G. Budynas, J. Keith Nisbett",
      "VDI 2230: Systematic calculation of high duty bolted joints (VDI Standards)",
      "ISO 898-1 / DIN 931 / DIN 933: Mechanical Properties and Dimensions of Fasteners",
      "ISO 281 & ISO 76: Dynamic and Static Load Ratings and Basic Rating Life of Bearings",
      "DIN 6885: Parallel Keys and Keyways — Dimensions and Allowable Bearing Pressure",
      "EN 1993-1-8 (Eurocode 3): Design of Steel Structures — Design of Joints",
      "Darcy-Weisbach & Colebrook-White: Pipe Friction Factor and Hydraulic Head Loss Analysis",
      "ISO 12241 & ASTM C547: Thermal Insulation for Industrial Piping and Thermal Expansion",
    ],

    limitationsTitle: "Engineering Disclaimer & Scope of Application",
    limitationsItems: [
      "Tools and technical guides on TORQYX are provided to support preliminary mechanical engineering design, validation, academic study, and feasibility reviews.",
      "For critical industrial, aerospace, life-safety, or regulated structural applications, full official standard texts, verified material test reports (MTR), and certified Professional Engineer (PE) approval are mandatory.",
      "Service temperature, shock loads, corrosion rates, tightening torque scatter, and environmental factors influence real-world mechanical behavior.",
    ],
  },
};

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const brandContent = getBrandCopy(locale);
  const copy = locale === "en" ? pageCopyEn : pageCopy;

  return buildPageMetadata({
    title: `${copy.title} | ${brandContent.siteName}`,
    description: copy.description,
    path: "/hakkinda",
    locale,
  });
}

export default async function AboutPage() {
  const locale = await getLocaleFromCookies();
  const copy = locale === "en" ? pageCopyEn : pageCopy;
  const heroImage = getHeroImageSrc("about");

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: copy.title,
    description: copy.description,
    url: buildLocalizedCanonical("/hakkinda", locale),
    mainEntity: {
      "@type": "Person",
      name: "TORQYX",
      jobTitle:
        locale === "en"
          ? "Independent Mechanical Engineer & Software Developer"
          : "Bağımsız Makine Mühendisi ve Yazılım Geliştirici",
      url: "https://torqyx.com",
      description: copy.sections.whyBody,
      email: brandConfig.supportEmail,
      knowsAbout: [
        "Mechanical Engineering",
        "Deterministic Engineering Calculations",
        "Bolted Joint Design (VDI 2230, ISO 898-1)",
        "Bearing Life Rating (ISO 281)",
        "Shaft Torsion and Power Transmission",
        "Pipe Pressure Loss (Darcy-Weisbach)",
        "Manufacturing Tolerances (ISO 286, ISO 2768)",
      ],
    },
  };

  return (
    <PageShell>
      <JsonLd id="about-page-jsonld" data={aboutJsonLd} />
      <JsonLd id="about-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([{ name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" }, { name: locale === "tr" ? "Hakkında" : "About", path: "/hakkinda" }], locale)} />

      <PageHero
        title={copy.title}
        description={copy.description}
        imageSrc={heroImage}
        imageAlt={copy.imageAlt}
      />

      <article className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm md:p-8 md:text-base">
        {/* Neden TORQYX */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-primary-600">
            <Cpu className="h-6 w-6" />
            <h2 className="text-xl font-bold text-slate-900">{copy.sections.whyTitle}</h2>
          </div>
          <p className="leading-relaxed text-slate-600">{copy.sections.whyBody}</p>
        </section>

        {/* Geliştirici ve Çalışma Alanları */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary-600">
            <Users className="h-6 w-6" />
            <h2 className="text-xl font-bold text-slate-900">{copy.sections.editorialTitle}</h2>
          </div>
          <p className="leading-relaxed text-slate-600">{copy.sections.editorialBody}</p>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              href={withLocalePrefix("/yazar/torqyx-muhendislik", locale)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-800 transition hover:border-brand hover:text-brand"
            >
              {locale === "tr" ? "Yazar Profili" : "Author Profile"}
            </Link>
            <Link
              href={withLocalePrefix("/editoryal-politika", locale)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-slate-800 transition hover:border-brand hover:text-brand"
            >
              {locale === "tr" ? "Editoryal Politika" : "Editorial Policy"}
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {copy.sections.editorialDesks.map((desk) => (
              <div
                key={desk.title}
                className="rounded-2xl border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:border-slate-200 hover:bg-slate-50"
              >
                <h3 className="font-semibold text-slate-900">{desk.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 md:text-sm">
                  {desk.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Kalite Güvence ve Metodoloji */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary-600">
            <ShieldCheck className="h-6 w-6" />
            <h2 className="text-xl font-bold text-slate-900">{copy.sections.methodologyTitle}</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {copy.sections.methodologyItems.map((item) => (
              <div key={item.title} className="flex gap-3">
                <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-500" />
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 md:text-sm">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Referans Standartlar ve Literatür */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-primary-600">
            <BookOpen className="h-6 w-6" />
            <h2 className="text-xl font-bold text-slate-900">{copy.sections.literatureTitle}</h2>
          </div>
          <p className="leading-relaxed text-slate-600">{copy.sections.literatureDescription}</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {copy.sections.literatureItems.map((lit) => (
              <li
                key={lit}
                className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs text-slate-700 md:text-sm"
              >
                <FileText className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary-500" />
                <span>{lit}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Kullanım Kapsamı ve Sorumluluk Reddi */}
        <section className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50/50 p-5">
          <div className="flex items-center gap-2 text-amber-800">
            <Layers className="h-5 w-5" />
            <h3 className="font-semibold">{copy.sections.limitationsTitle}</h3>
          </div>
          <ul className="list-disc space-y-2 pl-5 text-xs text-amber-900/80 md:text-sm">
            {copy.sections.limitationsItems.map((lim, index) => (
              <li key={index} className="leading-relaxed">
                {lim}
              </li>
            ))}
          </ul>
        </section>
      </article>
    </PageShell>
  );
}
