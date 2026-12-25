"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/utils/locale";
import { formatMessage, getMessages } from "@/utils/messages";
import type { MaterialCategory, MaterialEntry } from "@/src/data/materials/types";
import { localizeMaterialStandard, resolveMaterialNotes } from "@/src/data/materials";

const CATEGORY_ALL = "all" as const;

const CATEGORY_ORDER: MaterialCategory[] = [
  "steel",
  "stainless",
  "tool",
  "cast-iron",
  "aluminum",
  "copper",
  "nickel",
  "titanium",
  "magnesium",
  "plastics",
  "elastomer",
  "composites",
];

/** Every property is shown in the list itself; the per-material pages only repeated these six numbers. */
const NUMERIC_COLUMNS = [
  { key: "density", digits: 0 },
  { key: "E", digits: 1 },
  { key: "G", digits: 1 },
  { key: "yield", digits: 0 },
  { key: "UTS", digits: 0 },
  { key: "alpha", digits: 1 },
] as const;

type MaterialsLibraryClientProps = {
  materials: MaterialEntry[];
  locale: Locale;
};

type IndexedMaterial = MaterialEntry & {
  categoryLabel: string;
  standardLabel: string;
  searchText: string;
};

const parseNumber = (value: string) => {
  // Number("") is 0, which turned an empty "max" filter into "max 0" and hid every material.
  if (!value.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const formatNumber = (value: number | null, locale: Locale, options?: Intl.NumberFormatOptions) => {
  if (value === null || !Number.isFinite(value)) return "—";
  return value.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", options);
};

export default function MaterialsLibraryClient({ materials, locale }: MaterialsLibraryClientProps) {
  const copy = getMessages(locale).pages.materials;
  const localeLower = locale === "tr" ? "tr-TR" : "en-US";

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<typeof CATEGORY_ALL | MaterialCategory>(CATEGORY_ALL);
  const [yieldMin, setYieldMin] = useState("");
  const [yieldMax, setYieldMax] = useState("");
  const [modulusMin, setModulusMin] = useState("");
  const [modulusMax, setModulusMax] = useState("");

  const normalizedQuery = query.trim().toLocaleLowerCase(localeLower);
  const yieldMinValue = parseNumber(yieldMin);
  const yieldMaxValue = parseNumber(yieldMax);
  const modulusMinValue = parseNumber(modulusMin);
  const modulusMaxValue = parseNumber(modulusMax);

  const indexedMaterials = useMemo<IndexedMaterial[]>(() => {
    return materials.map((material) => {
      const categoryLabel = copy.categories[material.category] ?? material.category;
      const standardLabel = localizeMaterialStandard(material.standard, locale);
      const localizedNotes = resolveMaterialNotes(material.notes, locale);
      const searchText = [
        material.name,
        material.standard,
        standardLabel,
        material.category,
        categoryLabel,
        localizedNotes,
      ]
        .join(" ")
        .toLocaleLowerCase(localeLower);
      return { ...material, categoryLabel, standardLabel, searchText };
    });
  }, [materials, copy.categories, locale, localeLower]);

  const filtered = useMemo(() => {
    const matches = indexedMaterials.filter((material) => {
      if (category !== CATEGORY_ALL && material.category !== category) return false;
      if (normalizedQuery && !material.searchText.includes(normalizedQuery)) return false;

      if (yieldMinValue !== null) {
        if (material.yield === null || material.yield < yieldMinValue) return false;
      }
      if (yieldMaxValue !== null) {
        if (material.yield === null || material.yield > yieldMaxValue) return false;
      }
      if (modulusMinValue !== null && material.E < modulusMinValue) return false;
      if (modulusMaxValue !== null && material.E > modulusMaxValue) return false;

      return true;
    });

    return matches.sort(
      (a, b) =>
        CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category) ||
        a.name.localeCompare(b.name, localeLower),
    );
  }, [indexedMaterials, category, normalizedQuery, yieldMinValue, yieldMaxValue, modulusMinValue, modulusMaxValue, localeLower]);

  const handleClear = () => {
    setQuery("");
    setCategory(CATEGORY_ALL);
    setYieldMin("");
    setYieldMax("");
    setModulusMin("");
    setModulusMax("");
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="space-y-4">
          <div className="space-y-2">
            <h2 className="text-lg font-semibold text-slate-900">{copy.search.title}</h2>
            <p className="text-sm text-slate-600">{copy.search.description}</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-700">{copy.search.label}</label>
              <input
                type="search"
                inputMode="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.search.placeholder}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
               aria-label={copy.search.placeholder}/>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-slate-700">{copy.filters.categoryLabel}</label>
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value as typeof CATEGORY_ALL | MaterialCategory)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
               aria-label={copy.filters.categoryLabel}>
                <option value={CATEGORY_ALL}>{copy.filters.allCategories}</option>
                {CATEGORY_ORDER.map((value) => (
                  <option key={value} value={value}>
                    {copy.categories[value] ?? value}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <div className="space-y-2">
              <label className="text-[11px] font-medium text-slate-700">{copy.filters.yieldLabel}</label>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="number"
                  value={yieldMin}
                  onChange={(event) => setYieldMin(event.target.value)}
                  placeholder={copy.filters.yieldMin}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
                  min={0}
                 aria-label={copy.filters.yieldMin}/>
                <input
                  type="number"
                  value={yieldMax}
                  onChange={(event) => setYieldMax(event.target.value)}
                  placeholder={copy.filters.yieldMax}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
                  min={0}
                 aria-label={copy.filters.yieldMax}/>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-medium text-slate-700">{copy.filters.modulusLabel}</label>
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="number"
                  value={modulusMin}
                  onChange={(event) => setModulusMin(event.target.value)}
                  placeholder={copy.filters.modulusMin}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
                  min={0}
                  step="any"
                 aria-label={copy.filters.modulusMin}/>
                <input
                  type="number"
                  value={modulusMax}
                  onChange={(event) => setModulusMax(event.target.value)}
                  placeholder={copy.filters.modulusMax}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30"
                  min={0}
                  step="any"
                 aria-label={copy.filters.modulusMax}/>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span>{formatMessage(copy.results.countLabel, { count: filtered.length })}</span>
            <button
              type="button"
              onClick={handleClear}
              className="rounded-full border border-slate-200 px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 hover:text-slate-800"
            >
              {copy.filters.clear}
            </button>
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center">
          <p className="text-sm font-semibold text-slate-700">{copy.results.emptyTitle}</p>
          <p className="mt-1 text-xs text-slate-500">{copy.results.emptyDescription}</p>
        </section>
      ) : (
        <section className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[820px] text-left text-xs text-slate-700">
            <caption className="sr-only">{copy.title}</caption>
            <thead className="bg-slate-50 text-[11px] text-slate-600">
              <tr>
                <th scope="col" className="px-3 py-2 font-semibold">{locale === "tr" ? "Malzeme" : "Material"}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{copy.labels.standard}</th>
                <th scope="col" className="px-3 py-2 font-semibold">{copy.labels.category}</th>
                {NUMERIC_COLUMNS.map((column) => (
                  <th key={column.key} scope="col" className="px-3 py-2 text-right font-semibold">
                    {copy.labels[column.key]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((material) => (
                <tr key={material.id} className="border-t border-slate-100">
                  <th scope="row" className="whitespace-nowrap px-3 py-2 font-semibold text-slate-900">
                    {material.name}
                  </th>
                  <td className="px-3 py-2">{material.standardLabel}</td>
                  <td className="px-3 py-2">{material.categoryLabel}</td>
                  {NUMERIC_COLUMNS.map((column) => (
                    <td key={column.key} className="px-3 py-2 text-right font-mono text-slate-900">
                      {formatNumber(material[column.key], locale, { maximumFractionDigits: column.digits })}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <section className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-xs text-amber-700">
        {copy.disclaimer}
      </section>
    </div>
  );
}
