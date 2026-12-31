import type { BoltInput, BoltResult, GradeKey, NutFactorPresetKey } from "./types";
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

const MESSAGES = {
  tr: {
    size: "Anma çapı ve diş adımı için sıfırdan büyük değer girin.",
    preload: "Ön yük oranı c için 0,75 veya 0,90 seçin.",
    grade: "Listeden bir kalite sınıfı seçin.",
    factor: "Listeden bir yüzey seçin ya da K için 0 ile 1,5 arasında bir değer girin.",
    torque: "Tork bu değerlerle hesaplanamıyor.",
  },
  en: {
    size: "Enter values above zero for the nominal diameter and the thread pitch.",
    preload: "Choose 0.75 or 0.90 for the preload factor c.",
    grade: "Choose a property class from the list.",
    factor: "Choose a surface from the list or enter a K between 0 and 1.5.",
    torque: "The torque cannot be calculated from these values.",
  },
} as const;

export function calculateBolt(input: BoltInput): BoltResult {
  const messages = MESSAGES[input.locale ?? "tr"];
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
    return emptyError(messages.size);
  }

  if (c === null) {
    return emptyError(messages.preload);
  }

  if (!ISO_898_1_GRADE_SPECS[input.grade]) {
    return emptyError(messages.grade);
  }

  if (K === null) {
    return emptyError(messages.factor);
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
      ...emptyError(messages.torque),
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
  };
}
