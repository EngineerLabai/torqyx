import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { HydraulicCylinderInput, HydraulicCylinderResult } from "./types";

export const hydraulicCylinderReport: ToolReportFields<HydraulicCylinderInput, HydraulicCylinderResult> = {
  inputs: [
    { key: "pressure", label: { tr: "Basınç p", en: "Pressure p" }, unit: "bar" },
    { key: "bore", label: { tr: "Silindir çapı", en: "Bore diameter" }, unit: "mm" },
    { key: "rod", label: { tr: "Mil çapı", en: "Rod diameter" }, unit: "mm" },
    { key: "flow", label: { tr: "Debi Q", en: "Flow rate Q" }, unit: { tr: "L/dak", en: "L/min" } },
  ],
  results: [
    { key: "forceExtend", label: { tr: "İleri kuvvet", en: "Extend force" }, unit: "kN", digits: 1 },
    { key: "forceRetract", label: { tr: "Geri kuvvet", en: "Retract force" }, unit: "kN", digits: 1 },
    { key: "speedExtend", label: { tr: "İleri hız", en: "Extend speed" }, unit: "mm/s", digits: 1 },
    { key: "speedRetract", label: { tr: "Geri hız", en: "Retract speed" }, unit: "mm/s", digits: 1 },
    { key: "hydraulicPower", label: { tr: "Hidrolik güç", en: "Hydraulic power" }, unit: "kW", digits: 2 },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.forceExtend === null || result.areaBore === null || result.areaAnnulus === null) return [];
    const tr = locale === "tr";
    const bore = show(read(input.bore), 2);
    const rod = show(read(input.rod), 2);
    const pressure = show(read(input.pressure), 2);
    const megapascal = show(read(input.pressure) / 10, 2);
    const flow = show(read(input.flow), 2);
    const full = show(result.areaBore * 1e6, 0);
    const annulus = show(result.areaAnnulus * 1e6, 0);
    return [
      { label: tr ? "Piston alanı" : "Piston area", text: `A_1 = π · D^2 / 4 = π · ${bore}^2 / 4 = ${full} mm²` },
      {
        label: tr ? "Mil tarafındaki halka alan" : "Annular area on the rod side",
        text: `A_2 = π · (D^2 − d^2) / 4 = π · (${bore}^2 − ${rod}^2) / 4 = ${annulus} mm²`,
      },
      {
        label: tr ? "İleri kuvvet (1 bar = 0,1 MPa)" : "Extend force (1 bar = 0.1 MPa)",
        text: `F_1 = p · A_1 = ${megapascal} · ${full} = ${show(result.forceExtend * 1000, 0)} N`,
      },
      {
        label: tr ? "Geri kuvvet" : "Retract force",
        text: `F_2 = p · A_2 = ${megapascal} · ${annulus} = ${show((result.forceRetract ?? 0) * 1000, 0)} N`,
      },
      {
        label: tr ? "İleri hız" : "Extend speed",
        text: `v_1 = Q · 10^6 / (60 · A_1) = ${flow} · 10^6 / (60 · ${full}) = ${show(result.speedExtend, 1)} mm/s`,
      },
      {
        label: tr ? "Geri hız" : "Retract speed",
        text: `v_2 = Q · 10^6 / (60 · A_2) = ${flow} · 10^6 / (60 · ${annulus}) = ${show(result.speedRetract, 1)} mm/s`,
      },
      {
        label: tr ? "Hidrolik güç" : "Hydraulic power",
        text: `P = p · Q / 600 = ${pressure} · ${flow} / 600 = ${show(result.hydraulicPower)} kW`,
      },
    ];
  },
};
