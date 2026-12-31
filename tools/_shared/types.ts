import type { ComponentType } from "react";
import type { ToolReportFields } from "@/tools/_shared/report";
import type { LocalizedValue } from "@/utils/locale-values";

export type ToolReference = {
  title: string;
  url?: string;
  note?: string;
};

/** Limits of an input. Its name and unit come from `report.inputs`. */
export type ToolInputMeta = {
  key: string;
  type?: "number" | "select";
  min?: number;
  max?: number;
  options?: Array<string | number>;
};

export type ToolInputProps<TInput> = {
  input: TInput;
  onChange: (next: TInput) => void;
  errors?: Record<string, string>;
};

export type ToolResultProps<TResult> = {
  result: TResult;
};

export type ToolVisualizationProps<TInput, TResult> = {
  input: TInput;
  result: TResult;
};

export type ToolCompareScenario<TInput, TResult> = {
  id: "a" | "b" | "c";
  title: "A" | "B" | "C";
  label?: string;
  input: TInput;
  result: TResult;
  color?: string;
};

export type ToolCompareVisualizationProps<TInput, TResult> = {
  scenarios: ToolCompareScenario<TInput, TResult>[];
};

export type ToolDefinition<TInput, TResult> = {
  id: string;
  title: string;
  description: string;
  initialInput: TInput;
  calculate: (input: TInput) => TResult;
  InputSection: ComponentType<ToolInputProps<TInput>>;
  ResultSection: ComponentType<ToolResultProps<TResult>>;
  VisualizationSection: ComponentType<ToolVisualizationProps<TInput, TResult>>;
  /** Shows the drawing right below the inputs instead of among the advanced panels. */
  drawingBelowInputs?: boolean;
  /** Names, units and steps for the report, the CSV file and the comparison table. */
  report: ToolReportFields<TInput, TResult>;
  CompareVisualizationSection?: ComponentType<ToolCompareVisualizationProps<TInput, TResult>>;
  formula?: LocalizedValue<string>;
  assumptions?: LocalizedValue<string[]>;
  references?: LocalizedValue<ToolReference[]>;
  inputMeta?: ToolInputMeta[];
};
