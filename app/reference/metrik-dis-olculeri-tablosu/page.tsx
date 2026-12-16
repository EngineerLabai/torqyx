import type { Metadata } from "next";
import Link from "next/link";
import ReferenceTableShell from "@/components/reference/ReferenceTableShell";
import threadsData from "@/data/reference/threads.json";
import { getReferenceTableDates } from "@/data/reference-tables-meta";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const ROUTE_PATH = "/reference/metrik-dis-olculeri-tablosu";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  return buildPageMetadata({
    title: isTr
      ? "ISO Metrik Vida Diş Ölçüleri Tablosu (M3–M24)"
      : "ISO Metric Screw Thread Dimensions Table (M3–M24)",
    description: isTr
      ? "ISO 261 ve ISO 724 metrik kaba diş serisi (M3–M24) için hatve, gerilme alanı (As), kılavuz matkap çapı ve ISO 273 boşluk deliği ölçüleri."
      : "ISO 261 and ISO 724 metric coarse thread table (M3–M24): pitch, tensile stress area (As), tap drill diameter, and ISO 273 clearance holes.",
    path: ROUTE_PATH,
    locale,
  });
}

export default async function MetricThreadDimensionsPage() {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";
  const tableDates = getReferenceTableDates(ROUTE_PATH);

  return (
    <ReferenceTableShell
      locale={locale}
      path={ROUTE_PATH}
      schemaIdPrefix="metric-threads"
      badgeStandard="ISO 261 · ISO 724 · ISO 273"
      breadcrumbLabel={isTr ? "Metrik Diş Ölçüleri Tablosu" : "Metric Thread Dimensions"}
      headline={
        isTr
          ? "ISO Metrik Vida Diş Ölçüleri, Gerilme Alanı ve Delik Çapları (M3–M24)"
          : "ISO Metric Thread Dimensions, Stress Area & Clearance Holes (M3–M24)"
      }
      title={
        isTr
          ? "ISO Metrik Vida Diş Ölçüleri Tablosu (M3–M24)"
          : "ISO Metric Thread Dimensions Table (M3–M24)"
      }
      description={
        isTr
          ? "ISO 261/724 kaba diş serisi için M3'ten M24'e kadar anma çapı, hatve (P), çekme gerilme kesit alanı (As), diş açma kılavuz matkap çapı ve ISO 273 yakın/normal/geniş geçiş deliği değerleri."
          : "Standard ISO 261/724 coarse metric thread dimensions from M3 to M24: pitch (P), tensile stress area (As), tap drill diameter, and ISO 273 close/normal/loose clearance holes."
      }
      datePublished={tableDates?.schemaPublished ?? "2026-12-01T00:00:00Z"}
      dateModified={tableDates?.schemaModified ?? "2026-12-01T00:00:00Z"}
    >
      <section aria-labelledby="threads-table-heading" className="space-y-4">
        <h2 id="threads-table-heading" className="text-lg font-bold text-slate-900 sm:text-xl">
          {isTr ? "1. ISO Metrik Kaba Diş ve Delik Ölçüleri (M3–M24)" : "1. ISO Metric Coarse Thread & Hole Sizes (M3–M24)"}
        </h2>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                {threadsData.columns.map((col) => (
                  <th key={col.key} scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    {col.label[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {threadsData.rows.map((row) => (
                <tr key={row.size} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap px-4 py-3 font-semibold text-slate-900">{row.size}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.pitch}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-medium text-emerald-700">{row.stressArea}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.tapDrill}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.clearanceClose}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.clearanceNormal}</td>
                  <td className="whitespace-nowrap px-4 py-3">{row.clearanceLoose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-500">
          {threadsData.note[locale]}{" "}
          {isTr
            ? "Kaynak: ISO 68-1, ISO 261, ISO 724 ve ISO 273 metrik vida standartları (TORQYX referans veri seti)."
            : "Source: ISO 68-1, ISO 261, ISO 724, and ISO 273 metric thread standards (TORQYX reference dataset)."}
        </p>
      </section>

      <section className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2">
        <div className="space-y-2 text-sm text-slate-700">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "Gerilme Alanı (As) ve Kılavuz Deliği Notu" : "Tensile Stress Area (As) & Tap Drill Note"}
          </h2>
          <p className="leading-relaxed">
            {isTr
              ? "Cıvata çekme ve sıkma ön yükü hesaplarında diş dibi çapı yerine ISO 898-1 gerilme alanı As kullanılır (örneğin M12 için As = 84,3 mm²). Seri imalatta yaklaşık kılavuz matkap çapı d − P kuralıyla (M12×1,75 → 10,2 mm) belirlenir; sert malzemelerde veya kör deliklerde diş dibi sürtünmesini azaltmak için 0,1 mm tolerans payı kontrol edilmelidir."
              : "Bolt tensile strength and preload calculations use the ISO 898-1 tensile stress area As rather than the minor diameter (for example, As = 84.3 mm² for M12). Nominal tap drill diameter follows d − P (M12×1.75 → 10.2 mm); in tough alloys or blind holes, check thread engagement percentage."}
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <h2 className="text-base font-bold text-slate-900">
            {isTr ? "İlgili Araçlar ve Tablolar" : "Related Tools & Tables"}
          </h2>
          <ul className="space-y-1.5 font-medium text-emerald-700">
            <li>
              <Link href={withLocalePrefix("/reference/civata-sikma-torku-tablosu", locale)} className="hover:underline">
                {isTr ? "Cıvata Sıkma Torku Tablosu (M3–M36) →" : "Bolt Tightening Torque Table (M3–M36) →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/tools/bolt-calculator", locale)} className="hover:underline">
                {isTr ? "Cıvata Ön Yük ve Tork Hesaplayıcı →" : "Bolt Preload & Torque Calculator →"}
              </Link>
            </li>
            <li>
              <Link href={withLocalePrefix("/tools/bolt-database", locale)} className="hover:underline">
                {isTr ? "Cıvata Boyut Veritabanı →" : "Bolt Dimension Database →"}
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </ReferenceTableShell>
  );
}
