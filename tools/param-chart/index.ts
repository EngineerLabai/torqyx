import type { ToolDefinition } from "@/tools/_shared/types";
import type { ChartInput, ChartResult } from "./types";
import { calculateChart, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { paramChartReport } from "./report";
import CompareVisualizationSection from "./CompareVisualizationSection";

export const paramChartTool: ToolDefinition<ChartInput, ChartResult> = {
  id: "param-chart",
  title: "Yay Kuvvet Grafiği",
  description: "Girilen yay sabiti ve yer değiştirme ile F-x grafiği üretir.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateChart,
  InputSection,
  ResultSection,
  VisualizationSection,
  CompareVisualizationSection,
  report: paramChartReport,
};
