import type { CalculationStep } from "@/tools/_shared/types";
import type {
  BoltPreset,
  BoltPresetId,
  GradeKey,
  NutFactorPresetKey,
} from "@/data/bolt-torque-policy";

export type { BoltPreset, BoltPresetId, GradeKey, NutFactorPresetKey };

export type BoltInput = {
  presetId: BoltPresetId;
  d: string;
  P: string;
  grade: GradeKey;
  /** Preload ratio c against ISO 898-1 proof stress S_p ("0.75" or "0.90"). */
  preloadFactor: string;
  /** Surface condition preset for empirical nut factor K (or "custom"). */
  nutFactorPreset: NutFactorPresetKey;
  /** User-entered K when nutFactorPreset === "custom". */
  customK?: string;
  /** Legacy fields kept optional for backward-compatible shared URLs/tests. */
  preloadPercent?: string;
  friction?: string;
  locale?: "tr" | "en";
};

export type BoltResult = {
  As: number | null;
  Fv: number | null;
  torque: number | null;
  torqueFactor: number | null;
  preloadFactor: number | null;
  yieldStrength: number | null;
  proofStrength: number | null;
  proofLoad: number | null;
  sigma: number | null;
  safety: number | null;
  error?: string;
  auditTrail?: CalculationStep[] | (() => CalculationStep[] | null);
};
