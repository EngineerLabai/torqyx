import type { BoltInput, BoltResult, GradeKey, NutFactorPresetKey } from "./types";
import type { CalculationStep, CalculationStepStatus } from "@/tools/_shared/types";
import { parseEngineeringNumber } from "@/utils/number-parser";
import {
  BOLT_DIAMETER_PRESETS,
  computeStressAreaMm2,
  DEFAULT_NUT_FACTOR,
  DEFAULT_NUT_FACTOR_PRESET,
  DEFAULT_PRELOAD_FACTOR_VALUE,
  getIsoProofStrength,
  getIsoYieldStrength,
  getNutFactorPreset,
  getPresetNutFactorValue,
  ISO_898_1_GRADE_SPECS,
} from "@/data/bolt-torque-policy";

export const BOLT_PRESETS = BOLT_DIAMETER_PRESETS;

export function getProofStrength(grade: GradeKey, nominalDiameterMm = 8): number {
  return getIsoProofStrength(grade, nominalDiameterMm);
}

export function getYieldStrength(grade: GradeKey, nominalDiameterMm = 8): number {
  return getIsoYieldStrength(grade, nominalDiameterMm);
}

export function getTorqueFactor(preset: NutFactorPresetKey | string): number {
  const matched = getNutFactorPreset(preset);
  return matched ? matched.K : DEFAULT_NUT_FACTOR;
}

export function calculateTorqueFromNutFactor({
  nutFactor,
  preloadN,
  nominalDiameterM,
}: {
  nutFactor: number;
  preloadN: number;
  nominalDiameterM: number;
}): number | null {
  if (
    !Number.isFinite(nutFactor) ||
    !Number.isFinite(preloadN) ||
    !Number.isFinite(nominalDiameterM) ||
    nutFactor <= 0 ||
    preloadN <= 0 ||
    nominalDiameterM <= 0
  ) {
    return null;
  }
  return nutFactor * preloadN * nominalDiameterM;
}

export const DEFAULT_INPUT: BoltInput = {
  presetId: "M8",
  d: "8",
  P: "1.25",
  grade: "8.8",
  preloadFactor: DEFAULT_PRELOAD_FACTOR_VALUE,
  nutFactorPreset: DEFAULT_NUT_FACTOR_PRESET,
  customK: String(getPresetNutFactorValue(DEFAULT_NUT_FACTOR_PRESET)),
};

function resolvePreloadRatio(input: BoltInput): number | null {
  if (input.preloadFactor !== undefined && input.preloadFactor.trim() !== "") {
    const parsedFactor = parseEngineeringNumber(input.preloadFactor, { locale: input.locale });
    if (parsedFactor === null || parsedFactor <= 0 || parsedFactor > 1) return null;
    return parsedFactor;
  }

  if (input.preloadPercent !== undefined && input.preloadPercent.trim() !== "") {
    const parsedPercent = parseEngineeringNumber(input.preloadPercent, { locale: input.locale });
    if (parsedPercent === null || parsedPercent <= 0 || parsedPercent > 100) return null;
    return parsedPercent / 100;
  }

  return null;
}

function resolveNutFactor(input: BoltInput): number | null {
  const presetKey = input.nutFactorPreset ?? (input.friction as NutFactorPresetKey | undefined);

  if (presetKey === "custom") {
    const parsedK = parseEngineeringNumber(input.customK ?? "", { locale: input.locale });
    if (parsedK === null || !Number.isFinite(parsedK) || parsedK <= 0 || parsedK > 1.5) {
      return null;
    }
    return parsedK;
  }

  const preset = getNutFactorPreset(presetKey);
  return preset ? preset.K : null;
}

function getStepStatusForSafety(safety: number | null): "pass" | "warning" | "fail" | "info" {
  if (safety === null) return "info";
  if (safety >= 1.2) return "pass";
  if (safety >= 1.0) return "warning";
  return "fail";
}

function buildBoltAuditTrail(
  input: BoltInput,
  As: number,
  Sp: number,
  c: number,
  K: number,
  Fi_N: number,
  T_Nm: number,
  sigma: number,
  safety: number,
): CalculationStep[] {
  return [
    {
      id: "as",
      name: "Etkin Kesit Alanı A_s",
      formula: String.raw`A_s = \frac{\pi}{4} \times (d - 0.9382 \times P)^2`,
      variables: [
        { key: "d", label: "Nominal çap d", value: input.d, unit: "mm" },
        { key: "P", label: "Diş adımı P", value: input.P, unit: "mm" },
      ],
      result: As.toFixed(2),
      unit: "mm²",
      standard: "ISO 898-1",
      status: "pass" as CalculationStepStatus,
    },
    {
      id: "fi",
      name: "Montaj Ön Yükü F_i",
      formula: String.raw`F_i = c \times A_s \times S_p`,
      variables: [
        { key: "c", label: "Ön yük oranı c", value: c.toFixed(2), unit: "-" },
        { key: "Sp", label: "Proof gerilmesi S_p", value: Sp, unit: "MPa" },
        { key: "As", label: "Kesit alanı A_s", value: As.toFixed(2), unit: "mm²" },
      ],
      result: (Fi_N / 1000).toFixed(2),
      unit: "kN",
      standard: "Shigley / ISO 898-1",
      status: "pass" as CalculationStepStatus,
    },
    {
      id: "sigma",
      name: "Çekme Gerilmesi σ",
      formula: String.raw`\sigma = \frac{F_i}{A_s}`,
      variables: [
        { key: "Fi", label: "Ön yük F_i", value: (Fi_N / 1000).toFixed(2), unit: "kN" },
        { key: "As", label: "Kesit alanı A_s", value: As.toFixed(2), unit: "mm²" },
      ],
      result: sigma.toFixed(1),
      unit: "MPa",
      standard: "ISO 898-1",
      status: getStepStatusForSafety(safety) as CalculationStepStatus,
    },
    {
      id: "torque",
      name: "Sıkma Torku T",
      formula: String.raw`T = K \times F_i \times d`,
      variables: [
        { key: "K", label: "Tork katsayısı K", value: K.toFixed(2), unit: "-" },
        { key: "Fi", label: "Ön yük F_i", value: (Fi_N / 1000).toFixed(2), unit: "kN" },
        { key: "d", label: "Nominal çap d", value: input.d, unit: "mm" },
      ],
      result: T_Nm.toFixed(2),
      unit: "N·m",
      standard: "Shigley / Machinery's Handbook (Nut Factor)",
      status: "info" as CalculationStepStatus,
    },
    {
      id: "safety",
      name: "Proof Yük Emniyet Oranı S_p / σ",
      formula: String.raw`S = \frac{S_p}{\sigma}`,
      variables: [
        { key: "Sp", label: "Proof gerilmesi S_p", value: Sp, unit: "MPa" },
        { key: "sigma", label: "Gerilme σ", value: sigma.toFixed(1), unit: "MPa" },
      ],
      result: safety.toFixed(2),
      unit: "-",
      standard: "ISO 898-1",
      status: getStepStatusForSafety(safety) as CalculationStepStatus,
    },
  ];
}

export function calculateBolt(input: BoltInput): BoltResult {
  const emptyError = (error: string): BoltResult => ({
    As: null,
    Fv: null,
    torque: null,
    torqueFactor: null,
    preloadFactor: null,
    yieldStrength: null,
    proofStrength: null,
    proofLoad: null,
    sigma: null,
    safety: null,
    error,
  });

  const d = parseEngineeringNumber(input.d, { locale: input.locale });
  const P = parseEngineeringNumber(input.P, { locale: input.locale });
  const c = resolvePreloadRatio(input);
  const K = resolveNutFactor(input);

  if (!d || d <= 0 || !P || P <= 0) {
    return emptyError("d ve P değerlerini pozitif sayı olarak girin.");
  }

  if (c === null) {
    return emptyError("Geçerli bir ön yük oranı c seçin (0,75 veya 0,90).");
  }

  if (!ISO_898_1_GRADE_SPECS[input.grade]) {
    return emptyError("Geçerli bir ISO 898-1 kalite sınıfı seçin.");
  }

  if (K === null) {
    return emptyError("Geçerli bir K tork katsayısı veya yüzey ön ayarı girin.");
  }

  const Sp = getIsoProofStrength(input.grade, d);
  const Re = getIsoYieldStrength(input.grade, d);
  const As = computeStressAreaMm2(d, P);
  const Fp_N = As * Sp;
  const Fi_N = c * Fp_N;

  const T_Nm = calculateTorqueFromNutFactor({
    nutFactor: K,
    preloadN: Fi_N,
    nominalDiameterM: d / 1000,
  });

  if (T_Nm === null) {
    return {
      ...emptyError("Tork hesabı için geçerli K, ön yük ve nominal çap değerleri gerekir."),
      yieldStrength: Re,
      proofStrength: Sp,
    };
  }

  const sigma = Fi_N / As;
  const safety = Sp / sigma;

  return {
    As,
    Fv: Fi_N / 1000,
    torque: T_Nm,
    torqueFactor: K,
    preloadFactor: c,
    yieldStrength: Re,
    proofStrength: Sp,
    proofLoad: Fp_N / 1000,
    sigma,
    safety,
    auditTrail: () => buildBoltAuditTrail(input, As, Sp, c, K, Fi_N, T_Nm, sigma, safety),
  };
}
