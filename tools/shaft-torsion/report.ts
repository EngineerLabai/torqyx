import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { ShaftTorsionInput, ShaftTorsionResult } from "./types";

export const shaftTorsionReport: ToolReportFields<ShaftTorsionInput, ShaftTorsionResult> = {
  inputs: [
    { key: "torque", label: { tr: "Tork T", en: "Torque T" }, unit: "N·m" },
    { key: "diameter", label: { tr: "Mil çapı d", en: "Shaft diameter d" }, unit: "mm" },
    { key: "length", label: { tr: "Mil uzunluğu L", en: "Shaft length L" }, unit: "mm" },
    { key: "shearModulus", label: { tr: "Kayma modülü G", en: "Shear modulus G" }, unit: "GPa" },
    {
      key: "allowableShear",
      label: { tr: "İzin verilen kayma gerilmesi", en: "Allowable shear stress" },
      unit: "MPa",
      when: (input) => Number(input.allowableShear.replace(",", ".")) > 0,
    },
  ],
  results: [
    { key: "tau", label: { tr: "En büyük kayma gerilmesi τ", en: "Maximum shear stress τ" }, unit: "MPa", digits: 2 },
    { key: "thetaDeg", label: { tr: "Dönme açısı θ", en: "Twist angle θ" }, unit: "°", digits: 3 },
    { key: "polarMoment", label: { tr: "Kutupsal atalet momenti J", en: "Polar moment of area J" }, unit: "mm⁴", digits: 0 },
    {
      key: "safety",
      label: { tr: "Emniyet katsayısı", en: "Safety factor" },
      digits: 2,
      when: (result) => result.safety !== null,
    },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.tau === null) return [];
    const tr = locale === "tr";
    const torque = show(read(input.torque) * 1000, 0);
    const d = show(read(input.diameter), 3);
    const inertia = show(result.polarMoment, 0);
    const tau = show(result.tau, 1);
    const steps = [
      {
        label: tr ? "Kayma gerilmesi (T, N·mm)" : "Shear stress (T in N·mm)",
        text: `τ = 16 · T / (π · d^3) = 16 · ${torque} / (π · ${d}^3) = ${tau} MPa`,
      },
      {
        label: tr ? "Kutupsal atalet momenti" : "Polar moment of area",
        text: `J = π · d^4 / 32 = π · ${d}^4 / 32 = ${inertia} mm⁴`,
      },
      {
        label: tr ? "Dönme açısı (G, MPa)" : "Twist angle (G in MPa)",
        text: `θ = T · L / (J · G) = ${torque} · ${show(read(input.length), 1)} / (${inertia} · ${show(read(input.shearModulus) * 1000, 0)}) = ${show(result.thetaRad, 4)} rad = ${show(result.thetaDeg)}°`,
      },
    ];
    if (result.safety === null) return steps;
    const allow = tr ? "em" : "allow";
    return [
      ...steps,
      {
        label: tr ? "Emniyet katsayısı" : "Safety factor",
        text: `S = τ_${allow} / τ = ${show(read(input.allowableShear), 1)} / ${tau} = ${show(result.safety)}`,
      },
    ];
  },
};
