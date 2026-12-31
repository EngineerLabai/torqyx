import type { ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { FilletWeldInput, FilletWeldResult } from "./types";
import { calculateFilletWeld, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { filletWeldReport } from "./report";

const INPUT_META: ToolInputMeta[] = [
  { key: "load", min: 1 },
  { key: "length", min: 1 },
  { key: "allowable", min: 1 },
  { key: "fillet", min: 0 },
];

export const filletWeldTool: ToolDefinition<FilletWeldInput, FilletWeldResult> = {
  id: "fillet-weld",
  title: "Köşe Kaynak Boyutlandırma",
  description: "Yük, kaynak boyu ve izin verilen gerilmeden gereken kenar boyu.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateFilletWeld,
  InputSection,
  ResultSection,
  VisualizationSection,
  drawingBelowInputs: true,
  inputMeta: INPUT_META,
  formula: {
    tr: "z = F / (0,707 * L * sigma_em) | a = 0,707 * z | sigma = F / (0,707 * z * L)",
    en: "z = F / (0.707 * L * sigma_allow) | a = 0.707 * z | sigma = F / (0.707 * z * L)",
  },
  assumptions: {
    tr: ["Gerilme kaynak boyunca eşit dağılır.", "Yük, kaynağın ağırlık merkezinden geçer; eğilme ve burulma yoktur."],
    en: ["The stress is even along the weld.", "The load passes through the centroid of the weld, without bending or torsion."],
  },
  references: {
    tr: [{ title: "AWS D1.1 / EN 1993-1-8" }],
    en: [{ title: "AWS D1.1 / EN 1993-1-8" }],
  },
  report: filletWeldReport,
};
