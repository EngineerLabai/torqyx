import { getLoadedLength, getTorqueCapacity, type KeyForm } from "@/lib/parallel-key-strength";
import { withLocalePrefix } from "@/utils/locale-path";

/**
 * Parallel keys, high form, to DIN 6885-1 (same sections as ISO 773).
 * Checked on 31 Dec 2026 against DIN 6885-1, BS 4235-1 and JIS B 1301 tables.
 */
export interface KeyDefinition {
  id: string;
  /** Shaft diameter range: over dMin, up to and including dMax (6 mm itself belongs to the first row). */
  dMin: number;
  dMax: number;
  /** Shaft diameter used for the torque in the table, mm. */
  dNominal: number;
  /** Key width, mm. */
  b: number;
  /** Key height, mm. */
  h: number;
  /** Depth of the keyway in the shaft, mm. */
  t1: number;
  /** Depth of the keyway in the hub, mm. Includes the clearance above the key. */
  t2: number;
  /** Corner radius at the bottom of the keyway, mm. */
  cornerRadius: string;
  /** Tolerance of t1 and t2, mm. */
  tolDepth: string;
  /** Standard key lengths, mm. */
  standardLengths: number[];
  /** Length used for the torque in the table, mm. */
  defaultLength: number;
}

export const PARALLEL_KEY_DEFINITIONS: KeyDefinition[] = [
  {
    id: "d6-8",
    dMin: 6,
    dMax: 8,
    dNominal: 8,
    b: 2,
    h: 2,
    t1: 1.2,
    t2: 1.0,
    cornerRadius: "0.08–0.16",
    tolDepth: "+0.1 / 0",
    standardLengths: [6, 8, 10, 12, 14, 16, 18, 20],
    defaultLength: 12,
  },
  {
    id: "d8-10",
    dMin: 8,
    dMax: 10,
    dNominal: 10,
    b: 3,
    h: 3,
    t1: 1.8,
    t2: 1.4,
    cornerRadius: "0.08–0.16",
    tolDepth: "+0.1 / 0",
    standardLengths: [6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36],
    defaultLength: 16,
  },
  {
    id: "d10-12",
    dMin: 10,
    dMax: 12,
    dNominal: 12,
    b: 4,
    h: 4,
    t1: 2.5,
    t2: 1.8,
    cornerRadius: "0.08–0.16",
    tolDepth: "+0.1 / 0",
    standardLengths: [8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36, 40, 45],
    defaultLength: 18,
  },
  {
    id: "d12-17",
    dMin: 12,
    dMax: 17,
    dNominal: 16,
    b: 5,
    h: 5,
    t1: 3.0,
    t2: 2.3,
    cornerRadius: "0.16–0.25",
    tolDepth: "+0.1 / 0",
    standardLengths: [10, 12, 14, 16, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56],
    defaultLength: 25,
  },
  {
    id: "d17-22",
    dMin: 17,
    dMax: 22,
    dNominal: 20,
    b: 6,
    h: 6,
    t1: 3.5,
    t2: 2.8,
    cornerRadius: "0.16–0.25",
    tolDepth: "+0.1 / 0",
    standardLengths: [14, 16, 18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70],
    defaultLength: 32,
  },
  {
    id: "d22-30",
    dMin: 22,
    dMax: 30,
    dNominal: 25,
    b: 8,
    h: 7,
    t1: 4.0,
    t2: 3.3,
    cornerRadius: "0.16–0.25",
    tolDepth: "+0.2 / 0",
    standardLengths: [18, 20, 22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90],
    defaultLength: 40,
  },
  {
    id: "d30-38",
    dMin: 30,
    dMax: 38,
    dNominal: 35,
    b: 10,
    h: 8,
    t1: 5.0,
    t2: 3.3,
    cornerRadius: "0.25–0.40",
    tolDepth: "+0.2 / 0",
    standardLengths: [22, 25, 28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110],
    defaultLength: 50,
  },
  {
    id: "d38-44",
    dMin: 38,
    dMax: 44,
    dNominal: 40,
    b: 12,
    h: 8,
    t1: 5.0,
    t2: 3.3,
    cornerRadius: "0.25–0.40",
    tolDepth: "+0.2 / 0",
    standardLengths: [28, 32, 36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140],
    defaultLength: 56,
  },
  {
    id: "d44-50",
    dMin: 44,
    dMax: 50,
    dNominal: 48,
    b: 14,
    h: 9,
    t1: 5.5,
    t2: 3.8,
    cornerRadius: "0.25–0.40",
    tolDepth: "+0.2 / 0",
    standardLengths: [36, 40, 45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160],
    defaultLength: 70,
  },
  {
    id: "d50-58",
    dMin: 50,
    dMax: 58,
    dNominal: 55,
    b: 16,
    h: 10,
    t1: 6.0,
    t2: 4.3,
    cornerRadius: "0.25–0.40",
    tolDepth: "+0.2 / 0",
    standardLengths: [45, 50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180],
    defaultLength: 80,
  },
  {
    id: "d58-65",
    dMin: 58,
    dMax: 65,
    dNominal: 60,
    b: 18,
    h: 11,
    t1: 7.0,
    t2: 4.4,
    cornerRadius: "0.25–0.40",
    tolDepth: "+0.2 / 0",
    standardLengths: [50, 56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200],
    defaultLength: 90,
  },
  {
    id: "d65-75",
    dMin: 65,
    dMax: 75,
    dNominal: 70,
    b: 20,
    h: 12,
    t1: 7.5,
    t2: 4.9,
    cornerRadius: "0.40–0.60",
    tolDepth: "+0.2 / 0",
    standardLengths: [56, 63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 220],
    defaultLength: 100,
  },
  {
    id: "d75-85",
    dMin: 75,
    dMax: 85,
    dNominal: 80,
    b: 22,
    h: 14,
    t1: 9.0,
    t2: 5.4,
    cornerRadius: "0.40–0.60",
    tolDepth: "+0.2 / 0",
    standardLengths: [63, 70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 220, 250],
    defaultLength: 110,
  },
  {
    id: "d85-95",
    dMin: 85,
    dMax: 95,
    dNominal: 90,
    b: 25,
    h: 14,
    t1: 9.0,
    t2: 5.4,
    cornerRadius: "0.40–0.60",
    tolDepth: "+0.2 / 0",
    standardLengths: [70, 80, 90, 100, 110, 125, 140, 160, 180, 200, 220, 250, 280],
    defaultLength: 125,
  },
  {
    id: "d95-110",
    dMin: 95,
    dMax: 110,
    dNominal: 100,
    b: 28,
    h: 16,
    t1: 10.0,
    t2: 6.4,
    cornerRadius: "0.40–0.60",
    tolDepth: "+0.2 / 0",
    standardLengths: [80, 90, 100, 110, 125, 140, 160, 180, 200, 220, 250, 280, 320],
    defaultLength: 140,
  },
  {
    id: "d110-130",
    dMin: 110,
    dMax: 130,
    dNominal: 120,
    b: 32,
    h: 18,
    t1: 11.0,
    t2: 7.4,
    cornerRadius: "0.40–0.60",
    tolDepth: "+0.2 / 0",
    standardLengths: [90, 100, 110, 125, 140, 160, 180, 200, 220, 250, 280, 320, 360],
    defaultLength: 160,
  },
  {
    id: "d130-150",
    dMin: 130,
    dMax: 150,
    dNominal: 140,
    b: 36,
    h: 20,
    t1: 12.0,
    t2: 8.4,
    cornerRadius: "0.70–1.00",
    tolDepth: "+0.3 / 0",
    standardLengths: [100, 110, 125, 140, 160, 180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 180,
  },
  {
    id: "d150-170",
    dMin: 150,
    dMax: 170,
    dNominal: 160,
    b: 40,
    h: 22,
    t1: 13.0,
    t2: 9.4,
    cornerRadius: "0.70–1.00",
    tolDepth: "+0.3 / 0",
    standardLengths: [110, 125, 140, 160, 180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 200,
  },
  {
    id: "d170-200",
    dMin: 170,
    dMax: 200,
    dNominal: 180,
    b: 45,
    h: 25,
    t1: 15.0,
    t2: 10.4,
    cornerRadius: "0.70–1.00",
    tolDepth: "+0.3 / 0",
    standardLengths: [125, 140, 160, 180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 220,
  },
  {
    id: "d200-230",
    dMin: 200,
    dMax: 230,
    dNominal: 220,
    b: 50,
    h: 28,
    t1: 17.0,
    t2: 11.4,
    cornerRadius: "0.70–1.00",
    tolDepth: "+0.3 / 0",
    standardLengths: [140, 160, 180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 250,
  },
  {
    id: "d230-260",
    dMin: 230,
    dMax: 260,
    dNominal: 250,
    b: 56,
    h: 32,
    t1: 20.0,
    t2: 12.4,
    cornerRadius: "1.20–1.60",
    tolDepth: "+0.3 / 0",
    standardLengths: [160, 180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 280,
  },
  {
    id: "d260-290",
    dMin: 260,
    dMax: 290,
    dNominal: 280,
    b: 63,
    h: 32,
    t1: 20.0,
    t2: 12.4,
    cornerRadius: "1.20–1.60",
    tolDepth: "+0.3 / 0",
    standardLengths: [180, 200, 220, 250, 280, 320, 360, 400],
    defaultLength: 320,
  },
  {
    id: "d290-330",
    dMin: 290,
    dMax: 330,
    dNominal: 300,
    b: 70,
    h: 36,
    t1: 22.0,
    t2: 14.4,
    cornerRadius: "1.20–1.60",
    tolDepth: "+0.3 / 0",
    standardLengths: [200, 220, 250, 280, 320, 360, 400],
    defaultLength: 360,
  },
  {
    id: "d330-380",
    dMin: 330,
    dMax: 380,
    dNominal: 350,
    b: 80,
    h: 40,
    t1: 25.0,
    t2: 15.4,
    cornerRadius: "2.00–2.50",
    tolDepth: "+0.3 / 0",
    standardLengths: [220, 250, 280, 320, 360, 400],
    defaultLength: 400,
  },
  {
    id: "d380-440",
    dMin: 380,
    dMax: 440,
    dNominal: 400,
    b: 90,
    h: 45,
    t1: 28.0,
    t2: 17.4,
    cornerRadius: "2.00–2.50",
    tolDepth: "+0.3 / 0",
    standardLengths: [250, 280, 320, 360, 400],
    defaultLength: 400,
  },
  {
    id: "d440-500",
    dMin: 440,
    dMax: 500,
    dNominal: 480,
    b: 100,
    h: 50,
    t1: 31.0,
    t2: 19.5,
    cornerRadius: "2.00–2.50",
    tolDepth: "+0.3 / 0",
    standardLengths: [280, 320, 360, 400],
    defaultLength: 400,
  },
];

/** Limit deviations in mm, upper / lower, from ISO 286-2. */
export interface KeywayToleranceBand {
  id: string;
  /** Key widths covered by the band, mm. */
  widths: string;
  maxWidth: number;
  /** Key width h9. */
  h9: string;
  /** Shaft keyway, sliding hub. */
  H9: string;
  /** Hub keyway, sliding hub. */
  D10: string;
  /** Shaft keyway, normal fit. */
  N9: string;
  /** Hub keyway, normal fit. */
  JS9: string;
  /** Shaft and hub keyway, tight fit. */
  P9: string;
}

export const KEYWAY_TOLERANCE_BANDS: readonly KeywayToleranceBand[] = [
  { id: "b2-3", widths: "2–3", maxWidth: 3, h9: "0 / −0.025", H9: "+0.025 / 0", D10: "+0.060 / +0.020", N9: "−0.004 / −0.029", JS9: "±0.0125", P9: "−0.006 / −0.031" },
  { id: "b4-6", widths: "4–6", maxWidth: 6, h9: "0 / −0.030", H9: "+0.030 / 0", D10: "+0.078 / +0.030", N9: "0 / −0.030", JS9: "±0.015", P9: "−0.012 / −0.042" },
  { id: "b8-10", widths: "8–10", maxWidth: 10, h9: "0 / −0.036", H9: "+0.036 / 0", D10: "+0.098 / +0.040", N9: "0 / −0.036", JS9: "±0.018", P9: "−0.015 / −0.051" },
  { id: "b12-18", widths: "12–18", maxWidth: 18, h9: "0 / −0.043", H9: "+0.043 / 0", D10: "+0.120 / +0.050", N9: "0 / −0.043", JS9: "±0.0215", P9: "−0.018 / −0.061" },
  { id: "b20-28", widths: "20–28", maxWidth: 30, h9: "0 / −0.052", H9: "+0.052 / 0", D10: "+0.149 / +0.065", N9: "0 / −0.052", JS9: "±0.026", P9: "−0.022 / −0.074" },
  { id: "b32-50", widths: "32–50", maxWidth: 50, h9: "0 / −0.062", H9: "+0.062 / 0", D10: "+0.180 / +0.080", N9: "0 / −0.062", JS9: "±0.031", P9: "−0.026 / −0.088" },
  { id: "b56-80", widths: "56–80", maxWidth: 80, h9: "0 / −0.074", H9: "+0.074 / 0", D10: "+0.220 / +0.100", N9: "0 / −0.074", JS9: "±0.037", P9: "−0.032 / −0.106" },
  { id: "b90-100", widths: "90–100", maxWidth: 120, h9: "0 / −0.087", H9: "+0.087 / 0", D10: "+0.260 / +0.120", N9: "0 / −0.087", JS9: "±0.0435", P9: "−0.037 / −0.124" },
];

/** The key section that DIN 6885-1 gives for a shaft, or null outside 6–500 mm. */
export const findKeyForShaft = (shaftDiameter: number): KeyDefinition | null =>
  PARALLEL_KEY_DEFINITIONS.find(
    (def, index) => shaftDiameter <= def.dMax && (index === 0 ? shaftDiameter >= def.dMin : shaftDiameter > def.dMin),
  ) ?? null;

/** Cautious permissible pressures on the hub flank, MPa. */
export const PERMISSIBLE_PRESSURE = { steel: 100, castIron: 60 } as const;
/** 0.4 × 370 MPa, the yield strength of C45 key steel. */
export const PERMISSIBLE_KEY_SHEAR = 148;

export interface KeyCapacityParams {
  shaftDiameter: number; // mm
  keyWidth: number; // mm (b)
  keyHeight: number; // mm (h)
  t1: number; // mm (shaft keyway depth)
  length: number; // mm (L)
  shape?: KeyForm;
  pemSteel?: number; // Permissible pressure for a steel hub, MPa
  pemCastIron?: number; // Permissible pressure for a cast iron hub, MPa
}

export interface KeyCapacityResult {
  leff: number; // Loaded length (mm), at most 1.3 × shaft diameter
  torqueSteelNm: number; // Max torque with a steel hub (N·m)
  torqueCastIronNm: number; // Max torque with a cast iron hub (N·m)
  shearCapacityNm: number; // Torque at which the key reaches its shear limit (N·m)
  limitingFactorSteel: "surface_pressure" | "key_shear";
}

/** Torque capacity of one key after method C of DIN 6892, without an application factor. */
export function calculateKeyCapacity({
  shaftDiameter,
  keyWidth,
  keyHeight,
  t1,
  length,
  shape = "A",
  pemSteel = PERMISSIBLE_PRESSURE.steel,
  pemCastIron = PERMISSIBLE_PRESSURE.castIron,
}: KeyCapacityParams): KeyCapacityResult {
  const { loaded } = getLoadedLength({ length, keyWidth, shaftDiameter, form: shape });
  const capacity = (allowable: number, faceWidth: number) =>
    Number(getTorqueCapacity({ allowable, faceWidth, loadedLength: loaded, shaftDiameter, keyCount: 1 }).toFixed(2));

  const torqueSteelNm = capacity(pemSteel, keyHeight - t1);
  const torqueCastIronNm = capacity(pemCastIron, keyHeight - t1);
  const shearCapacityNm = capacity(PERMISSIBLE_KEY_SHEAR, keyWidth);

  return {
    leff: Number(loaded.toFixed(1)),
    torqueSteelNm,
    torqueCastIronNm,
    shearCapacityNm,
    limitingFactorSteel: torqueSteelNm <= shearCapacityNm ? "surface_pressure" : "key_shear",
  };
}

export interface ParallelKeyRow extends KeyDefinition {
  shaftRange: string;
  crossSection: string; // "12 × 8"
  leffA: number;
  leffB: number;
  torqueSteelDefaultNm: number; // at defaultLength, form A, steel hub
  torqueCastIronDefaultNm: number; // at defaultLength, form A, cast iron hub
  calculatorUrlTr: string;
  calculatorUrlEn: string;
}

/** Address of the key calculator with this shaft and key filled in. */
export const getKeyCalculatorUrl = (locale: "tr" | "en", params: { shaftDiameter: number; keyLength: number; torque: number }) =>
  `${withLocalePrefix("/tools/parallel-key", locale)}#shaftDiameter=${params.shaftDiameter}&keyLength=${params.keyLength}&torque=${params.torque}&applicationFactor=1`;

export function generateParallelKeyTable(): ParallelKeyRow[] {
  return PARALLEL_KEY_DEFINITIONS.map((def) => {
    const base = {
      shaftDiameter: def.dNominal,
      keyWidth: def.b,
      keyHeight: def.h,
      t1: def.t1,
      length: def.defaultLength,
    };
    const capA = calculateKeyCapacity({ ...base, shape: "A" });
    const capB = calculateKeyCapacity({ ...base, shape: "B" });
    const prefill = {
      shaftDiameter: def.dNominal,
      keyLength: def.defaultLength,
      torque: Math.floor(capA.torqueSteelNm),
    };

    return {
      ...def,
      shaftRange: `${def.dMin} – ${def.dMax} mm`,
      crossSection: `${def.b} × ${def.h}`,
      leffA: capA.leff,
      leffB: capB.leff,
      torqueSteelDefaultNm: capA.torqueSteelNm,
      torqueCastIronDefaultNm: capA.torqueCastIronNm,
      calculatorUrlTr: getKeyCalculatorUrl("tr", prefill),
      calculatorUrlEn: getKeyCalculatorUrl("en", prefill),
    };
  });
}

export const PARALLEL_KEY_TABLE_DATA = generateParallelKeyTable();
