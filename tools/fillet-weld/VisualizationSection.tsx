"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolVisualizationProps } from "@/tools/_shared/types";
import { formatNumber } from "@/utils/number-format";
import { parseEngineeringNumber } from "@/utils/number-parser";
import type { FilletWeldInput, FilletWeldResult } from "./types";

const COPY = {
  tr: {
    title: "Kaynağın kesiti",
    text: "Kırmızı çizgi boğazdır: yükü taşıyan en dar kesit.",
    label: (z: string, a: string) => `Köşe kaynak kesiti: kenar boyu z = ${z} mm, boğaz a = ${a} mm`,
    required: "Gereken en küçük kaynak",
    existing: "Mevcut kaynak",
  },
  en: {
    title: "Section of the weld",
    text: "The red line is the throat: the narrowest section, which carries the load.",
    label: (z: string, a: string) => `Section of a fillet weld: leg size z = ${z} mm, throat a = ${a} mm`,
    required: "Smallest weld that carries the load",
    existing: "Existing weld",
  },
};

export default function VisualizationSection({ input, result }: ToolVisualizationProps<FilletWeldInput, FilletWeldResult>) {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const existing = parseEngineeringNumber(input.fillet, { locale }) ?? 0;
  const leg = existing > 0 ? existing : result.requiredA;
  if (leg === null) return null;
  const show = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 2 });
  const [z, a] = [show(leg), show(leg * 0.707)];

  return (
    <div className="space-y-3 text-sm">
      <div className="space-y-1">
        <h3 className="text-base font-semibold text-slate-900">{copy.title}</h3>
        <p className="text-slate-600">
          {existing > 0 ? copy.existing : copy.required}: z = {z} mm, a = {a} mm. {copy.text}
        </p>
      </div>
      <svg viewBox="0 0 320 210" role="img" aria-label={copy.label(z, a)} className="mx-auto h-auto w-full max-w-md">
        <rect x="20" y="150" width="280" height="40" fill="#e2e8f0" stroke="#334155" strokeWidth="1.5" />
        <rect x="60" y="20" width="40" height="130" fill="#e2e8f0" stroke="#334155" strokeWidth="1.5" />
        <path d="M100 150 L190 150 L100 60 Z" fill="#fdba74" stroke="#334155" strokeWidth="1.5" />
        <line x1="100" y1="150" x2="145" y2="105" stroke="#b91c1c" strokeWidth="4" />
        <text x="152" y="100" fontSize="14" fontWeight="600" fill="#b91c1c">{`a = ${a} mm`}</text>
        <path d="M100 172 H190 M100 166 V178 M190 166 V178" stroke="#0f172a" strokeWidth="1.5" fill="none" />
        <text x="200" y="177" fontSize="14" fontWeight="600" fill="#0f172a">{`z = ${z} mm`}</text>
      </svg>
    </div>
  );
}
