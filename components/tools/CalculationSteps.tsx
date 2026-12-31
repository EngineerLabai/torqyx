"use client";

import FormulaText from "@/components/tools/FormulaText";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ReportStep } from "@/tools/_shared/report";

const TITLE = { tr: "Hesap adımları", en: "Calculation steps" };

/** The calculation written out with the visitor's own numbers. */
export default function CalculationSteps({ steps }: { steps: ReportStep[] }) {
  const { locale } = useLocale();
  if (steps.length === 0) return null;

  return (
    <details open className="rounded-xl border border-slate-200 px-4 py-3">
      <summary className="cursor-pointer text-sm font-semibold text-slate-900">{TITLE[locale]}</summary>
      <ol className="mt-3 space-y-3">
        {steps.map((step) => (
          <li key={step.label} className="space-y-0.5">
            <span className="text-sm text-slate-600">
              <FormulaText text={step.label} prose />
            </span>
            <p className="text-[15px] leading-7 text-slate-900 [overflow-wrap:anywhere]">
              <FormulaText text={step.text} />
            </p>
          </li>
        ))}
      </ol>
    </details>
  );
}
