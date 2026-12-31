import type { KeyForm } from "@/lib/parallel-key-strength";
import type { Locale } from "@/utils/locale";

/** Where the permissible pressure on the hub flank comes from. */
export type PressureSource = "steel" | "quenched" | "castIron" | "aluminium" | "yield" | "custom";

export type ParallelKeyInput = {
  shaftDiameter: string;
  loadMode: "torque" | "power";
  torque: string;
  power: string;
  speed: string;
  applicationFactor: string;
  keyLength: string;
  keyForm: KeyForm;
  keyCount: "1" | "2";
  sizeMode: "din" | "custom";
  keyWidth: string;
  keyHeight: string;
  shaftDepth: string;
  pressureSource: PressureSource;
  /** Lowest yield strength of shaft, hub and key; used when `pressureSource` is "yield". */
  yieldStrength: string;
  /** Used when `pressureSource` is "custom". */
  allowablePressure: string;
  allowableShear: string;
  locale?: Locale;
};

export type ParallelKeyField = Exclude<keyof ParallelKeyInput, "locale">;

export type ParallelKeyResult = {
  locale: Locale;
  error?: string;
  shaftDiameter: number | null;
  keyWidth: number | null;
  keyHeight: number | null;
  shaftDepth: number | null;
  keyLength: number | null;
  keyForm: KeyForm;
  keyCount: 1 | 2;
  /** Torque from the machine data, before the application factor, N·m. */
  nominalTorque: number | null;
  /** Torque used in the check, N·m. */
  designTorque: number | null;
  force: number | null;
  loadedLength: number | null;
  loadedLengthLimit: number | null;
  /** The key is longer than method C may count. */
  lengthIsCapped: boolean;
  pressure: number | null;
  allowablePressure: number | null;
  shear: number | null;
  allowableShear: number | null;
  /** Largest nominal torque this joint can carry with the chosen application factor, N·m. */
  torqueCapacity: number | null;
  requiredLoadedLength: number | null;
  /** Shortest standard length that passes both checks; null when no length is enough. */
  recommendedLength: number | null;
  isSafe: boolean | null;
};
