import type { ToolDefinition } from "@/tools/_shared/types";
import type { UnitInput, UnitResult } from "./types";
import { calculateUnit, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { unitConverterReport } from "./report";

export const unitConverterTool: ToolDefinition<UnitInput, UnitResult> = {
  id: "unit-converter",
  title: "Birim Dönüştürücü",
  description: "Uzunluk, kuvvet, basınç, enerji, tork ve güç birimlerini çevirin.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateUnit,
  InputSection,
  ResultSection,
  VisualizationSection,
  report: unitConverterReport,
};
