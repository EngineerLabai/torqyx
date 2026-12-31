import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import { formatNumber } from "@/utils/number-format";
import type { HeatInput, HeatResult } from "./types";

export const basicEngineeringReport: ToolReportFields<HeatInput, HeatResult> = {
  inputs: [
    { key: "conductivity", label: { tr: "Isıl iletkenlik k", en: "Thermal conductivity k" }, unit: "W/(m·K)" },
    { key: "area", label: { tr: "Alan A", en: "Area A" }, unit: "m²" },
    { key: "deltaT", label: { tr: "Sıcaklık farkı ΔT", en: "Temperature difference ΔT" }, unit: "K" },
    { key: "thickness", label: { tr: "Kalınlık L", en: "Thickness L" }, unit: "m" },
  ],
  results: [
    { key: "heatFlow", label: { tr: "Isı akışı Q", en: "Heat flow Q" }, unit: "W" },
    { key: "resistance", label: { tr: "Isıl direnç R", en: "Thermal resistance R" }, unit: "K/W" },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.heatFlow === null || result.resistance === null) return [];
    const tr = locale === "tr";
    const resistance = formatNumber(result.resistance, locale, { maximumSignificantDigits: 5 });
    return [
      {
        label: tr ? "Isıl direnç" : "Thermal resistance",
        text: `R = L / (k · A) = ${show(read(input.thickness), 6)} / (${show(read(input.conductivity), 4)} · ${show(read(input.area), 6)}) = ${resistance} K/W`,
      },
      {
        label: tr ? "Isı akışı" : "Heat flow",
        text: `Q = ΔT / R = ${show(read(input.deltaT), 3)} / ${resistance} = ${show(result.heatFlow, 2)} W`,
      },
    ];
  },
};
