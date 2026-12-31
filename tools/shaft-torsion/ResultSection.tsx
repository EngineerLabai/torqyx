"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import type { ShaftTorsionResult } from "./types";
import { getShaftTorsionCopy } from "./copy";
import { shaftTorsionReport } from "./report";

export default function ResultSection({ result }: ToolResultProps<ShaftTorsionResult>) {
  const { locale } = useLocale();
  const copy = getShaftTorsionCopy(locale).result;
  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={shaftTorsionReport.results}
      result={result}
    >
      <ExplanationPanel
        title={copy.explanationTitle}
        formulas={["tau = 16T / (pi * d^3)", "theta = T * L / (J * G)", "J = pi * d^4 / 32"]}
        variables={copy.variables}
        notes={copy.notes}
      />
    </ResultFrame>
  );
}
