"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import type { HeatResult } from "./types";
import { getBasicEngineeringCopy } from "./copy";
import { basicEngineeringReport } from "./report";

export default function ResultSection({ result }: ToolResultProps<HeatResult>) {
  const { locale } = useLocale();
  const copy = getBasicEngineeringCopy(locale).result;
  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={basicEngineeringReport.results}
      result={result}
    >
      <ExplanationPanel
        formulas={["Q = k * A * Delta T / L", "R = L / (k * A)"]}
        variables={copy.variables}
        notes={copy.notes}
      />
    </ResultFrame>
  );
}
