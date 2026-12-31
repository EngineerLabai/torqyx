"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolVisualizationProps } from "@/tools/_shared/types";
import { formatNumber } from "@/utils/number-format";
import type { HydraulicCylinderInput, HydraulicCylinderResult } from "./types";

export default function VisualizationSection({ result }: ToolVisualizationProps<HydraulicCylinderInput, HydraulicCylinderResult>) {
  const { locale } = useLocale();
  const copy = locale === "tr"
    ? { title: "Alan özeti", description: "Silindir ve halka alanları kuvvetleri belirler.", bore: "Piston alanı", annulus: "Halka alanı" }
    : { title: "Area summary", description: "Bore and annulus areas determine the forces.", bore: "Bore area", annulus: "Annulus area" };

  const area = (value: number | null) =>
    formatNumber(value === null ? null : value * 1e6, locale, { maximumFractionDigits: 0 });

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-slate-900">{copy.title}</h3>
        <p className="text-sm text-slate-600">{copy.description}</p>
      </div>
      <div className="grid gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-sm text-slate-600">{copy.bore} (mm²)</p>
          <p className="mt-1 text-base font-semibold text-slate-900">{area(result.areaBore)}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-sm text-slate-600">{copy.annulus} (mm²)</p>
          <p className="mt-1 text-base font-semibold text-slate-900">{area(result.areaAnnulus)}</p>
        </div>
      </div>
    </div>
  );
}
