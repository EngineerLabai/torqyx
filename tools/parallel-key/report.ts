import { stepTools, type ToolReportFields } from "@/tools/_shared/report";
import { getParallelKeyCopy } from "./copy";
import type { ParallelKeyInput, ParallelKeyResult } from "./types";

export const parallelKeyReport: ToolReportFields<ParallelKeyInput, ParallelKeyResult> = {
  inputs: [
    { key: "shaftDiameter", label: { tr: "Mil çapı d", en: "Shaft diameter d" }, unit: "mm" },
    {
      key: "torque",
      label: { tr: "Tork T", en: "Torque T" },
      unit: "N·m",
      when: (input) => input.loadMode === "torque",
    },
    { key: "power", label: { tr: "Güç P", en: "Power P" }, unit: "kW", when: (input) => input.loadMode === "power" },
    {
      key: "speed",
      label: { tr: "Devir n", en: "Speed n" },
      unit: { tr: "d/dak", en: "rpm" },
      when: (input) => input.loadMode === "power",
    },
    { key: "applicationFactor", label: { tr: "Yük katsayısı K_A", en: "Application factor K_A" }, digits: 2 },
    { key: "keyLength", label: { tr: "Kama boyu L", en: "Key length L" }, unit: "mm" },
    {
      key: "keyForm",
      label: { tr: "Uç biçimi", en: "End shape" },
      read: (input, locale) => getParallelKeyCopy(locale).input.keyForms[input.keyForm],
    },
    { key: "keyCount", label: { tr: "Kama sayısı", en: "Number of keys" } },
    {
      key: "pressureSource",
      label: { tr: "İzin verilen basınç", en: "Permissible pressure" },
      read: (input, locale) => getParallelKeyCopy(locale).pressureSources[input.pressureSource],
    },
    {
      key: "yieldStrength",
      label: { tr: "En düşük akma dayanımı R_e", en: "Lowest yield strength R_e" },
      unit: "MPa",
      when: (input) => input.pressureSource === "yield",
    },
  ],
  results: [
    {
      key: "isSafe",
      label: { tr: "Sonuç", en: "Result" },
      read: (result, locale) => {
        const copy = getParallelKeyCopy(locale).result;
        return result.isSafe === null ? null : result.isSafe ? copy.safe : copy.unsafe;
      },
    },
    {
      key: "keyWidth",
      label: { tr: "Kama kesiti b × h", en: "Key section b × h" },
      unit: "mm",
      read: (result) => (result.keyWidth === null ? null : `${result.keyWidth} × ${result.keyHeight}`),
    },
    { key: "shaftDepth", label: { tr: "Mil kanalı t_1", en: "Shaft keyway t_1" }, unit: "mm" },
    { key: "force", label: { tr: "Kamaya gelen kuvvet F_t", en: "Force on the key F_t" }, unit: "N", digits: 0 },
    { key: "loadedLength", label: { tr: "Taşıyan boy l_tr", en: "Loaded length l_tr" }, unit: "mm" },
    { key: "pressure", label: { tr: "Göbekteki basınç p", en: "Pressure on the hub p" }, unit: "MPa", digits: 1 },
    {
      key: "allowablePressure",
      label: { tr: "İzin verilen basınç p_em", en: "Permissible pressure p_allow" },
      unit: "MPa",
      digits: 0,
    },
    { key: "shear", label: { tr: "Kesme gerilmesi τ", en: "Shear stress τ" }, unit: "MPa", digits: 1 },
    {
      key: "allowableShear",
      label: { tr: "İzin verilen kesme gerilmesi τ_em", en: "Permissible shear stress τ_allow" },
      unit: "MPa",
      digits: 0,
    },
    { key: "torqueCapacity", label: { tr: "Taşınabilen tork", en: "Torque it can carry" }, unit: "N·m", digits: 0 },
    { key: "recommendedLength", label: { tr: "En kısa uygun boy", en: "Shortest key that works" }, unit: "mm" },
  ],
  steps: (_input, result, locale) => {
    const { show: format } = stepTools(locale);
    const show = (value: number | null, digits = 1) => format(value, digits);
    if (result.isSafe === null || result.keyHeight === null || result.keyLength === null) return [];
    const { steps: names } = getParallelKeyCopy(locale).result;
    const { designTorque, nominalTorque, shaftDepth, loadedLength, pressure, allowablePressure, shear, allowableShear } = result;
    const force = show(result.force, 0);
    const width = show(result.keyWidth);
    const length = show(result.keyLength);
    const loaded = show(loadedLength);
    const shared = result.keyCount === 2 ? ` · ${show(1.5)}` : "";
    const allow = locale === "tr" ? "em" : "allow";
    const compare = (value: number | null, limit: number | null) =>
      (value ?? 0) <= (limit ?? 0) * (1 + 1e-9) ? "≤" : ">";
    const straight =
      result.keyForm === "A" ? `L − b = ${length} − ${width} = ${show(result.keyLength - (result.keyWidth ?? 0))}` : `L = ${length}`;
    const limited = result.lengthIsCapped ? ` ⇒ ${show(1.3)} · d = ${loaded} mm` : "";
    const next = result.recommendedLength !== null ? ` ⇒ L = ${show(result.recommendedLength)} mm` : "";

    return [
      {
        label: names.torque,
        text: `T_d = K_A · T = ${show((designTorque ?? 0) / (nominalTorque ?? 1), 2)} · ${show(nominalTorque)} = ${show(designTorque)} N·m`,
      },
      {
        label: names.force,
        text: `F_t = 2000 · T_d / d = 2000 · ${show(designTorque)} / ${show(result.shaftDiameter)} = ${force} N`,
      },
      { label: names.length, text: `l_tr = ${straight} mm${limited}` },
      {
        label: names.pressure,
        text: `p = F_t / ((h − t₁) · l_tr${shared}) = ${force} / (${show(result.keyHeight - (shaftDepth ?? 0))} · ${loaded}${shared}) = ${show(pressure)} MPa ${compare(pressure, allowablePressure)} p_${allow} = ${show(allowablePressure)} MPa`,
      },
      {
        label: names.shear,
        text: `τ = F_t / (b · l_tr${shared}) = ${force} / (${width} · ${loaded}${shared}) = ${show(shear)} MPa ${compare(shear, allowableShear)} τ_${allow} = ${show(allowableShear)} MPa`,
      },
      { label: names.required, text: `l_tr ≥ ${show(result.requiredLoadedLength)} mm${next}` },
    ];
  },
};
