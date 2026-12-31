"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import { formatNumber } from "@/utils/number-format";
import { paramChartReport } from "./report";
import type { ChartResult } from "./types";

const COPY = {
  tr: {
    title: "Sonuçlar",
    description: "En büyük yer değiştirmedeki yay kuvveti ve eğrinin noktaları.",
    pointsTitle: "Eğrinin noktaları",
    formulaTitle: "Formül ve değişkenler",
    variables: [
      { symbol: "F", description: "Kuvvet (N)." },
      { symbol: "k", description: "Yay sabiti (N/m)." },
      { symbol: "x", description: "Yer değiştirme (m). Girdi mm'dir, hesapta metreye çevrilir." },
    ],
    notes: [
      "Hooke yasası yalnız yay doğrusal çalışırken geçerlidir.",
      "Basma yayı sarımları birbirine değmeye başlayınca kuvvet bu doğrunun üstüne çıkar.",
    ],
  },
  en: {
    title: "Results",
    description: "The spring force at the largest displacement and the points of the curve.",
    pointsTitle: "Points of the curve",
    formulaTitle: "Formula and variables",
    variables: [
      { symbol: "F", description: "Force (N)." },
      { symbol: "k", description: "Spring stiffness (N/m)." },
      { symbol: "x", description: "Displacement (m). The input is in mm and is converted to meters." },
    ],
    notes: [
      "Hooke's law holds only while the spring behaves linearly.",
      "When the coils of a compression spring start to touch, the force rises above this line.",
    ],
  },
};

export default function ResultSection({ result }: ToolResultProps<ChartResult>) {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const show = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 3 });

  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={paramChartReport.results}
      result={result}
    >
      {result.points.length > 0 ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white px-4 py-3">
          <table className="w-full text-left text-sm">
            <caption className="pb-2 text-left font-semibold text-slate-900">{copy.pointsTitle}</caption>
            <thead className="text-slate-600">
              <tr>
                <th className="pb-1 font-medium">x (mm)</th>
                <th className="pb-1 font-medium">F (N)</th>
              </tr>
            </thead>
            <tbody>
              {result.points.map((point) => (
                <tr key={point.x} className="border-t border-slate-100">
                  <td className="py-1 text-slate-800">{show(point.x)}</td>
                  <td className="py-1 text-slate-800">{show(point.y)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <ExplanationPanel title={copy.formulaTitle} formulas={["F = k * x"]} variables={copy.variables} notes={copy.notes} />
    </ResultFrame>
  );
}
