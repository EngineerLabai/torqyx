export type UnitCategory = "length" | "force" | "pressure" | "energy" | "torque" | "power";

export type UnitInput = {
  category: UnitCategory;
  value: string;
  fromUnit: string;
  toUnit: string;
  locale?: "tr" | "en";
};

export type UnitResult = {
  output: number | null;
  baseValue: number | null;
  inputValue: number | null;
  fromFactor: number | null;
  toFactor: number | null;
  formula: string;
  baseUnitLabel: string;
  fromLabel: string;
  toLabel: string;
  errorKey?: "missingUnits" | "invalidNumber";
};
