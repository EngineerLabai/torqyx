import type { ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { HydraulicCylinderInput, HydraulicCylinderResult } from "./types";
import { calculateHydraulicCylinder, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { hydraulicCylinderReport } from "./report";

const INPUT_META: ToolInputMeta[] = [
  { key: "pressure", min: 0.1 },
  { key: "bore", min: 1 },
  { key: "rod", min: 0 },
  { key: "flow", min: 0.1 },
];

export const hydraulicCylinderTool: ToolDefinition<HydraulicCylinderInput, HydraulicCylinderResult> = {
  id: "hydraulic-cylinder",
  title: "Hidrolik Silindir Kuvvet & Hız",
  description: "Basınç, çap ve debi ile silindir kuvvetleri ve hızlarını hesaplayın.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateHydraulicCylinder,
  InputSection,
  ResultSection,
  VisualizationSection,
  inputMeta: INPUT_META,
  formula: {
    tr: "F = p * A | v = Q / A | P = p * Q",
    en: "F = p * A | v = Q / A | P = p * Q",
  },
  assumptions: {
    tr: ["Sıkı sistem ve sabit basınç varsayılır.", "Verim kayıpları dikkate alınmamıştır."],
    en: ["Incompressible flow and constant pressure assumed.", "Efficiency losses are ignored."],
  },
  references: {
    tr: [{ title: "ISO 6020 (Hidrolik silindirler)" }],
    en: [{ title: "ISO 6020 (Hydraulic cylinders)" }],
  },
  report: hydraulicCylinderReport,
};
