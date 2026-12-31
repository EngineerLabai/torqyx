import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import { formatNumber } from "@/utils/number-format";
import { CATEGORY_MAP } from "./logic";
import type { UnitInput, UnitResult } from "./types";

const unitLabel = ({ category }: UnitInput, id: string) =>
  CATEGORY_MAP[category].units.find((unit) => unit.id === id)?.label ?? id;

export const unitConverterReport: ToolReportFields<UnitInput, UnitResult> = {
  inputs: [
    {
      key: "category",
      label: { tr: "Büyüklük", en: "Quantity" },
      options: {
        length: { tr: "Uzunluk", en: "Length" },
        force: { tr: "Kuvvet", en: "Force" },
        pressure: { tr: "Basınç", en: "Pressure" },
        energy: { tr: "Enerji", en: "Energy" },
        torque: { tr: "Tork", en: "Torque" },
        power: { tr: "Güç", en: "Power" },
      },
    },
    { key: "value", label: { tr: "Değer", en: "Value" } },
    { key: "fromUnit", label: { tr: "Kaynak birim", en: "From" }, read: (input) => unitLabel(input, input.fromUnit) },
    { key: "toUnit", label: { tr: "Hedef birim", en: "To" }, read: (input) => unitLabel(input, input.toUnit) },
  ],
  results: [{ key: "output", label: { tr: "Sonuç", en: "Result" }, unit: (result) => result.toLabel }],
  steps: (input, result, locale) => {
    const { read } = stepTools(locale);
    if (result.output === null || result.fromFactor === null || result.toFactor === null) return [];
    const show = (value: number) => formatNumber(value, locale, { maximumSignificantDigits: 8 });
    const tr = locale === "tr";
    return [
      {
        label: tr ? "Temel birime çevirme" : "To the base unit",
        text: `${show(read(input.value))} ${result.fromLabel} · ${show(result.fromFactor)} = ${show(result.baseValue ?? 0)} ${result.baseUnitLabel}`,
      },
      {
        label: tr ? "Hedef birime çevirme" : "To the target unit",
        text: `${show(result.baseValue ?? 0)} ${result.baseUnitLabel} / ${show(result.toFactor)} = ${show(result.output)} ${result.toLabel}`,
      },
    ];
  },
};
