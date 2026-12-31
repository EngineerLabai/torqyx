"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getMessages } from "@/utils/messages";
import type { ToolResultProps } from "@/tools/_shared/types";
import { unitConverterReport } from "./report";
import type { UnitResult } from "./types";

export default function ResultSection({ result }: ToolResultProps<UnitResult>) {
  const { locale } = useLocale();
  const copy = getMessages(locale).components.unitConverter;

  return (
    <ResultFrame
      title={copy.result.title}
      description={copy.result.description}
      error={result.errorKey ? copy.errors[result.errorKey] : undefined}
      fields={unitConverterReport.results}
      result={result}
    >
      <ExplanationPanel
        title={copy.explanation.title}
        formulas={["V_2 = V_1 * c_1 / c_2"]}
        variables={copy.explanation.variables}
        notes={copy.explanation.notes}
      />
    </ResultFrame>
  );
}
