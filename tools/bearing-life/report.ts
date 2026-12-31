import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { BearingLifeInput, BearingLifeResult } from "./types";

const MILLION_REV = { tr: "milyon devir", en: "million revolutions" };
const HOURS = { tr: "saat", en: "hours" };

export const bearingLifeReport: ToolReportFields<BearingLifeInput, BearingLifeResult> = {
  inputs: [
    { key: "C", label: { tr: "Dinamik yük sayısı C", en: "Dynamic load rating C" }, unit: "kN" },
    { key: "P", label: { tr: "Eşdeğer dinamik yük P", en: "Equivalent dynamic load P" }, unit: "kN" },
    {
      key: "bearingType",
      label: { tr: "Rulman tipi", en: "Bearing type" },
      options: { ball: { tr: "Bilyalı", en: "Ball" }, roller: { tr: "Makaralı", en: "Roller" } },
    },
    { key: "rpm", label: { tr: "Devir n", en: "Speed n" }, unit: { tr: "d/dak", en: "rpm" } },
    { key: "a1", label: { tr: "Güvenilirlik katsayısı a_1", en: "Reliability factor a_1" } },
  ],
  results: [
    { key: "L10", label: { tr: "Temel ömür L_10", en: "Basic rating life L_10" }, unit: MILLION_REV, digits: 2 },
    { key: "L10h", label: { tr: "Temel ömür L_10h", en: "Basic rating life L_10h" }, unit: HOURS, digits: 0 },
    { key: "Lna", label: { tr: "Ayarlanmış ömür L_na", en: "Adjusted life L_na" }, unit: MILLION_REV, digits: 2 },
    { key: "Lnah", label: { tr: "Ayarlanmış ömür L_nah", en: "Adjusted life L_nah" }, unit: HOURS, digits: 0 },
    { key: "exponent", label: { tr: "Ömür üssü p", en: "Life exponent p" }, digits: 2 },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.L10 === null) return [];
    const tr = locale === "tr";
    const life = show(result.L10);
    const hours = show(result.L10h, 0);
    const steps = [
      {
        label: tr ? "Temel ömür, milyon devir" : "Basic rating life, million revolutions",
        text: `L_10 = (C / P)^p = (${show(read(input.C))} / ${show(read(input.P))})^${input.bearingType === "roller" ? "(10/3)" : "3"} = ${life}`,
      },
      {
        label: tr ? "Temel ömür, saat" : "Basic rating life, hours",
        text: `L_10h = L_10 · 10^6 / (60 · n) = ${life} · 10^6 / (60 · ${show(read(input.rpm), 0)}) = ${hours}`,
      },
    ];
    if (read(input.a1) === 1) return steps;
    return [
      ...steps,
      {
        label: tr ? "İstenen güvenilirlikte ömür, saat" : "Life at the wanted reliability, hours",
        text: `L_nah = a_1 · L_10h = ${show(read(input.a1))} · ${hours} = ${show(result.Lnah, 0)}`,
      },
    ];
  },
};
