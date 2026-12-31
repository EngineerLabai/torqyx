"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import { filletWeldReport } from "./report";
import type { FilletWeldResult } from "./types";

const COPY = {
  tr: {
    title: "Sonuçlar",
    description: "Gereken kenar boyu, boğaz kalınlığı ve varsa mevcut kaynağın gerilmesi.",
    explanationTitle: "Formül ve değişkenler",
    formulas: ["z = F / (0,707 * L * sigma_em)", "a = 0,707 * z", "sigma = F / (0,707 * z * L)"],
    variables: [
      { symbol: "F", description: "Toplam yük (N)." },
      { symbol: "L", description: "Toplam kaynak boyu (mm)." },
      { symbol: "z", description: "Kaynağın kenar boyu (mm)." },
      { symbol: "a", description: "Boğaz kalınlığı (mm): kaynağın en dar kesiti." },
      { symbol: "sigma_em", description: "İzin verilen gerilme (MPa)." },
    ],
    notes: [
      "Eşit kenarlı, 45° köşe kaynakta boğaz kalınlığı kenar boyunun 0,707 katıdır.",
      "Avrupa çizimlerinde kaynak çoğu zaman a ile verilir: a = 4 mm, z = 5,7 mm demektir.",
    ],
  },
  en: {
    title: "Results",
    description: "Required leg size, throat, and the stress in the existing weld if you entered one.",
    explanationTitle: "Formula and variables",
    formulas: ["z = F / (0.707 * L * sigma_allow)", "a = 0.707 * z", "sigma = F / (0.707 * z * L)"],
    variables: [
      { symbol: "F", description: "Total load (N)." },
      { symbol: "L", description: "Total weld length (mm)." },
      { symbol: "z", description: "Leg size of the weld (mm)." },
      { symbol: "a", description: "Throat (mm): the narrowest section of the weld." },
      { symbol: "sigma_allow", description: "Allowable stress (MPa)." },
    ],
    notes: [
      "In an equal-leg 45° fillet weld, the throat is 0.707 times the leg size.",
      "European drawings often give a: a = 4 mm means z = 5.7 mm.",
    ],
  },
};

export default function ResultSection({ result }: ToolResultProps<FilletWeldResult>) {
  const { locale } = useLocale();
  const copy = COPY[locale];

  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={filletWeldReport.results}
      result={result}
    >
      <ExplanationPanel
        title={copy.explanationTitle}
        formulas={copy.formulas}
        variables={copy.variables}
        notes={copy.notes}
      />
    </ResultFrame>
  );
}
