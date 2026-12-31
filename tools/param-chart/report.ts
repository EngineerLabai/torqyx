import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { ChartInput, ChartResult } from "./types";

export const paramChartReport: ToolReportFields<ChartInput, ChartResult> = {
  inputs: [
    { key: "stiffness", label: { tr: "Yay sabiti k", en: "Spring stiffness k" }, unit: "N/m" },
    { key: "maxDisplacement", label: { tr: "En büyük yer değiştirme x", en: "Maximum displacement x" }, unit: "mm" },
    { key: "steps", label: { tr: "Nokta sayısı", en: "Number of points" } },
  ],
  results: [
    { key: "maxForce", label: { tr: "En büyük kuvvet F", en: "Maximum force F" }, unit: "N" },
    { key: "stepSize", label: { tr: "Noktalar arası mesafe", en: "Distance between points" }, unit: "mm" },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.maxForce === null || result.stepSize === null) return [];
    const tr = locale === "tr";
    const travel = read(input.maxDisplacement);
    return [
      {
        label: tr ? "En büyük kuvvet (x metre)" : "Maximum force (x in meters)",
        text: `F = k · x = ${show(read(input.stiffness), 3)} · ${show(travel / 1000, 6)} = ${show(result.maxForce, 3)} N`,
      },
      {
        label: tr ? "Tablodaki noktalar arası mesafe" : "Distance between the points of the table",
        text: `Δx = x / (n − 1) = ${show(travel, 3)} / (${result.points.length} − 1) = ${show(result.stepSize, 3)} mm`,
      },
    ];
  },
};
