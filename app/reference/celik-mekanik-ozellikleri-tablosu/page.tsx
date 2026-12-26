import { localizeDecimals } from "@/utils/number-format";
import type { Metadata } from "next";
import Link from "next/link";
import ReferenceTableShell from "@/components/reference/ReferenceTableShell";
import materialsData from "@/data/reference/materials.json";
import { STEEL_SECTION_STRENGTH } from "@/data/reference/steel-section-strength";
import stainlessEquivalents from "@/data/standards/stainless-equivalents.json";
import steelEquivalents from "@/data/standards/steel-equivalents.json";
import { getReferenceTableDates } from "@/data/reference-tables-meta";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const ROUTE_PATH = "/reference/celik-mekanik-ozellikleri-tablosu";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  return buildPageMetadata({
    title: isTr
      ? "Yapı ve Makine Çelikleri Mekanik Özellikler Tablosu"
      : "Structural & Engineering Steels Mechanical Properties Table",
    description: isTr
      ? "S235, S355, C45, 42CrMo4, 304, 316L ve alüminyum alaşımları için akma (Re), çekme (Rm), elastisite modülü (E) ve yoğunluk tablosu."
      : "Mechanical properties table for S235, S355, C45, 42CrMo4, AISI 304/316L, and aluminum alloys: yield Re, UTS Rm, modulus E, and density.",
    path: ROUTE_PATH,
    locale,
  });
}

export default async function SteelMechanicalPropertiesPage() {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";
  const tableDates = getReferenceTableDates(ROUTE_PATH);

  return (
    <ReferenceTableShell
      locale={locale}
      path={ROUTE_PATH}
      schemaIdPrefix="steel-properties"
      badgeStandard="EN 10025 · EN 10083 · AISI"
      breadcrumbLabel={isTr ? "Çelik Mekanik Özellikleri" : "Steel Mechanical Properties"}
      headline={
        isTr
          ? "Yapı ve Makine Çelikleri Mekanik Özellikler Tablosu (S235, S355, C45, 42CrMo4)"
          : "Structural & Engineering Steels Mechanical Properties Table (S235, S355, C45, 42CrMo4)"
      }
      title={
        isTr
          ? "Yapı ve Makine Çelikleri Mekanik Özellikler Tablosu"
          : "Structural & Engineering Steels Mechanical Properties Table"
      }
      description={
        isTr
          ? "Ön boyutlandırma ve mukavemet doğrulamalarında kullanılan başlıca yapı çelikleri (S235, S355), ıslah çelikleri (C45, 42CrMo4), paslanmaz çelikler (304, 316L) ve karşılaştırmalı alüminyum alaşımlarının oda sıcaklığı tipik değerleri."
          : "Typical room-temperature mechanical and physical properties for structural steels (S235, S355), quenched-and-tempered steels (C45, 42CrMo4), stainless grades (304, 316L), and aluminum alloys used in preliminary sizing."
      }
      datePublished={tableDates?.schemaPublished ?? "2026-12-01T00:00:00Z"}
      dateModified={tableDates?.schemaModified ?? "2026-12-13T00:00:00Z"}
    >
      <section aria-labelledby="materials-table-heading" className="space-y-4">
        <h2 id="materials-table-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
          {isTr ? "1. Mekanik ve Termofiziksel Özellikler" : "1. Mechanical and Thermophysical Properties"}
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                {materialsData.columns.map((col) => (
                  <th key={col.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    {col.label[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {materialsData.rows.map((row) => (
                <tr key={row.material} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.material}</td>
                  <td className="whitespace-nowrap px-4 py-3">{localizeDecimals(String(row.density), locale)}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.e}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.g}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-emerald-700">{row.yield}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.uts}</td>
                  <td className="whitespace-nowrap px-4 py-3">{localizeDecimals(String(row.alpha), locale)}</td>
                  <td className="whitespace-nowrap px-4 py-3">{localizeDecimals(String(row.k), locale)}</td>
                  <td className="px-4 py-3 text-slate-600">{row.note[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          {materialsData.note[locale]}{" "}
          {isTr
            ? "Kaynak: TORQYX referans veri seti (EN 10025-2 / EN 10083-2 / ASM tipik oda sıcaklığı aralıkları — kesit kalınlığı ve ısıl işleme bağlı resmi sertifikayla teyit edilmelidir)."
            : "Source: TORQYX reference dataset (typical EN 10025-2 / EN 10083-2 / ASM room-temperature values; verify against mill test certificates for exact thickness and heat treatment)."}
        </p>
      </section>

      <section aria-labelledby="section-strength-heading" className="space-y-4">
        <h2 id="section-strength-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
          {isTr ? "2. Kesit Büyüdükçe Akma Dayanımı Düşer" : "2. Yield Strength Drops as the Section Grows"}
        </h2>
        <p className="max-w-4xl text-sm leading-relaxed text-slate-700">
          {isTr
            ? "Kalın parçanın içi yavaş soğur, bu yüzden aynı çelik kalın kesitte daha zayıftır. 60 mm'lik bir mili 16 mm'lik çubuğun değeriyle hesaplamak sık yapılan bir hatadır."
            : "The core of a thick part cools slowly, so the same steel is weaker in a large section. Sizing a 60 mm shaft with the value of a 16 mm bar is a common mistake."}
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                {(isTr
                  ? ["Çelik", "Durum", "Kalınlık veya çap (mm)", "En az akma (MPa)", "Çekme (MPa)"]
                  : ["Steel", "Condition", "Thickness or diameter (mm)", "Minimum yield (MPa)", "Tensile (MPa)"]
                ).map((label) => (
                  <th key={label} scope="col" className="px-4 py-3 font-semibold">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {STEEL_SECTION_STRENGTH.map((row) => (
                <tr key={`${row.grade}-${row.condition.en}-${row.section}`} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.grade}</td>
                  <td className="px-4 py-3 text-slate-600">{row.condition[locale]}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.section}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-emerald-700">{row.yieldStrength}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.tensileStrength}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          {isTr
            ? "C45 ve 42CrMo4 değerleri yuvarlak çubuk çapı içindir. Lamada 20–60 mm kalınlık, 40–100 mm çap satırına denk gelir."
            : "C45 and 42CrMo4 values are for round bar diameters. For flats, 20–60 mm thickness corresponds to the 40–100 mm diameter row."}
        </p>
      </section>

      <section aria-labelledby="equivalents-heading" className="space-y-4">
        <h2 id="equivalents-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
          {isTr ? "3. Çelik Karşılıkları: EN, ASTM/AISI ve JIS" : "3. Steel Equivalents: EN, ASTM/AISI, and JIS"}
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                {steelEquivalents.columns.map((col) => (
                  <th key={col.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    {col.label[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {steelEquivalents.rows.map((row) => (
                <tr key={row.en} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.en}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.astm}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.jis}</td>
                  <td className="px-4 py-3 text-slate-600">{row.note[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">{steelEquivalents.note[locale]}</p>

        <h3 className="text-base font-bold text-slate-900">
          {isTr ? "Paslanmaz çelik karşılıkları" : "Stainless steel equivalents"}
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                {stainlessEquivalents.columns.map((col) => (
                  <th key={col.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    {col.label[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {stainlessEquivalents.rows.map((row) => (
                <tr key={row.grade} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.grade}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.en}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.aisi}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.jis}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="space-y-2 text-sm text-slate-700">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "Seçim ve Ön Boyutlandırma Notu" : "Material Selection & Sizing Notes"}
          </h2>
          <p className="leading-relaxed">
            {isTr
              ? "Yapısal çeliklerde (S235, S355) tüm kaliteler E ≈ 210 GPa elastisite modülüne sahiptir; bu nedenle sehim sınırlı bir kirişte S235 yerine S355 seçmek sehimi azaltmaz, yalnızca akma emniyetini artırır. Islah edilmiş 42CrMo4 ise 40–100 mm çapta 650 MPa ile aynı ölçüdeki ıslah edilmiş C45'in (370 MPa) 1,75 katı akma dayanımı verir; ağır yüklü millerde çapı küçültür."
              : "All structural steels share E ≈ 210 GPa, so switching from S235 to S355 does not reduce elastic deflection; it only increases yield margin. Quenched and tempered 42CrMo4 yields at 650 MPa in 40–100 mm bars, 1.75 times the 370 MPa of quenched and tempered C45, so heavily loaded shafts can be smaller."}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "İlgili Hesaplayıcılar" : "Related Calculators"}
          </h2>
          <ul className="space-y-1.5 font-medium text-emerald-700">
            <li>
              <Link href={withLocalePrefix("/tools/simple-stress", locale)} className="hover:underline">
                {isTr ? "Basit Gerilme ve Emniyet Katsayısı →" : "Simple Stress & Factor of Safety →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/tools/bending-stress", locale)} className="hover:underline">
                {isTr ? "Kiriş Eğilme Gerilmesi ve Sehim →" : "Beam Bending Stress & Deflection →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/tools/shaft-torsion", locale)} className="hover:underline">
                {isTr ? "Mil Burulma ve Şaft Çapı →" : "Shaft Torsion & Diameter Sizing →"}
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </ReferenceTableShell>
  );
}
