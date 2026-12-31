import type { ToolDefinition } from "@/tools/_shared/types";
import type { HeatInput, HeatResult } from "./types";
import { calculateHeat, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { basicEngineeringReport } from "./report";

export const basicEngineeringTool: ToolDefinition<HeatInput, HeatResult> = {
  id: "basic-engineering",
  title: "Basit Isı Akışı Hesabı",
  description: "Tek katmanlı iletim için ısı akışını (Q) manuel parametrelerle hesaplar.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateHeat,
  InputSection,
  ResultSection,
  VisualizationSection,
  report: basicEngineeringReport,
};
