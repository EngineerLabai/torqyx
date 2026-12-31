"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import {
  PARALLEL_KEY_DEFINITIONS,
  PERMISSIBLE_PRESSURE,
  calculateKeyCapacity,
  getKeyCalculatorUrl,
} from "@/data/parallel-key-table";
import type { KeyForm } from "@/lib/parallel-key-strength";
import { formatNumber, localizeDecimals, parseEngineeringNumber } from "@/utils/number-format";

type RangeCategory = "all" | "small" | "medium" | "heavy";
type HubMaterial = keyof typeof PERMISSIBLE_PRESSURE;

const COPY = {
  tr: {
    searchLabel: "Mil çapı veya kama ölçüsü",
    searchPlaceholder: "Örneğin 40 veya 12x8",
    rangeLabel: "Çap aralığı",
    ranges: { all: "Hepsi (6–500 mm)", small: "6–22 mm", medium: "22–85 mm", heavy: "85–500 mm" },
    formLabel: "Kama tipi",
    forms: { A: "A: iki ucu yuvarlak", B: "B: iki ucu düz" },
    materialLabel: "Göbek",
    materials: { steel: "Çelik (100 MPa)", castIron: "Pik döküm (60 MPa)" },
    showing: (shown: number, total: number) => `${total} ölçüden ${shown} tanesi gösteriliyor`,
    reset: "Filtreleri temizle",
    headers: {
      shaft: "Mil d (mm)",
      section: "Kama b × h",
      t1: "Mil kanalı t₁",
      t2: "Göbek kanalı t₂",
      lengths: "Boylar L (mm)",
      torque: "Tork (N·m)",
      action: "Hesap",
    },
    radius: (value: string) => `köşe r ${value}`,
    example: (length: string, loaded: string) => `L = ${length}, taşıyan ${loaded}`,
    forShaft: (diameter: string) => `d = ${diameter} mm için`,
    footnote:
      "Tork; tek kama, yük katsayısı 1 ve göbekte seçilen basınç içindir. Taşıyan boy en çok 1,3 · d alınmıştır.",
    calculate: "Hesapla",
    calculateLabel: (size: string) => `${size} kamayı hesaplayıcıda aç`,
    empty: "Bu aramaya uyan kama yok. 6 ile 500 mm arasında bir çap ya da 12x8 gibi bir kesit yazın.",
    ctaTitle: "Kendi torkunuzla hesaplayın",
    ctaText: "Gereken kama boyunu, ezilme ve kesme gerilmesini mil çapı ve torktan bulun.",
    ctaButton: "Kama hesabını aç",
  },
  en: {
    searchLabel: "Shaft diameter or key size",
    searchPlaceholder: "For example 40 or 12x8",
    rangeLabel: "Diameter range",
    ranges: { all: "All (6–500 mm)", small: "6–22 mm", medium: "22–85 mm", heavy: "85–500 mm" },
    formLabel: "Key form",
    forms: { A: "A: both ends round", B: "B: both ends square" },
    materialLabel: "Hub",
    materials: { steel: "Steel (100 MPa)", castIron: "Gray cast iron (60 MPa)" },
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} sizes`,
    reset: "Clear filters",
    headers: {
      shaft: "Shaft d (mm)",
      section: "Key b × h",
      t1: "Shaft keyway t₁",
      t2: "Hub keyway t₂",
      lengths: "Lengths L (mm)",
      torque: "Torque (N·m)",
      action: "Calculator",
    },
    radius: (value: string) => `corner r ${value}`,
    example: (length: string, loaded: string) => `L = ${length}, loaded ${loaded}`,
    forShaft: (diameter: string) => `for d = ${diameter} mm`,
    footnote:
      "The torque is for one key, an application factor of 1, and the chosen pressure on the hub. At most 1.3 · d counts as loaded length.",
    calculate: "Calculate",
    calculateLabel: (size: string) => `Open the ${size} key in the calculator`,
    empty: "No key matches this search. Enter a diameter between 6 and 500 mm or a section such as 12x8.",
    ctaTitle: "Calculate with your own torque",
    ctaText: "Get the key length you need and the bearing and shear stress from the shaft diameter and torque.",
    ctaButton: "Open the key calculator",
  },
} as const;

const SELECT =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 sm:text-sm";
const LABEL = "block text-sm font-medium text-slate-700";

export default function KeyTableClient() {
  const { locale } = useLocale();
  const copy = COPY[locale];

  const [query, setQuery] = useState("");
  const [range, setRange] = useState<RangeCategory>("all");
  const [form, setForm] = useState<KeyForm>("A");
  const [material, setMaterial] = useState<HubMaterial>("steel");
  const show = (value: number, digits = 1) => formatNumber(value, locale, { maximumFractionDigits: digits });

  const rows = useMemo(() => {
    const text = query.trim().toLowerCase().replace(/\s+/g, "").replace(/[×*]/g, "x").replace(/mm$/, "");
    const diameter = parseEngineeringNumber(text, { locale });

    return PARALLEL_KEY_DEFINITIONS.filter((def, index) => {
      if (range === "small" && def.dMax > 22) return false;
      if (range === "medium" && (def.dMin < 22 || def.dMax > 85)) return false;
      if (range === "heavy" && def.dMin < 85) return false;
      if (!text) return true;
      if (text.includes("x")) return `${def.b}x${def.h}`.startsWith(text);
      return diameter !== null && diameter <= def.dMax && (index === 0 ? diameter >= def.dMin : diameter > def.dMin);
    });
  }, [query, range, locale]);

  const isFiltered = query.trim() !== "" || range !== "all" || form !== "A" || material !== "steel";
  const reset = () => {
    setQuery("");
    setRange("all");
    setForm("A");
    setMaterial("steel");
  };

  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="key-search" className={LABEL}>
              {copy.searchLabel}
            </label>
            <input
              id="key-search"
              type="text"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={copy.searchPlaceholder}
              className={SELECT}
            />
          </div>
          <div className="col-span-2 sm:col-span-1">
            <label htmlFor="key-range" className={LABEL}>
              {copy.rangeLabel}
            </label>
            <select id="key-range" value={range} onChange={(event) => setRange(event.target.value as RangeCategory)} className={SELECT}>
              {(["all", "small", "medium", "heavy"] as const).map((value) => (
                <option key={value} value={value}>
                  {copy.ranges[value]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="key-form" className={LABEL}>
              {copy.formLabel}
            </label>
            <select id="key-form" value={form} onChange={(event) => setForm(event.target.value as KeyForm)} className={SELECT}>
              {(["A", "B"] as const).map((value) => (
                <option key={value} value={value}>
                  {copy.forms[value]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="key-material" className={LABEL}>
              {copy.materialLabel}
            </label>
            <select
              id="key-material"
              value={material}
              onChange={(event) => setMaterial(event.target.value as HubMaterial)}
              className={SELECT}
            >
              {(["steel", "castIron"] as const).map((value) => (
                <option key={value} value={value}>
                  {copy.materials[value]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
          <span role="status">{copy.showing(rows.length, PARALLEL_KEY_DEFINITIONS.length)}</span>
          {isFiltered ? (
            <button
              type="button"
              onClick={reset}
              className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
            >
              {copy.reset}
            </button>
          ) : null}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">{copy.empty}</p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm text-slate-700">
              <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
                <tr>
                  {[
                    copy.headers.shaft,
                    copy.headers.section,
                    copy.headers.t1,
                    copy.headers.t2,
                    copy.headers.lengths,
                    copy.headers.torque,
                    copy.headers.action,
                  ].map((heading, index) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`px-3 py-3 font-semibold ${index === 0 ? "sticky left-0 z-10 bg-slate-50" : ""} ${index === 5 ? "text-right" : ""}`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((def) => {
                  const capacity = calculateKeyCapacity({
                    shaftDiameter: def.dNominal,
                    keyWidth: def.b,
                    keyHeight: def.h,
                    t1: def.t1,
                    length: def.defaultLength,
                    shape: form,
                  });
                  const torque = material === "steel" ? capacity.torqueSteelNm : capacity.torqueCastIronNm;
                  const size = `${def.b} × ${def.h}`;
                  const depthTolerance = localizeDecimals(def.tolDepth, locale);

                  return (
                    <tr key={def.id} className="group hover:bg-slate-50">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 whitespace-nowrap bg-white px-3 py-2.5 text-left font-semibold text-slate-900 group-hover:bg-slate-50"
                      >
                        {def.dMin}–{def.dMax}
                      </th>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <span className="font-semibold text-slate-900">{size}</span>
                        <span className="block text-xs text-slate-500">{copy.radius(localizeDecimals(def.cornerRadius, locale))}</span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <span className="font-medium text-slate-900">{show(def.t1)}</span>
                        <span className="block text-xs text-slate-500">{depthTolerance}</span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <span className="font-medium text-slate-900">{show(def.t2)}</span>
                        <span className="block text-xs text-slate-500">{depthTolerance}</span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        {def.standardLengths[0]}–{def.standardLengths[def.standardLengths.length - 1]}
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5 text-right">
                        <span className="font-semibold text-slate-900">{show(torque, torque < 100 ? 1 : 0)}</span>
                        <span className="block text-xs text-slate-500">
                          {copy.forShaft(show(def.dNominal))}, {copy.example(show(def.defaultLength), show(capacity.leff))}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-3 py-2.5">
                        <Link
                          href={getKeyCalculatorUrl(locale, {
                            shaftDiameter: def.dNominal,
                            keyLength: def.defaultLength,
                            torque: Math.max(1, Math.floor(torque)),
                          })}
                          aria-label={copy.calculateLabel(size)}
                          className="font-semibold text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-700"
                        >
                          {copy.calculate}
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="border-t border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">{copy.footnote}</p>
        </div>
      )}

      <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{copy.ctaTitle}</h3>
          <p className="mt-1 text-slate-700">{copy.ctaText}</p>
        </div>
        <Link
          href={getKeyCalculatorUrl(locale, { shaftDiameter: 40, keyLength: 56, torque: 200 }).split("#")[0]}
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white transition hover:bg-emerald-800"
        >
          {copy.ctaButton}
        </Link>
      </div>
    </div>
  );
}
