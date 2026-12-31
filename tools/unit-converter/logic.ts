import type { UnitCategory, UnitInput, UnitResult } from "./types";
import { parseEngineeringNumber } from "@/utils/number-parser";

type UnitDefinition = {
  id: string;
  label: string;
  toBase: number;
};

type CategoryDefinition = {
  label: string;
  baseUnit: string;
  units: UnitDefinition[];
};

export const CATEGORY_MAP: Record<UnitCategory, CategoryDefinition> = {
  length: {
    label: "Uzunluk",
    baseUnit: "m",
    units: [
      { id: "mm", label: "mm", toBase: 0.001 },
      { id: "cm", label: "cm", toBase: 0.01 },
      { id: "m", label: "m", toBase: 1 },
      { id: "km", label: "km", toBase: 1000 },
      { id: "in", label: "in", toBase: 0.0254 },
      { id: "ft", label: "ft", toBase: 0.3048 },
    ],
  },
  force: {
    label: "Kuvvet",
    baseUnit: "N",
    units: [
      { id: "N", label: "N", toBase: 1 },
      { id: "kN", label: "kN", toBase: 1000 },
      { id: "kgf", label: "kgf", toBase: 9.80665 },
      { id: "lbf", label: "lbf", toBase: 4.4482216 },
    ],
  },
  pressure: {
    label: "Basınç",
    baseUnit: "Pa",
    units: [
      { id: "Pa", label: "Pa", toBase: 1 },
      { id: "kPa", label: "kPa", toBase: 1000 },
      { id: "MPa", label: "MPa", toBase: 1000000 },
      { id: "bar", label: "bar", toBase: 100000 },
      { id: "kgfcm2", label: "kgf/cm²", toBase: 98066.5 },
      { id: "atm", label: "atm", toBase: 101325 },
      { id: "psi", label: "psi", toBase: 6894.757 },
    ],
  },
  energy: {
    label: "Enerji",
    baseUnit: "J",
    units: [
      { id: "J", label: "J", toBase: 1 },
      { id: "kJ", label: "kJ", toBase: 1000 },
      { id: "MJ", label: "MJ", toBase: 1000000 },
      { id: "Wh", label: "Wh", toBase: 3600 },
      { id: "kWh", label: "kWh", toBase: 3600000 },
      { id: "cal", label: "cal", toBase: 4.184 },
    ],
  },
  torque: {
    label: "Tork",
    baseUnit: "N·m",
    units: [
      { id: "Nm", label: "N·m", toBase: 1 },
      { id: "Nmm", label: "N·mm", toBase: 0.001 },
      { id: "kNm", label: "kN·m", toBase: 1000 },
      { id: "kgfm", label: "kgf·m", toBase: 9.80665 },
      { id: "lbfft", label: "lbf·ft", toBase: 1.3558179 },
      { id: "lbfin", label: "lbf·in", toBase: 0.11298483 },
    ],
  },
  power: {
    label: "Güç",
    baseUnit: "W",
    units: [
      { id: "W", label: "W", toBase: 1 },
      { id: "kW", label: "kW", toBase: 1000 },
      { id: "MW", label: "MW", toBase: 1000000 },
      // Metric horsepower (PS, 75 kgf·m/s) and mechanical horsepower (550 lbf·ft/s) differ by 1.4%.
      { id: "PS", label: "PS (BG)", toBase: 735.49875 },
      { id: "hp", label: "hp", toBase: 745.69987 },
    ],
  },
};

export const DEFAULT_INPUT: UnitInput = {
  category: "length",
  value: "100",
  fromUnit: "mm",
  toUnit: "m",
};

const findUnit = (category: UnitCategory, unitId: string) =>
  CATEGORY_MAP[category].units.find((unit) => unit.id === unitId) ?? null;

export function calculateUnit(input: UnitInput): UnitResult {
  const category = CATEGORY_MAP[input.category];
  const from = findUnit(input.category, input.fromUnit);
  const to = findUnit(input.category, input.toUnit);
  const numericValue = parseEngineeringNumber(input.value, { locale: input.locale });

  if (!from || !to) {
    return {
      output: null,
      baseValue: null,
      inputValue: Number.isFinite(numericValue) ? numericValue : null,
      fromFactor: from?.toBase ?? null,
      toFactor: to?.toBase ?? null,
      formula: "V_out = V_in * factor_from / factor_to",
      baseUnitLabel: category.baseUnit,
      fromLabel: from?.label ?? "-",
      toLabel: to?.label ?? "-",
      errorKey: "missingUnits",
    };
  }

  if (numericValue === null) {
    return {
      output: null,
      baseValue: null,
      inputValue: null,
      fromFactor: from.toBase,
      toFactor: to.toBase,
      formula: "V_out = V_in * factor_from / factor_to",
      baseUnitLabel: category.baseUnit,
      fromLabel: from.label,
      toLabel: to.label,
      errorKey: "invalidNumber",
    };
  }

  const baseValue = numericValue * from.toBase;
  const output = baseValue / to.toBase;

  const formula = `V_out = V_in * ${from.toBase} / ${to.toBase}`;
  return {
    output,
    baseValue,
    inputValue: numericValue,
    fromFactor: from.toBase,
    toFactor: to.toBase,
    formula,
    baseUnitLabel: category.baseUnit,
    fromLabel: from.label,
    toLabel: to.label,
  };
}
