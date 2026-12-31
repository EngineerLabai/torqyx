import type { ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { ShaftTorsionInput, ShaftTorsionResult } from "./types";
import { calculateShaftTorsion, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { shaftTorsionReport } from "./report";

const INPUT_META: ToolInputMeta[] = [
  { key: "torque", min: 0.01 },
  { key: "diameter", min: 0.1 },
  { key: "length", min: 0.1 },
  { key: "shearModulus", min: 0.1 },
  { key: "allowableShear", min: 0 },
];

export const shaftTorsionTool: ToolDefinition<ShaftTorsionInput, ShaftTorsionResult> = {
  id: "shaft-torsion",
  title: "Mil Burulma",
  description: "Tork, mil çapı ve uzunluğundan kayma gerilmesi ve dönme açısını hesaplayın.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateShaftTorsion,
  InputSection,
  ResultSection,
  VisualizationSection,
  inputMeta: INPUT_META,
  formula: {
    tr: "tau = 16T / (pi * d^3) | theta = T * L / (J * G)",
    en: "tau = 16T / (pi * d^3) | theta = T * L / (J * G)",
  },
  assumptions: {
    tr: ["Mil dairesel ve homojen kabul edilir.", "Elastik bölgede çalışır."],
    en: ["Shaft is circular and homogeneous.", "Elastic behavior is assumed."],
  },
  references: {
    tr: [{ title: "Shigley - Mechanical Engineering Design" }],
    en: [{ title: "Shigley - Mechanical Engineering Design" }],
  },
  report: shaftTorsionReport,
};
