import type { ChartInput, ChartResult, ChartPoint } from "./types";
import { formatNumber } from "@/utils/number-format";
import { parseEngineeringNumber } from "@/utils/number-parser";

export const DEFAULT_INPUT: ChartInput = {
  stiffness: "500",
  maxDisplacement: "20",
  steps: "6",
};

const MESSAGES = {
  tr: {
    stiffness: "k değeri pozitif olmalı.",
    displacement: "Maksimum yer değiştirme pozitif olmalı.",
    steps: "En az 2 adım seçin.",
    stepSize: "Adım boyu",
  },
  en: {
    stiffness: "k must be positive.",
    displacement: "Maximum displacement must be positive.",
    steps: "Choose at least 2 steps.",
    stepSize: "Step size",
  },
} as const;

const toNumber = (value: string, locale?: "tr" | "en"): number =>
  parseEngineeringNumber(value, { locale }) ?? Number.NaN;

export function calculateChart(input: ChartInput): ChartResult {
  const locale = input.locale ?? "tr";
  const messages = MESSAGES[locale];
  const format = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 4 });
  const stiffness = toNumber(input.stiffness, input.locale);
  const maxDisplacement = toNumber(input.maxDisplacement, input.locale);
  const stepsRaw = toNumber(input.steps, input.locale);
  const stepsCount = Number.isFinite(stepsRaw) ? Math.round(stepsRaw) : 0;

  if (!Number.isFinite(stiffness) || stiffness <= 0) {
    return {
      points: [],
      stepSize: null,
      maxForce: null,
      steps: [],
      formula: "F = k * x",
      error: messages.stiffness,
    };
  }

  if (!Number.isFinite(maxDisplacement) || maxDisplacement <= 0) {
    return {
      points: [],
      stepSize: null,
      maxForce: null,
      steps: [],
      formula: "F = k * x",
      error: messages.displacement,
    };
  }

  if (!Number.isFinite(stepsCount) || stepsCount < 2) {
    return {
      points: [],
      stepSize: null,
      maxForce: null,
      steps: [],
      formula: "F = k * x",
      error: messages.steps,
    };
  }

  const stepSize = maxDisplacement / (stepsCount - 1);
  const points: ChartPoint[] = Array.from({ length: stepsCount }, (_, index) => {
    const xMm = stepSize * index;
    const xM = xMm / 1000;
    const force = stiffness * xM;
    return { x: xMm, y: force };
  });

  const maxForce = stiffness * (maxDisplacement / 1000);

  const steps = [
    `x_max = ${format(maxDisplacement)} mm = ${format(maxDisplacement / 1000)} m`,
    `${messages.stepSize} = ${format(maxDisplacement)} / (${stepsCount} - 1) = ${format(stepSize)} mm`,
    `F_max = k * x_max = ${format(stiffness)} * ${format(maxDisplacement / 1000)} = ${format(maxForce)} N`,
  ];

  return {
    points,
    stepSize,
    maxForce,
    steps,
    formula: "F = k * x",
  };
}
