import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { PipePressureLossInput, PipePressureLossResult } from "./types";

export const pipePressureLossReport: ToolReportFields<PipePressureLossInput, PipePressureLossResult> = {
  inputs: [
    { key: "rho", label: { tr: "Yoğunluk ρ", en: "Density ρ" }, unit: "kg/m³" },
    { key: "mu", label: { tr: "Dinamik viskozite μ", en: "Dynamic viscosity μ" }, unit: "Pa·s" },
    { key: "flow", label: { tr: "Debi Q", en: "Flow rate Q" }, unit: "m³/s" },
    { key: "diameter", label: { tr: "İç çap D", en: "Internal diameter D" }, unit: "mm" },
    { key: "length", label: { tr: "Boru boyu L", en: "Pipe length L" }, unit: "m" },
    { key: "roughness", label: { tr: "Pürüzlülük ε", en: "Roughness ε" }, unit: "mm" },
  ],
  results: [
    { key: "deltaPBar", label: { tr: "Basınç kaybı Δp", en: "Pressure loss Δp" }, unit: "bar", digits: 3 },
    {
      key: "deltaP",
      label: { tr: "Basınç kaybı Δp", en: "Pressure loss Δp" },
      unit: "kPa",
      digits: 1,
      read: (result) => (result.deltaP === null ? null : result.deltaP / 1000),
    },
    { key: "headLoss", label: { tr: "Yük kaybı", en: "Head loss" }, unit: "m", digits: 2 },
    { key: "velocity", label: { tr: "Akış hızı v", en: "Flow velocity v" }, unit: "m/s", digits: 2 },
    { key: "reynolds", label: { tr: "Reynolds sayısı Re", en: "Reynolds number Re" }, digits: 0 },
    {
      key: "regime",
      label: { tr: "Akış rejimi", en: "Flow regime" },
      options: {
        laminar: { tr: "Laminer", en: "Laminar" },
        transition: { tr: "Geçiş", en: "Transition" },
        turbulent: { tr: "Türbülanslı", en: "Turbulent" },
      },
    },
    { key: "frictionFactor", label: { tr: "Sürtünme katsayısı f", en: "Friction factor f" }, digits: 4 },
    { key: "pumpPower", label: { tr: "Pompa gücü (verim %70)", en: "Pump power (70% efficiency)" }, unit: "kW", digits: 2 },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.velocity === null || result.frictionFactor === null) return [];
    const tr = locale === "tr";
    const rho = show(read(input.rho), 3);
    const diameter = show(read(input.diameter) / 1000, 5);
    const flow = show(read(input.flow), 6);
    const area = show(result.area, 6);
    const velocity = show(result.velocity, 3);
    const reynolds = show(result.reynolds, 0);
    const friction = show(result.frictionFactor, 5);
    return [
      {
        label: tr ? "Kesit alanı" : "Pipe area",
        text: `A = π · D^2 / 4 = π · ${diameter}^2 / 4 = ${area} m²`,
      },
      { label: tr ? "Akış hızı" : "Flow velocity", text: `v = Q / A = ${flow} / ${area} = ${velocity} m/s` },
      {
        label: tr ? "Reynolds sayısı" : "Reynolds number",
        text: `Re = ρ · v · D / μ = ${rho} · ${velocity} · ${diameter} / ${show(read(input.mu), 6)} = ${reynolds}`,
      },
      {
        label: tr ? "Sürtünme katsayısı" : "Friction factor",
        text:
          result.regime === "laminar"
            ? `f = 64 / Re = 64 / ${reynolds} = ${friction}`
            : `f = ${show(0.25)} / [log_10(ε / (${show(3.7)} · D) + ${show(5.74)} / Re^${show(0.9)})]^2 = ${friction}`,
      },
      {
        label: tr ? "Basınç kaybı" : "Pressure loss",
        text: `Δp = f · (L / D) · ρ · v^2 / 2 = ${friction} · (${show(read(input.length))} / ${diameter}) · ${rho} · ${velocity}^2 / 2 = ${show(result.deltaP, 0)} Pa = ${show(result.deltaPBar, 3)} bar`,
      },
    ];
  },
};
