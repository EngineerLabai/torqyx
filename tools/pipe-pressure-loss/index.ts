import type { ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { PipePressureLossInput, PipePressureLossResult } from "./types";
import { calculatePipePressureLoss, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { pipePressureLossReport } from "./report";

const INPUT_META: ToolInputMeta[] = [
  { key: "rho", min: 0.1 },
  { key: "mu", min: 0.000001 },
  { key: "flow", min: 0.000001 },
  { key: "diameter", min: 1 },
  { key: "length", min: 0.1 },
  { key: "roughness", min: 0 },
];

export const pipePressureLossTool: ToolDefinition<PipePressureLossInput, PipePressureLossResult> = {
  id: "pipe-pressure-loss",
  title: "Boru Basınç Kaybı",
  description: "Darcy–Weisbach ile Re, f ve basınç kaybını hesaplayın.",
  initialInput: DEFAULT_INPUT,
  calculate: calculatePipePressureLoss,
  InputSection,
  ResultSection,
  VisualizationSection,
  inputMeta: INPUT_META,
  formula: {
    tr: "v = 4 * Q / (pi * D^2) | Re = rho * v * D / mu | f = 0,25 / [log_10(epsilon / (3,7 * D) + 5,74 / Re^0,9)]^2 | Delta p = f * (L / D) * rho * v^2 / 2",
    en: "v = 4 * Q / (pi * D^2) | Re = rho * v * D / mu | f = 0.25 / [log_10(epsilon / (3.7 * D) + 5.74 / Re^0.9)]^2 | Delta p = f * (L / D) * rho * v^2 / 2",
  },
  assumptions: {
    tr: ["Dairesel boru, tek fazlı ve tam gelişmiş akış kabul edilir.", "Re < 2300 için f=64/Re; Re > 4000 için Swamee-Jain kullanılır.", "Yerel kayıplar dahil değildir; pompa gücü %70 verim varsayar."],
    en: ["Circular, single-phase, fully developed flow is assumed.", "f=64/Re below Re 2300; Swamee-Jain above Re 4000.", "Minor losses are excluded; pump power assumes 70% efficiency."],
  },
  references: {
    tr: [{ title: "Moody diyagramı / Swamee-Jain" }],
    en: [{ title: "Moody chart / Swamee-Jain" }],
  },
  report: pipePressureLossReport,
};
