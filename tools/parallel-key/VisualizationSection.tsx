"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolVisualizationProps } from "@/tools/_shared/types";
import { formatNumber } from "@/utils/number-format";
import { getParallelKeyCopy } from "./copy";
import { calculateParallelKey, parseParallelKeyInput } from "./logic";
import type { ParallelKeyInput, ParallelKeyResult } from "./types";

/** Pressure and torque for every standard length, with the load that was entered. */
export default function VisualizationSection({ input }: ToolVisualizationProps<ParallelKeyInput, ParallelKeyResult>) {
  const { locale } = useLocale();
  const copy = getParallelKeyCopy(locale).lengthTable;
  const { values } = parseParallelKeyInput(input, locale);
  const show = (value: number | null, digits = 1) => formatNumber(value, locale, { maximumFractionDigits: digits });
  const rows = (values?.standardLengths ?? [])
    .map((length) => ({ length, result: calculateParallelKey({ ...input, keyLength: String(length), locale }) }))
    .filter((row) => row.result.pressure !== null);

  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-base font-semibold text-slate-900">{copy.title}</h3>
        <p className="text-sm text-slate-600">{copy.description}</p>
      </div>
      {rows.length === 0 ? (
        <p className="text-sm text-slate-600">{copy.empty}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-right text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-600">
                {[copy.length, copy.loaded, copy.pressure, copy.use, copy.capacity].map((heading) => (
                  <th key={heading} scope="col" className="px-2 py-2 font-medium">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ length, result }) => {
                const ratio = (result.pressure ?? 0) / (result.allowablePressure ?? 1);
                const percent = show(ratio * 100, 0);
                return (
                  <tr
                    key={length}
                    className={`border-b border-slate-100 ${length === result.recommendedLength ? "bg-emerald-50 font-semibold" : ""}`}
                  >
                    <th scope="row" className="px-2 py-1.5 font-semibold text-slate-900">
                      {show(length)}
                    </th>
                    <td className="px-2 py-1.5">{show(result.loadedLength)}</td>
                    <td className="px-2 py-1.5">{show(result.pressure)}</td>
                    <td className={`px-2 py-1.5 ${ratio > 1 + 1e-9 ? "text-red-700" : "text-slate-900"}`}>
                      {locale === "tr" ? `%${percent}` : `${percent}%`}
                    </td>
                    <td className="px-2 py-1.5">{show(result.torqueCapacity, 0)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
