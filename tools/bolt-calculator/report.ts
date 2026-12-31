import { ALL_BOLT_GRADES, NUT_FACTOR_PRESETS } from "@/data/bolt-torque-policy";
import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import type { BoltInput, BoltResult } from "./types";

export const boltReport: ToolReportFields<BoltInput, BoltResult> = {
  inputs: [
    { key: "d", label: { tr: "Anma çapı d", en: "Nominal diameter d" }, unit: "mm" },
    { key: "P", label: { tr: "Diş adımı P", en: "Thread pitch P" }, unit: "mm" },
    {
      key: "grade",
      label: { tr: "Kalite sınıfı", en: "Property class" },
      // "8.8" is a name, not a number: it keeps its dot in Turkish.
      options: Object.fromEntries(ALL_BOLT_GRADES.map((grade) => [grade, { tr: grade, en: grade }])),
    },
    { key: "preloadFactor", label: { tr: "Ön yük oranı c", en: "Preload factor c" }, digits: 2 },
    {
      key: "nutFactorPreset",
      label: { tr: "Yüzey ve yağlama", en: "Surface and lubrication" },
      options: {
        ...Object.fromEntries(NUT_FACTOR_PRESETS.map((preset) => [preset.key, preset.shortLabel])),
        custom: { tr: "Kendi K değerim", en: "My own K value" },
      },
    },
    {
      key: "customK",
      label: { tr: "Tork katsayısı K", en: "Nut factor K" },
      when: (input) => input.nutFactorPreset === "custom",
    },
  ],
  results: [
    { key: "torque", label: { tr: "Sıkma torku T", en: "Tightening torque T" }, unit: "N·m", digits: 1 },
    { key: "Fv", label: { tr: "Montaj ön yükü F_i", en: "Assembly preload F_i" }, unit: "kN", digits: 2 },
    { key: "torqueFactor", label: { tr: "Tork katsayısı K", en: "Nut factor K" }, digits: 2 },
    { key: "As", label: { tr: "Gerilme kesit alanı A_s", en: "Tensile stress area A_s" }, unit: "mm²", digits: 2 },
    { key: "proofStrength", label: { tr: "Proof gerilmesi S_p", en: "Proof strength S_p" }, unit: "MPa", digits: 0 },
    { key: "proofLoad", label: { tr: "Proof yükü F_p", en: "Proof load F_p" }, unit: "kN", digits: 2 },
    { key: "sigma", label: { tr: "Çekme gerilmesi σ", en: "Tensile stress σ" }, unit: "MPa", digits: 1 },
    { key: "safety", label: { tr: "Emniyet oranı S_p / σ", en: "Safety margin S_p / σ" }, digits: 2 },
  ],
  steps: (input, result, locale) => {
    const { read, show } = stepTools(locale);
    if (result.As === null || result.Fv === null || result.proofStrength === null) return [];
    const tr = locale === "tr";
    const d = show(read(input.d), 3);
    const area = show(result.As);
    const preload = show(result.Fv * 1000, 0);
    const proof = show(result.proofStrength, 0);
    return [
      {
        label: tr ? "Gerilme kesit alanı" : "Tensile stress area",
        text: `A_s = π / 4 · (d − ${show(0.9382, 4)} · P)^2 = π / 4 · (${d} − ${show(0.9382, 4)} · ${show(read(input.P), 3)})^2 = ${area} mm²`,
      },
      {
        label: tr ? "Montaj ön yükü" : "Assembly preload",
        text: `F_i = c · A_s · S_p = ${show(result.preloadFactor)} · ${area} · ${proof} = ${preload} N`,
      },
      {
        label: tr ? "Sıkma torku (d metre)" : "Tightening torque (d in meters)",
        text: `T = K · F_i · d = ${show(result.torqueFactor)} · ${preload} · ${show(read(input.d) / 1000, 4)} = ${show(result.torque, 1)} N·m`,
      },
      {
        label: tr ? "Cıvatadaki çekme gerilmesi" : "Tensile stress in the bolt",
        text: `σ = F_i / A_s = ${preload} / ${area} = ${show(result.sigma, 0)} MPa`,
      },
      {
        label: tr ? "Proof gerilmesine göre emniyet" : "Margin against the proof strength",
        text: `S_p / σ = ${proof} / ${show(result.sigma, 0)} = ${show(result.safety)}`,
      },
    ];
  },
};
