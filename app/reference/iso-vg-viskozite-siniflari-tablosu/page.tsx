import { formatNumber } from "@/utils/number-format";
import type { Metadata } from "next";
import Link from "next/link";
import ReferenceTableShell from "@/components/reference/ReferenceTableShell";
import { getReferenceTableDates } from "@/data/reference-tables-meta";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const ROUTE_PATH = "/reference/iso-vg-viskozite-siniflari-tablosu";

type IsoVgRow = {
  grade: string;
  midpoint: number;
  min40: number;
  max40: number;
  useTr: string;
  useEn: string;
};

/**
 * ISO 3448 viscosity grade series: midpoint kinematic viscosity at 40 °C equals grade number
 * in mm²/s (cSt), with permissible ±10% limits.
 */
const ISO_VG_ROWS: IsoVgRow[] = [
  { grade: "ISO VG 2", midpoint: 2.2, min40: 1.98, max40: 2.42, useTr: "Yüksek devirli fener milleri", useEn: "Ultra-high-speed spindles" },
  { grade: "ISO VG 3", midpoint: 3.2, min40: 2.88, max40: 3.52, useTr: "Hassas yataklar ve iğler", useEn: "Precision bearings and spindles" },
  { grade: "ISO VG 5", midpoint: 4.6, min40: 4.14, max40: 5.06, useTr: "Yüksek devirli tezgah milleri", useEn: "High-speed machine tool spindles" },
  { grade: "ISO VG 7", midpoint: 6.8, min40: 6.12, max40: 7.48, useTr: "Fener milleri ve hafif hidrolik", useEn: "Spindles and light hydraulics" },
  { grade: "ISO VG 10", midpoint: 10, min40: 9.0, max40: 11.0, useTr: "Fener milleri, soğuk iklim hidroliği", useEn: "Spindle drives, cold-climate hydraulics" },
  { grade: "ISO VG 15", midpoint: 15, min40: 13.5, max40: 16.5, useTr: "Pnömatik yağlayıcı, hafif hidrolik", useEn: "Air-line lubricators, low-temp hydraulics" },
  { grade: "ISO VG 22", midpoint: 22, min40: 19.8, max40: 24.2, useTr: "Hassas hidrolik ve türbin sistemleri", useEn: "Precision hydraulic & turbine systems" },
  { grade: "ISO VG 32", midpoint: 32, min40: 28.8, max40: 35.2, useTr: "Standart iç mekan hidroliği ve kompresör", useEn: "Standard indoor hydraulics & compressors" },
  { grade: "ISO VG 46", midpoint: 46, min40: 41.4, max40: 50.6, useTr: "Endüstriyel hidrolik sistemler (en yaygın)", useEn: "Industrial hydraulic systems (most common)" },
  { grade: "ISO VG 68", midpoint: 68, min40: 61.2, max40: 74.8, useTr: "Yüksek sıcaklık hidroliği ve sirkülasyon", useEn: "Elevated-temperature hydraulics & circulation" },
  { grade: "ISO VG 100", midpoint: 100, min40: 90.0, max40: 110, useTr: "Büyük hidrolikler, hafif dişli kutuları", useEn: "Heavy circulation, light industrial gearboxes" },
  { grade: "ISO VG 150", midpoint: 150, min40: 135, max40: 165, useTr: "Orta yüklü düz/helisel redüktörler", useEn: "Medium-duty spur and helical gearboxes" },
  { grade: "ISO VG 220", midpoint: 220, min40: 198, max40: 242, useTr: "Endüstriyel kapalı dişli kutuları (yaygın)", useEn: "Enclosed industrial gear drives (common)" },
  { grade: "ISO VG 320", midpoint: 320, min40: 288, max40: 352, useTr: "Ağır yüklü, düşük devirli redüktörler", useEn: "Heavy-load, low-speed gear reducers" },
  { grade: "ISO VG 460", midpoint: 460, min40: 414, max40: 506, useTr: "Sonsuz dişliler ve yüksek darbeli sürücüler", useEn: "Worm gears and high-shock heavy drives" },
  { grade: "ISO VG 680", midpoint: 680, min40: 612, max40: 748, useTr: "Çok düşük devirli ağır sonsuz/açık dişliler", useEn: "Very slow heavy worm & open-gear drives" },
  { grade: "ISO VG 1000", midpoint: 1000, min40: 900, max40: 1100, useTr: "Ağır hadde ve çimento açık dişlileri", useEn: "Heavy rolling mill & cement open gears" },
  { grade: "ISO VG 1500", midpoint: 1500, min40: 1350, max40: 1650, useTr: "Ekstrem düşük hız / yüksek sıcaklık dişliler", useEn: "Extreme low-speed / high-temp gears" },
];

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  return buildPageMetadata({
    title: isTr
      ? "ISO VG Viskozite Sınıfları Tablosu (ISO 3448)"
      : "ISO VG Viscosity Grades Table (ISO 3448)",
    description: isTr
      ? "ISO 3448'e göre ISO VG 2–1500 için 40 °C kinematik viskozite değerleri, ±%10 sınırları (cSt / mm²/s) ve hidrolik-dişli kullanım alanları."
      : "ISO 3448 kinematic viscosity table from ISO VG 2 to ISO VG 1500 at 40 °C with ±10% limits (cSt / mm²/s) and gear/hydraulic uses.",
    path: ROUTE_PATH,
    locale,
  });
}

export default async function IsoVgViscosityTablePage() {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";
  const tableDates = getReferenceTableDates(ROUTE_PATH);

  return (
    <ReferenceTableShell
      locale={locale}
      path={ROUTE_PATH}
      schemaIdPrefix="iso-vg-viscosity"
      badgeStandard="ISO 3448"
      breadcrumbLabel={isTr ? "ISO VG Viskozite Sınıfları" : "ISO VG Viscosity Grades"}
      headline={
        isTr
          ? "ISO VG Endüstriyel Yağ Viskozite Sınıfları Tablosu (ISO 3448, 40 °C)"
          : "ISO VG Industrial Lubricant Viscosity Grades Table (ISO 3448, 40 °C)"
      }
      title={
        isTr
          ? "ISO VG Viskozite Sınıfları Tablosu (ISO 3448)"
          : "ISO VG Viscosity Grades Table (ISO 3448)"
      }
      description={
        isTr
          ? "ISO 3448 standardında tanımlanan 18 endüstriyel sıvı yağ viskozite sınıfının 40 °C referans sıcaklığındaki orta viskozite değeri ve ±%10 izin verilen alt-üst sınırları (1 cSt = 1 mm²/s)."
          : "All 18 industrial liquid lubricant viscosity grades defined in ISO 3448 at the 40 °C reference temperature, showing nominal midpoint kinematic viscosity and ±10% limits (1 cSt = 1 mm²/s)."
      }
      datePublished={tableDates?.schemaPublished ?? "2026-12-01T00:00:00Z"}
      dateModified={tableDates?.schemaModified ?? "2026-12-13T00:00:00Z"}
    >
      <section aria-labelledby="iso-vg-table-heading" className="space-y-4">
        <h2 id="iso-vg-table-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
          {isTr ? "1. ISO 3448 Viskozite Sınırları (40 °C)" : "1. ISO 3448 Kinematic Viscosity Limits (40 °C)"}
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {isTr ? "Viskozite Sınıfı" : "Viscosity Grade"}
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {isTr ? "Orta Nokta 40 °C (cSt)" : "Midpoint 40 °C (cSt)"}
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {isTr ? "Min. Sınır −%10 (cSt)" : "Min Limit −10% (cSt)"}
                </th>
                <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                  {isTr ? "Maks. Sınır +%10 (cSt)" : "Max Limit +10% (cSt)"}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {isTr ? "Tipik Endüstriyel Kullanım" : "Typical Industrial Application"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {ISO_VG_ROWS.map((row) => (
                <tr key={row.grade} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.grade}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-emerald-700">{formatNumber(row.midpoint, locale, { maximumFractionDigits: 2 })}</td>
                  <td className="whitespace-nowrap px-4 py-3">{formatNumber(row.min40, locale, { maximumFractionDigits: 2 })}</td>
                  <td className="whitespace-nowrap px-4 py-3">{formatNumber(row.max40, locale, { maximumFractionDigits: 2 })}</td>
                  <td className="px-4 py-3 text-slate-600">{isTr ? row.useTr : row.useEn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          {isTr
            ? "Kaynak: ISO 3448 endüstriyel sıvı yağlayıcılar viskozite sınıflandırması (40 °C'de ±%10 kinematik viskozite aralığı). Gerçek işletme sıcaklığı 40 °C'den farklıysa yağın Viskozite İndeksi (VI) dikkate alınmalıdır."
            : "Source: ISO 3448 viscosity classification for industrial liquid lubricants (±10% kinematic viscosity limits at 40 °C). Account for Viscosity Index (VI) when operating temperatures deviate from 40 °C."}
        </p>
      </section>

      <section className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="space-y-2 text-sm text-slate-700">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "Seçim Kuralı ve Sıcaklık Etkisi" : "Selection Rule & Temperature Sensitivity"}
          </h2>
          <p className="leading-relaxed">
            {isTr
              ? "ISO VG sınıfı yalnızca 40 °C'deki kinematik viskoziteyi tanımlar; katkı paketi veya baz yağ tipini (mineral vs. PAO/PAG sentetik) belirtmez. Çevre hızı arttıkça daha ince yağ (VG 100–150), yük arttıkça veya çalışma sıcaklığı 85 °C üzerine çıktıkça daha kalın yağ (VG 220–460) seçilir."
              : "An ISO VG number specifies kinematic viscosity at 40 °C only—it does not define additive packages or base oil type (mineral vs. PAO/PAG synthetic). Higher pitch-line speeds favor lighter grades (VG 100–150), while heavy shock loads or bulk temperatures above 85 °C call for heavier grades (VG 220–460)."}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "İlgili Araçlar ve Rehberler" : "Related Tools & Guides"}
          </h2>
          <ul className="space-y-1.5 font-medium text-emerald-700">
            <li>
              <Link href={withLocalePrefix("/tools/gear-design/calculators/viscosity-selector", locale)} className="hover:underline">
                {isTr ? "Dişli Yağ Viskozitesi Seçici →" : "Gear Lubricant Viscosity Selector →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/guides/viskozite-siniflandirmasi-rehberi", locale)} className="hover:underline">
                {isTr ? "Viskozite Sınıflandırması Rehberi →" : "Viscosity Classification Guide →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/tools/pipe-pressure-loss", locale)} className="hover:underline">
                {isTr ? "Boru Basınç Kaybı (Darcy-Weisbach) →" : "Pipe Pressure Loss (Darcy-Weisbach) →"}
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </ReferenceTableShell>
  );
}
