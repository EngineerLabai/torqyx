"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import type { BearingLifeResult } from "./types";
import { getBearingLifeCopy } from "./copy";
import { bearingLifeReport } from "./report";

export default function ResultSection({ result }: ToolResultProps<BearingLifeResult>) {
  const { locale } = useLocale();
  const copy = getBearingLifeCopy(locale).result;
  return (
    <ResultFrame
      title={copy.title}
      description={copy.description}
      error={result.error}
      fields={bearingLifeReport.results}
      result={result}
    >
      <ExplanationPanel
        title={copy.explanationTitle}
        formulas={["L_10 = (C / P)^p", "L_10h = (L_10 * 10^6) / (60 * n)", "L_na = a_1 * L_10", "L_nah = a_1 * L_10h"]}
        variables={copy.variables}
        notes={copy.notes}
      />
    </ResultFrame>
  );
}
