import type { HeatInput, HeatResult } from "./types";
import { formatNumber } from "@/utils/number-format";
import { parseEngineeringNumber } from "@/utils/number-parser";

export const DEFAULT_INPUT: HeatInput = {
  conductivity: "45",
  area: "0.02",
  deltaT: "30",
  thickness: "0.01",
};

const MESSAGES = {
  tr: {
    conductivityOrArea: "k ve A değerleri pozitif olmalı.",
    thickness: "L (kalınlık) pozitif olmalı.",
    deltaT: "dT değeri geçerli olmalı.",
  },
  en: {
    conductivityOrArea: "k and A must be positive.",
    thickness: "L (thickness) must be positive.",
    deltaT: "Enter a valid dT.",
  },
} as const;

const toNumber = (value: string, locale?: "tr" | "en"): number =>
  parseEngineeringNumber(value, { locale }) ?? Number.NaN;

export function calculateHeat(input: HeatInput): HeatResult {
  const locale = input.locale ?? "tr";
  const messages = MESSAGES[locale];
  const format = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 4 });
  const k = toNumber(input.conductivity, input.locale);
  const area = toNumber(input.area, input.locale);
  const deltaT = toNumber(input.deltaT, input.locale);
  const thickness = toNumber(input.thickness, input.locale);

  if (!Number.isFinite(k) || k <= 0 || !Number.isFinite(area) || area <= 0) {
    return {
      heatFlow: null,
      resistance: null,
      steps: [],
      formula: "Q = k * A * dT / L",
      error: messages.conductivityOrArea,
    };
  }

  if (!Number.isFinite(thickness) || thickness <= 0) {
    return {
      heatFlow: null,
      resistance: null,
      steps: [],
      formula: "Q = k * A * dT / L",
      error: messages.thickness,
    };
  }

  if (!Number.isFinite(deltaT)) {
    return {
      heatFlow: null,
      resistance: null,
      steps: [],
      formula: "Q = k * A * dT / L",
      error: messages.deltaT,
    };
  }

  const resistance = thickness / (k * area);
  const heatFlow = deltaT / resistance;

  const steps = [
    `R = L / (k * A) = ${format(thickness)} / (${format(k)} * ${format(area)}) = ${format(resistance)} K/W`,
    `Q = dT / R = ${format(deltaT)} / ${format(resistance)} = ${format(heatFlow)} W`,
  ];

  return {
    heatFlow,
    resistance,
    steps,
    formula: "Q = k * A * dT / L",
  };
}
