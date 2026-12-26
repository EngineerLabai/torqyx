import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import ReferenceTableShell from "@/components/reference/ReferenceTableShell";
import ThreadHoleFinder from "@/components/reference/ThreadHoleFinder";
import { getReferenceTableDates } from "@/data/reference-tables-meta";
import {
  CLEARANCE_HOLES,
  COARSE_THREADS,
  ENGAGEMENT_MATERIALS,
  FINE_THREADS,
  getThreadGeometry,
} from "@/lib/reference/metric-threads";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";

const ROUTE_PATH = "/reference/metrik-dis-olculeri-tablosu";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";

  return buildPageMetadata({
    title: isTr
      ? "Metrik Diş Tablosu: Hatve, Diş Dibi ve Matkap Çapı"
      : "Metric Thread Table: Pitch, Minor Diameter, Tap Drill",
    description: isTr
      ? "M3–M36 kaba ve ince metrik dişler için hatve, diş dibi çapı, gerilme alanı, kılavuz matkabı ve geçiş deliği tablosu. Kör delik derinliği hesabıyla."
      : "M3–M36 coarse and fine metric threads: pitch, minor diameter, stress area, tap drill, and clearance holes, with a blind hole depth calculator.",
    path: ROUTE_PATH,
    locale,
  });
}

function DataTable({ caption, head, rows }: { caption: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-slate-50 text-slate-700">
          <tr>
            {head.map((label) => (
              <th key={label} scope="col" className="px-4 py-3 font-semibold">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-slate-700">
          {rows.map((row) => (
            <tr key={String(row[0])} className="hover:bg-slate-50/70">
              {row.map((cell, index) =>
                index === 0 ? (
                  <th key={index} scope="row" className="whitespace-nowrap px-4 py-3 text-left font-semibold text-slate-900">
                    {cell}
                  </th>
                ) : (
                  <td key={index} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default async function MetricThreadDimensionsPage() {
  const locale = await getLocaleFromCookies();
  const isTr = locale === "tr";
  const tableDates = getReferenceTableDates(ROUTE_PATH);
  const numberLocale = isTr ? "tr-TR" : "en-US";
  const num = (value: number, digits = 0) =>
    value.toLocaleString(numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: Math.max(digits, 2) });
  const fixed = (value: number, digits: number) =>
    value.toLocaleString(numberLocale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const threadName = (label: string) => (isTr ? label.replace(".", ",") : label);
  const heading = "text-lg font-bold text-slate-900 sm:text-xl";
  const body = "max-w-4xl text-sm leading-relaxed text-slate-700";

  return (
    <ReferenceTableShell
      locale={locale}
      path={ROUTE_PATH}
      schemaIdPrefix="metric-threads"
      badgeStandard="ISO 261 · ISO 724 · ISO 273"
      breadcrumbLabel={isTr ? "Metrik Diş Tablosu" : "Metric Thread Table"}
      headline={
        isTr
          ? "Metrik Diş Tablosu (M3–M36): Hatve, Diş Dibi, Kılavuz Matkabı ve Geçiş Deliği"
          : "Metric Thread Table (M3–M36): Pitch, Minor Diameter, Tap Drill, and Clearance Hole"
      }
      title={isTr ? "Metrik Diş Tablosu (M3–M36)" : "Metric Thread Table (M3–M36)"}
      description={
        isTr
          ? "Kaba ve ince metrik dişlerin hatvesi, diş dibi çapı, gerilme alanı, kılavuz matkabı ve geçiş deliği. Bütün ölçüler milimetredir."
          : "Pitch, minor diameter, stress area, tap drill, and clearance hole for coarse and fine metric threads. All lengths are in millimetres."
      }
      datePublished={tableDates?.schemaPublished ?? "2026-12-01T00:00:00Z"}
      dateModified={tableDates?.schemaModified ?? "2026-12-26T00:00:00Z"}
    >
      <section aria-labelledby="hole-finder-heading" className="space-y-4">
        <h2 id="hole-finder-heading" className={heading}>
          {isTr ? "Kılavuz matkabı ve delik derinliği hesabı" : "Find the tap drill and hole depth"}
        </h2>
        <ThreadHoleFinder locale={locale} />
      </section>

      <section aria-labelledby="threads-table-heading" className="space-y-4">
        <h2 id="threads-table-heading" className={heading}>
          {isTr ? "Kaba diş: kılavuz matkabı ve geçiş deliği" : "Coarse threads: tap drill and clearance hole"}
        </h2>
        <p className={body}>
          {isTr
            ? "Kılavuz matkabı, içine diş açılacak deliktir. Geçiş deliği ise cıvatanın serbestçe geçtiği deliktir. Çizimde hatve yazmıyorsa diş kabadır: M8, M8 × 1,25 demektir."
            : "The tap drill makes the hole that will be threaded. The clearance hole lets the bolt pass freely. When a drawing gives no pitch, the thread is coarse: M8 means M8 × 1.25."}
        </p>
        <DataTable
          caption={isTr ? "Kaba metrik dişler için delik çapları" : "Hole diameters for coarse metric threads"}
          head={
            isTr
              ? ["Diş", "Hatve P", "Kılavuz matkabı", "Geçiş deliği: dar", "Normal", "Geniş"]
              : ["Thread", "Pitch P", "Tap drill", "Clearance: close", "Normal", "Loose"]
          }
          rows={COARSE_THREADS.map((thread) => {
            const hole = CLEARANCE_HOLES[thread.nominal];
            return [
              thread.label,
              num(thread.pitch),
              <span key="drill" className="font-semibold text-emerald-700">
                {num(thread.tapDrill)}
              </span>,
              num(hole.close),
              num(hole.normal),
              num(hole.loose),
            ];
          })}
        />
      </section>

      <section aria-labelledby="fine-threads-heading" className="space-y-4">
        <h2 id="fine-threads-heading" className={heading}>
          {isTr ? "İnce diş: matkap çapı ve gerilme alanı" : "Fine threads: tap drill and stress area"}
        </h2>
        <p className={body}>
          {isTr
            ? "İnce diş, ince cidarlı parçada, ayar cıvatasında ve titreşimli yerde seçilir. Aynı çapta gerilme alanı daha büyüktür, ama diş kire ve çaprazlamaya daha duyarlıdır."
            : "Fine threads suit thin walls, adjusting screws, and vibrating joints. The stress area is larger at the same diameter, but the thread is more sensitive to dirt and cross-threading."}
        </p>
        <DataTable
          caption={isTr ? "İnce metrik dişler" : "Fine metric threads"}
          head={
            isTr
              ? ["Diş", "Kılavuz matkabı", "Bölüm çapı d₂", "Diş dibi çapı d₃", "Gerilme alanı (mm²)"]
              : ["Thread", "Tap drill", "Pitch diameter d₂", "Minor diameter d₃", "Stress area (mm²)"]
          }
          rows={FINE_THREADS.map((thread) => {
            const geometry = getThreadGeometry(thread);
            return [
              threadName(thread.label),
              <span key="drill" className="font-semibold text-emerald-700">
                {num(thread.tapDrill)}
              </span>,
              fixed(geometry.pitchDiameter, 3),
              fixed(geometry.boltMinorDiameter, 3),
              fixed(geometry.stressArea, 1),
            ];
          })}
        />
      </section>

      <section aria-labelledby="diameters-heading" className="space-y-4">
        <h2 id="diameters-heading" className={heading}>
          {isTr ? "Kaba diş: diş dibi, bölüm çapı ve gerilme alanı" : "Coarse threads: minor diameter, pitch diameter, stress area"}
        </h2>
        <p className={body}>
          {isTr
            ? "Dayanım hesabında dış çap değil gerilme alanı kullanılır. M12'nin dış çapından bulunan kesit 113 mm², gerilme alanı 84,3 mm²'dir."
            : "Strength calculations use the stress area, not the outside diameter. For M12 the outside diameter gives 113 mm², but the stress area is 84.3 mm²."}
        </p>
        <DataTable
          caption={isTr ? "Kaba metrik dişlerin çapları" : "Diameters of coarse metric threads"}
          head={
            isTr
              ? ["Diş", "Bölüm çapı d₂", "Cıvata diş dibi d₃", "Somun diş dibi D₁", "Gerilme alanı (mm²)"]
              : ["Thread", "Pitch diameter d₂", "Bolt minor diameter d₃", "Nut minor diameter D₁", "Stress area (mm²)"]
          }
          rows={COARSE_THREADS.map((thread) => {
            const geometry = getThreadGeometry(thread);
            return [
              thread.label,
              fixed(geometry.pitchDiameter, 3),
              fixed(geometry.boltMinorDiameter, 3),
              fixed(geometry.nutMinorDiameter, 3),
              <span key="area" className="font-semibold text-emerald-700">
                {fixed(geometry.stressArea, 1)}
              </span>,
            ];
          })}
        />
        <p className="max-w-4xl text-xs leading-relaxed text-slate-500">
          {isTr
            ? "Formüller: d₂ = d – 0,6495·P, d₃ = d – 1,2269·P, D₁ = d – 1,0825·P, Aₛ = π/4 · ((d₂ + d₃)/2)². Kaynak: ISO 68-1, ISO 261, ISO 724, ISO 273 ve ISO 898-1."
            : "Formulas: d₂ = d – 0.6495·P, d₃ = d – 1.2269·P, D₁ = d – 1.0825·P, Aₛ = π/4 · ((d₂ + d₃)/2)². Sources: ISO 68-1, ISO 261, ISO 724, ISO 273, and ISO 898-1."}
        </p>
      </section>

      <section aria-labelledby="engagement-heading" className="space-y-4">
        <h2 id="engagement-heading" className={heading}>
          {isTr ? "Diş en az ne kadar derin olmalı?" : "How deep should the thread be?"}
        </h2>
        <p className={body}>
          {isTr
            ? "Diş boyu yeterliyse aşırı yükte cıvata kopar, gövdedeki diş sıyrılmaz. Kopan cıvatayı değiştirmek, bozulan gövdeyi onarmaktan ucuzdur. 10.9 ve 12.9 cıvatada değerleri %20 artırın."
            : "With enough engagement the bolt breaks before the housing thread strips, and a bolt is cheaper to replace than a housing. Add 20% for class 10.9 and 12.9 bolts."}
        </p>
        <DataTable
          caption={isTr ? "Malzemeye göre diş kavrama boyu" : "Thread engagement by material"}
          head={isTr ? ["Gövde malzemesi", "En az boy", "M8 için", "Not"] : ["Housing material", "Minimum length", "For M8", "Note"]}
          rows={ENGAGEMENT_MATERIALS.map((material) => [
            material.label[locale],
            `${num(material.factor)} × d`,
            `${num(material.factor * 8)} mm`,
            material.note[locale],
          ])}
        />
      </section>

      <section aria-labelledby="identify-heading" className="space-y-4">
        <h2 id="identify-heading" className={heading}>
          {isTr ? "Elinizdeki dişin ölçüsünü bulma" : "Identifying a thread you have in hand"}
        </h2>
        <ol className="max-w-4xl list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
          {(isTr
            ? [
                "Cıvatanın dış çapını kumpasla ölçün. Değer anma çapından 0,1–0,3 mm küçük çıkar: 9,8 mm, M10 demektir.",
                "10 diş tepesi arasındaki mesafeyi ölçüp 9'a bölün. 13,5 mm çıkarsa hatve 1,5 mm'dir.",
                "Somunda iç çapı ölçün ve D₁ sütunuyla karşılaştırın. 8,4–8,7 mm, M10 × 1,5'tir.",
                "Hatve milimetreye uymuyorsa diş inç olabilir. 10 mm'ye yakın 3/8 inç cıvatanın dış çapı 9,5 mm'dir.",
              ]
            : [
                "Measure the outside diameter of the bolt with a caliper. It reads 0.1–0.3 mm below nominal: 9.8 mm means M10.",
                "Measure across 10 thread crests and divide by 9. A reading of 13.5 mm gives a 1.5 mm pitch.",
                "On a nut, measure the inside diameter and compare it with the D₁ column. 8.4–8.7 mm is M10 × 1.5.",
                "If the pitch does not match a metric value, the thread may be inch. A 3/8 in bolt measures 9.5 mm and is easily mistaken for M10.",
              ]
          ).map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
        <h2 className="text-base font-bold text-slate-900">{isTr ? "İlgili sayfalar" : "Related pages"}</h2>
        <ul className="grid gap-2 font-medium text-emerald-700 sm:grid-cols-2">
          {[
            ["/reference/civata-sikma-torku-tablosu", isTr ? "Cıvata sıkma torku tablosu" : "Bolt tightening torque table"],
            ["/tools/bolt-calculator", isTr ? "Cıvata ön yük ve tork hesaplayıcı" : "Bolt preload and torque calculator"],
            ["/tools/bolt-database", isTr ? "Metrik ve inç cıvata ölçüleri" : "Metric and inch bolt dimensions"],
            ["/blog/metrik-ve-inc-vida-adimi-farklari", isTr ? "Metrik ve inç diş farkı" : "Metric and inch thread differences"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link href={withLocalePrefix(href, locale)} className="hover:underline">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </ReferenceTableShell>
  );
}
