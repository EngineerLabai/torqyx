import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { FilletWeldInput, FilletWeldResult } from "./types";

export const filletWeldReport: ToolReportFields<FilletWeldInput, FilletWeldResult> = {
  inputs: [
    { key: "load", label: { tr: "Yük F", en: "Load F" }, unit: "N" },
    { key: "length", label: { tr: "Kaynak boyu L", en: "Weld length L" }, unit: "mm" },
    { key: "allowable", label: { tr: "İzin verilen gerilme", en: "Allowable stress" }, unit: "MPa" },
    {
      key: "fillet",
      label: { tr: "Mevcut kenar boyu z", en: "Existing leg size z" },
      unit: "mm",
      when: (input) => Number(input.fillet.replace(",", ".")) > 0,
    },
  ],
  results: [
    { key: "requiredA", label: { tr: "Gereken kenar boyu z", en: "Required leg size z" }, unit: "mm", digits: 2 },
    { key: "throat", label: { tr: "Gereken boğaz kalınlığı a", en: "Required throat a" }, unit: "mm", digits: 2 },
    {
      key: "stress",
      label: { tr: "Mevcut kaynaktaki gerilme", en: "Stress in the existing weld" },
      unit: "MPa",
      digits: 2,
      when: (result) => result.stress !== null,
    },
    {
      key: "isSafe",
      label: { tr: "Mevcut kaynak", en: "Existing weld" },
      options: { true: { tr: "Yeterli", en: "Sufficient" }, false: { tr: "Yetersiz", en: "Insufficient" } },
      when: (result) => result.isSafe !== null,
      read: (result) => String(result.isSafe),
    },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.requiredA === null) return [];
    const tr = locale === "tr";
    const allow = tr ? "em" : "allow";
    const factor = show(0.707, 3);
    const load = show(read(input.load), 0);
    const length = show(read(input.length), 1);
    const allowable = show(read(input.allowable), 1);
    const steps = [
      {
        label: tr ? "Gereken kenar boyu" : "Required leg size",
        text: `z = F / (${factor} · L · σ_${allow}) = ${load} / (${factor} · ${length} · ${allowable}) = ${show(result.requiredA)} mm`,
      },
      {
        label: tr ? "Bu kaynağın boğaz kalınlığı" : "Throat of this weld",
        text: `a = ${factor} · z = ${factor} · ${show(result.requiredA)} = ${show(result.throat)} mm`,
      },
    ];
    if (result.stress === null) return steps;
    return [
      ...steps,
      {
        label: tr ? "Mevcut kaynaktaki gerilme" : "Stress in the existing weld",
        text: `σ = F / (${factor} · z · L) = ${load} / (${factor} · ${show(read(input.fillet), 2)} · ${length}) = ${show(result.stress, 1)} MPa ${result.isSafe ? "≤" : ">"} σ_${allow} = ${allowable} MPa`,
      },
    ];
  },
};
