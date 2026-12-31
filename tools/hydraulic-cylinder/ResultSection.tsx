"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import { hydraulicCylinderReport } from "./report";
import type { HydraulicCylinderResult } from "./types";

const COPY = {
  tr: {
    title: "Sonuçlar",
    description: "Silindirin ileri ve geri hareketindeki kuvvet ve hız.",
    formulaTitle: "Formül ve değişkenler",
    variables: [
      { symbol: "p", description: "Basınç (Pa)." },
      { symbol: "A", description: "Basıncın etkidiği alan (m²): ileride piston, geride halka." },
      { symbol: "Q", description: "Debi (m³/s)." },
    ],
    notes: [
      "Geri harekette alan küçülür: kuvvet düşer, hız artar.",
      "Sürtünme ve geri basınç hesaba katılmaz; gerçek kuvvet genellikle %5–15 daha düşüktür.",
    ],
  },
  en: {
    title: "Results",
    description: "Force and speed of the cylinder when it extends and retracts.",
    formulaTitle: "Formula and variables",
    variables: [
      { symbol: "p", description: "Pressure (Pa)." },
      { symbol: "A", description: "Area under pressure (m²): the piston when extending, the annulus when retracting." },
      { symbol: "Q", description: "Flow rate (m³/s)." },
    ],
    notes: [
      "The area is smaller when retracting, so the force drops and the speed rises.",
      "Friction and back pressure are not included; the real force is usually 5–15% lower.",
    ],
  },
};

export default function ResultSection({ result }: ToolResultProps<HydraulicCylinderResult>) {
  const { locale } = useLocale();
  const copy = COPY[locale];
  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={hydraulicCylinderReport.results}
      result={result}
    >
      <ExplanationPanel
        title={copy.formulaTitle}
        formulas={["F = p * A", "v = Q / A", "P = p * Q"]}
        variables={copy.variables}
        notes={copy.notes}
      />
    </ResultFrame>
  );
}
