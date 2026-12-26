"use client";

import { localizeDecimals } from "@/utils/number-format";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getMessages } from "@/utils/messages";
import { withLocalePrefix } from "@/utils/locale-path";
import { trackEvent } from "@/utils/analytics";
import materialsData from "@/data/reference/materials.json";
import threadsData from "@/data/reference/threads.json";
import fitsData from "@/data/reference/fits.json";
import hardnessData from "@/data/reference/hardness.json";
import surfaceFinishData from "@/data/reference/surface-finish.json";
import frictionQuickData from "@/data/reference/friction-quick.json";
import siPrefixesData from "@/data/reference/si-prefixes.json";

type LocalizedText = { tr: string; en: string };

type ReferenceColumn = {
  key: string;
  label: LocalizedText;
};

type ReferenceSection = {
  id: string;
  title: LocalizedText;
  description?: LocalizedText;
  columns: ReferenceColumn[];
  rows: Array<Record<string, unknown>>;
  note?: LocalizedText;
  layout?: "table" | "cards";
};

type ReferenceLink = {
  href: string;
  label: LocalizedText;
};

type SectionWithRows = ReferenceSection & { filteredRows: Array<Record<string, unknown>> };

const SECTIONS: ReferenceSection[] = [
  threadsData,
  fitsData,
  hardnessData,
  surfaceFinishData,
  frictionQuickData,
  siPrefixesData,
  materialsData,
];

const SECTION_LINKS: Record<string, ReferenceLink[]> = {
  materials: [
    {
      href: "/tools/material-cards",
      label: { tr: "Malzeme Kartlarına git", en: "Go to Material Cards" },
    },
  ],
  threads: [
    {
      href: "/reference/civata-sikma-torku-tablosu",
      label: { tr: "Cıvata Sıkma Torku Tablosu", en: "Bolt Tightening Torque Table" },
    },
    {
      href: "/tools/bolt-calculator",
      label: { tr: "Cıvata Boyut & Tork", en: "Bolt Size & Torque" },
    },
    {
      href: "/tools/bolt-database",
      label: { tr: "Cıvata Veri Merkezi", en: "Bolt Data Center" },
    },
  ],
  "friction-quick": [
    {
      href: "/tools/bolt-calculator",
      label: { tr: "Cıvata Boyut & Tork", en: "Bolt Size & Torque" },
    },
  ],
  fits: [
    {
      href: "/reference/kama-olculeri-ve-tolerans-tablosu",
      label: { tr: "Paralel Kama ve Tolerans Tablosu (DIN 6885-1)", en: "Parallel Key & Tolerance Table (DIN 6885-1)" },
    },
    {
      href: "/tools/materials-manufacturing",
      label: { tr: "Malzeme ve İmalat", en: "Materials & Manufacturing" },
    },
  ],
  "si-prefixes": [
    {
      href: "/tools/unit-converter",
      label: { tr: "Birim Dönüştürücü", en: "Unit Converter" },
    },
  ],
};

const isLocalized = (value: unknown): value is LocalizedText =>
  Boolean(value && typeof value === "object" && "tr" in value && "en" in value);

const getLocalized = (value: unknown, locale: "tr" | "en") => {
  if (value === null || value === undefined) return "";
  if (isLocalized(value)) return value[locale];
  return String(value);
};

const formatValue = (value: unknown, locale: "tr" | "en") => {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "number" && Number.isFinite(value)) {
    return value.toLocaleString(locale === "tr" ? "tr-TR" : "en-US", {
      maximumFractionDigits: 4,
    });
  }
  if (isLocalized(value)) return value[locale];
  return localizeDecimals(String(value), locale);
};

const escapeCsvValue = (value: string) => {
  if (value.includes("\"") || value.includes(",") || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function copyToClipboard(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const textArea = document.createElement("textarea");
  textArea.value = text;
  textArea.setAttribute("readonly", "true");
  textArea.style.position = "absolute";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.select();
  const copied = document.execCommand("copy");
  document.body.removeChild(textArea);
  if (!copied) {
    throw new Error("Clipboard copy failed.");
  }
}

export default function ReferenceCenter() {
  const { locale } = useLocale();
  const copy = getMessages(locale).pages.reference;
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<{ tone: "ok" | "error"; text: string } | null>(null);
  const trackedSearches = useRef(new Set<string>());

  const localeLower = locale === "tr" ? "tr-TR" : "en-US";
  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLocaleLowerCase(localeLower);

  useEffect(() => {
    if (!status) return;
    const timeoutId = window.setTimeout(() => setStatus(null), 1800);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const filteredSections: SectionWithRows[] = SECTIONS.map((section) => {
    if (!normalizedQuery) {
      return { ...section, filteredRows: section.rows };
    }
    const filteredRows = section.rows.filter((row) => {
      const searchText = section.columns
        .map((column) => getLocalized(row[column.key], locale))
        .join(" ")
        .toLocaleLowerCase(localeLower);
      return searchText.includes(normalizedQuery);
    });
    return { ...section, filteredRows };
  });
  const matchedRowCount = filteredSections.reduce((total, section) => total + section.filteredRows.length, 0);

  useEffect(() => {
    if (normalizedQuery.length < 2) return;
    const key = `${locale}:${normalizedQuery}:${matchedRowCount}`;
    if (trackedSearches.current.has(key)) return;
    trackedSearches.current.add(key);
    trackEvent("reference_search", {
      query_length: normalizedQuery.length,
      result_count: matchedRowCount,
    });
  }, [locale, matchedRowCount, normalizedQuery]);

  const highlightedValue = (value: string): ReactNode => {
    if (!trimmedQuery) return value;
    const pattern = new RegExp(escapeRegExp(trimmedQuery), "ig");
    const segments: ReactNode[] = [];
    let cursor = 0;
    let match = pattern.exec(value);

    while (match) {
      const startIndex = match.index;
      const matchedText = value.slice(startIndex, startIndex + match[0].length);
      if (startIndex > cursor) {
        segments.push(value.slice(cursor, startIndex));
      }
      segments.push(
        <mark key={`${startIndex}-${matchedText}`} className="rounded bg-amber-200/70 px-0.5 text-slate-900">
          {matchedText}
        </mark>,
      );
      cursor = startIndex + match[0].length;
      match = pattern.exec(value);
    }

    if (cursor < value.length) {
      segments.push(value.slice(cursor));
    }

    return segments.length === 0 ? value : segments;
  };

  const handleExport = (section: ReferenceSection, rows: Array<Record<string, unknown>>) => {
    const header = section.columns.map((column) => getLocalized(column.label, locale));
    const lines = rows.map((row) =>
      section.columns
        .map((column) => escapeCsvValue(getLocalized(row[column.key], locale)))
        .join(","),
    );
    const csv = [header.join(","), ...lines].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${section.id}-${locale}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopyTable = async (section: ReferenceSection, rows: Array<Record<string, unknown>>) => {
    const header = section.columns.map((column) => getLocalized(column.label, locale)).join("\t");
    const lines = rows.map((row) =>
      section.columns.map((column) => getLocalized(row[column.key], locale)).join("\t"),
    );
    const text = [header, ...lines].join("\n");
    try {
      await copyToClipboard(text);
      setStatus({ tone: "ok", text: copy.copyTableSuccess });
    } catch {
      setStatus({ tone: "error", text: copy.copyError });
    }
  };

  const handleCopyRow = async (section: ReferenceSection, row: Record<string, unknown>) => {
    const text = section.columns
      .map((column) => `${getLocalized(column.label, locale)}: ${getLocalized(row[column.key], locale)}`)
      .join("\n");
    try {
      await copyToClipboard(text);
      setStatus({ tone: "ok", text: copy.copyRowSuccess });
    } catch {
      setStatus({ tone: "error", text: copy.copyError });
    }
  };

  return (
    <div className="grid w-full min-w-0 gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="hidden min-w-0 lg:block">
        <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-600">{copy.sidebarTitle}</p>
          <p className="mt-1 text-xs text-slate-600">{copy.sidebarDescription}</p>
          <nav className="mt-4 space-y-1">
            {filteredSections.map((section) => (
              <a
                key={`side-${section.id}`}
                href={`#${section.id}`}
                className="flex items-center justify-between rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50"
              >
                <span>{section.title[locale]}</span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                  {section.filteredRows.length}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </aside>

      <div className="min-w-0 space-y-6">
        <section className="w-full min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">{copy.badge}</p>
              <h2 className="text-xl font-semibold text-slate-900">{copy.searchTitle}</h2>
              <p className="text-sm text-slate-600">{copy.searchDescription}</p>
            </div>
            <div className="flex flex-col gap-3">
              <label className="text-xs font-semibold text-slate-700" htmlFor="reference-search">
                {copy.searchLabel}
              </label>
              <input
                id="reference-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-emerald-300 focus:ring-2 focus:ring-emerald-100"
               aria-label={copy.searchPlaceholder}/>
            </div>
            <div className="flex flex-wrap gap-2 lg:hidden">
              {filteredSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                >
                  <span>{section.title[locale]}</span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                    {section.filteredRows.length}
                  </span>
                </a>
              ))}
            </div>
            {status ? (
              <p className={`text-xs ${status.tone === "ok" ? "text-emerald-700" : "text-rose-700"}`}>
                {status.text}
              </p>
            ) : null}
          </div>
        </section>

        {filteredSections.map((section) => (
          <section key={section.id} id={section.id} className="min-w-0 scroll-mt-24 space-y-4">
            <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <h2 className="text-lg font-semibold text-slate-900">{section.title[locale]}</h2>
                {section.description ? <p className="text-sm text-slate-600">{section.description[locale]}</p> : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyTable(section, section.filteredRows)}
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
                >
                  {copy.copyTableCta}
                </button>
                <button
                  type="button"
                  onClick={() => handleExport(section, section.filteredRows)}
                  className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
                >
                  {copy.exportCta}
                </button>
              </div>
            </div>

            {section.note ? (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-700">
                {section.note[locale]}
              </div>
            ) : null}

            {SECTION_LINKS[section.id]?.length ? (
              <div className="flex flex-wrap gap-2">
                {SECTION_LINKS[section.id].map((link) => (
                  <Link
                    key={link.href}
                    href={withLocalePrefix(link.href, locale)}
                    className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-700"
                  >
                    {link.label[locale]}
                  </Link>
                ))}
              </div>
            ) : null}

            {section.filteredRows.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-sm text-slate-500">
                {copy.emptyState}
              </div>
            ) : section.layout === "cards" ? (
              <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {section.filteredRows.map((row, index) => (
                  <div
                    key={`${section.id}-card-${index}`}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="text-xs font-semibold text-slate-900">
                      {highlightedValue(formatValue(row[section.columns[0].key], locale))}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-emerald-700">
                      {highlightedValue(formatValue(row[section.columns[1].key], locale))}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-600">
                      {highlightedValue(formatValue(row[section.columns[2].key], locale))}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopyRow(section, row)}
                      className="mt-3 rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {copy.copyRowCta}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
                <table className="min-w-full border-collapse text-left text-xs">
                  <thead className="bg-slate-50 text-[11px] font-semibold text-slate-600">
                    <tr>
                      {section.columns.map((column) => (
                        <th key={`${section.id}-${column.key}`} className="border-b border-slate-200 px-4 py-3">
                          {column.label[locale]}
                        </th>
                      ))}
                      <th className="border-b border-slate-200 px-4 py-3">{copy.actionsColumn}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {section.filteredRows.map((row, index) => (
                      <tr key={`${section.id}-${index}`} className="border-b border-slate-100 last:border-b-0">
                        {section.columns.map((column) => (
                          <td key={`${section.id}-${index}-${column.key}`} className="px-4 py-2 text-slate-700">
                            {highlightedValue(formatValue(row[column.key], locale))}
                          </td>
                        ))}
                        <td className="px-4 py-2 text-slate-700">
                          <button
                            type="button"
                            onClick={() => handleCopyRow(section, row)}
                            className="rounded-full border border-slate-300 bg-white px-3 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-50"
                          >
                            {copy.copyRowCta}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <h2 className="text-sm font-semibold text-slate-900">{copy.blueprintTitle}</h2>
            <p className="mt-1 text-xs text-slate-600">{copy.blueprintDescription}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { title: copy.bearingBlueprint, image: "/images/rulman-blueprint.webp" },
              { title: copy.hydraulicBlueprint, image: "/images/hydraulic-circuit.webp" },
            ].map((blueprint) => (
              <div
                key={blueprint.title}
                className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-48 w-full bg-slate-100">
                  <Image
                    src={blueprint.image}
                    alt={blueprint.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    loading="lazy"
                    className="object-contain"
                  />
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-semibold text-slate-900">{blueprint.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700">
          {copy.disclaimer}
        </section>
      </div>
    </div>
  );
}
