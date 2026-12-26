"use client";

import { useMemo, useState } from "react";
import {
  CLEARANCE_HOLES,
  COARSE_THREADS,
  ENGAGEMENT_MATERIALS,
  FINE_THREADS,
  getBlindHoleDepth,
} from "@/lib/reference/metric-threads";
import type { Locale } from "@/utils/locale";

const THREADS = [...COARSE_THREADS, ...FINE_THREADS].sort((a, b) => a.nominal - b.nominal || b.pitch - a.pitch);

const COPY = {
  tr: {
    thread: "Diş",
    material: "Diş açılacak malzeme",
    coarse: "kaba",
    fine: "ince",
    tapDrill: "Kılavuz matkabı",
    clearance: "Geçiş deliği (normal)",
    threadDepth: "En az diş derinliği",
    drillDepth: "Kör delikte matkap derinliği",
    note: "Matkap derinliği, kılavuzun ağız payı için yaklaşık 5 hatve fazladır. Yer darsa ezme kılavuz veya dip kılavuzu gerekir.",
  },
  en: {
    thread: "Thread",
    material: "Material being tapped",
    coarse: "coarse",
    fine: "fine",
    tapDrill: "Tap drill",
    clearance: "Clearance hole (normal)",
    threadDepth: "Minimum thread depth",
    drillDepth: "Drill depth, blind hole",
    note: "The drill goes about 5 pitches deeper to leave room for the tap lead. Use a bottoming or forming tap when space is tight.",
  },
} as const;

/** Picks the tap drill, clearance hole and blind hole depth for one thread and material. */
export default function ThreadHoleFinder({ locale }: { locale: Locale }) {
  const copy = COPY[locale];
  const [threadLabel, setThreadLabel] = useState("M8");
  const [materialId, setMaterialId] = useState<string>("steel");

  const thread = THREADS.find((item) => item.label === threadLabel) ?? THREADS[0];
  const material = ENGAGEMENT_MATERIALS.find((item) => item.id === materialId) ?? ENGAGEMENT_MATERIALS[0];
  const format = useMemo(
    () => new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", { maximumFractionDigits: 2 }),
    [locale],
  );
  const mm = (value: number) => `${format.format(value)} mm`;
  const depth = getBlindHoleDepth(thread, material.factor);

  const results = [
    { label: copy.tapDrill, value: mm(thread.tapDrill), strong: true },
    { label: copy.clearance, value: mm(CLEARANCE_HOLES[thread.nominal].normal) },
    { label: copy.threadDepth, value: mm(depth.threadDepth) },
    { label: copy.drillDepth, value: mm(depth.drillDepth) },
  ];
  const selectClass =
    "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100";

  return (
    <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-semibold text-slate-700">
          <span>{copy.thread}</span>
          <select value={thread.label} onChange={(event) => setThreadLabel(event.target.value)} className={selectClass}>
            {THREADS.map((item) => (
              <option key={item.label} value={item.label}>
                {`${item.series === "coarse" ? `${item.label} (${copy.coarse}` : `${item.label.replace(".", locale === "tr" ? "," : ".")} (${copy.fine}`}, P = ${format.format(item.pitch)})`}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1.5 text-xs font-semibold text-slate-700">
          <span>{copy.material}</span>
          <select value={material.id} onChange={(event) => setMaterialId(event.target.value)} className={selectClass}>
            {ENGAGEMENT_MATERIALS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label[locale]}
              </option>
            ))}
          </select>
        </label>
      </div>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {results.map((item) => (
          <div key={item.label} className="rounded-xl border border-slate-200 bg-white p-3">
            <dt className="text-xs text-slate-500">{item.label}</dt>
            <dd className={`mt-1 text-lg font-bold ${item.strong ? "text-emerald-700" : "text-slate-900"}`}>{item.value}</dd>
          </div>
        ))}
      </dl>
      <p className="text-xs leading-relaxed text-slate-600">{copy.note}</p>
    </div>
  );
}
