"use client";

import type { ToolVisualizationProps } from "@/tools/_shared/types";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { formatNumber } from "@/utils/number-format";
import type { ShaftTorsionInput, ShaftTorsionResult } from "./types";
import { getShaftTorsionCopy } from "./copy";

export default function VisualizationSection({ result }: ToolVisualizationProps<ShaftTorsionInput, ShaftTorsionResult>) {
  const { locale } = useLocale();
  const copy = getShaftTorsionCopy(locale).visualization;

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-slate-900">{copy.title}</h3>
        <p className="text-slate-600">{copy.description}</p>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">
        <span className="text-slate-600">{copy.polarMomentLabel}</span>
        <span className="font-semibold text-slate-900">
          {formatNumber(result.polarMoment, locale, { maximumFractionDigits: 0 })}
        </span>
      </div>
    </div>
  );
}
