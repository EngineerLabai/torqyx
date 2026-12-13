import type { Locale } from "@/utils/locale";
import boltGradesTable from "./standards/bolt-grades.json";

export type GradeKey = "4.8" | "5.8" | "6.8" | "8.8" | "10.9" | "12.9";

export type NutFactorPresetKey =
  | "unknown"
  | "uncoated"
  | "zinc"
  | "lubricated"
  | "cadmium"
  | "custom";

export type PreloadFactorKey = "reusable" | "permanent";

export type BoltPresetId =
  | "custom"
  | "M3"
  | "M4"
  | "M5"
  | "M6"
  | "M8"
  | "M10"
  | "M12"
  | "M16";

export type BoltPreset = {
  id: Exclude<BoltPresetId, "custom">;
  label: string;
  d: number;
  P: number;
};

export const BOLT_DIAMETER_PRESETS: BoltPreset[] = [
  { id: "M3", label: "M3 x 0.50", d: 3, P: 0.5 },
  { id: "M4", label: "M4 x 0.70", d: 4, P: 0.7 },
  { id: "M5", label: "M5 x 0.80", d: 5, P: 0.8 },
  { id: "M6", label: "M6 x 1.00", d: 6, P: 1.0 },
  { id: "M8", label: "M8 x 1.25", d: 8, P: 1.25 },
  { id: "M10", label: "M10 x 1.50", d: 10, P: 1.5 },
  { id: "M12", label: "M12 x 1.75", d: 12, P: 1.75 },
  { id: "M16", label: "M16 x 2.00", d: 16, P: 2.0 },
];

export const ALL_BOLT_GRADES: readonly GradeKey[] = [
  "4.8",
  "5.8",
  "6.8",
  "8.8",
  "10.9",
  "12.9",
] as const;

export const TABLE_BOLT_GRADES = ["8.8", "10.9", "12.9"] as const;
export type TableBoltGradeKey = (typeof TABLE_BOLT_GRADES)[number];

export type GradeStrengthSpec = {
  proofSmallMPa: number;
  proofLargeMPa: number;
  yieldSmallMPa: number;
  yieldLargeMPa: number;
  nominalYieldMPa: number;
  tensileSmallMPa: number;
  tensileLargeMPa: number;
  hardnessSmall: string;
  hardnessLarge: string;
  note: Record<Locale, string>;
};

type BoltGradeTableRow = {
  grade: GradeKey;
  diameterRange: string | Record<Locale, string>;
  minYield: number;
  nominalYield: number;
  minTensile: number;
  proofStress: number;
  hardness: string;
  note: Record<Locale, string>;
};

function buildIsoGradeSpecs(): Record<GradeKey, GradeStrengthSpec> {
  const rows = boltGradesTable.rows as BoltGradeTableRow[];
  const map = {} as Record<GradeKey, GradeStrengthSpec>;

  for (const grade of ALL_BOLT_GRADES) {
    const matching = rows.filter((row) => row.grade === grade);
    const smallRow =
      matching.find((row) => row.diameterRange !== "d > 16 mm") ?? matching[0];
    const largeRow =
      matching.find((row) => row.diameterRange === "d > 16 mm") ?? smallRow;

    if (!smallRow || !largeRow) {
      throw new Error(`Missing ISO 898-1 grade spec in bolt-grades.json for ${grade}`);
    }

    map[grade] = {
      proofSmallMPa: smallRow.proofStress,
      proofLargeMPa: largeRow.proofStress,
      yieldSmallMPa: smallRow.minYield,
      yieldLargeMPa: largeRow.minYield,
      nominalYieldMPa: smallRow.nominalYield,
      tensileSmallMPa: smallRow.minTensile,
      tensileLargeMPa: largeRow.minTensile,
      hardnessSmall: smallRow.hardness,
      hardnessLarge: largeRow.hardness,
      note: smallRow.note,
    };
  }

  return map;
}

/**
 * ISO 898-1 minimum proof stress (S_p), min. R_p0.2, nominal R_p0.2, and min. R_m (MPa),
 * read directly from the single raw dataset data/standards/bolt-grades.json.
 */
export const ISO_898_1_GRADE_SPECS: Record<GradeKey, GradeStrengthSpec> = buildIsoGradeSpecs();

export function getIsoGradeSpec(grade: GradeKey): GradeStrengthSpec {
  return ISO_898_1_GRADE_SPECS[grade];
}

export function getIsoProofStrength(grade: GradeKey, nominalDiameterMm = 8): number {
  const spec = ISO_898_1_GRADE_SPECS[grade];
  return nominalDiameterMm > 16 ? spec.proofLargeMPa : spec.proofSmallMPa;
}

export function getIsoYieldStrength(grade: GradeKey, nominalDiameterMm = 8): number {
  const spec = ISO_898_1_GRADE_SPECS[grade];
  return nominalDiameterMm > 16 ? spec.yieldLargeMPa : spec.yieldSmallMPa;
}

export function getIsoNominalYieldStrength(grade: GradeKey): number {
  return ISO_898_1_GRADE_SPECS[grade].nominalYieldMPa;
}

export function getIsoTensileStrength(grade: GradeKey, nominalDiameterMm = 8): number {
  const spec = ISO_898_1_GRADE_SPECS[grade];
  return nominalDiameterMm > 16 ? spec.tensileLargeMPa : spec.tensileSmallMPa;
}

export type StainlessBoltGradeKey = "A2" | "A4";

export type StainlessBoltGradeSpec = {
  grade: StainlessBoltGradeKey;
  standard: "ISO 3506";
  label: Record<Locale, string>;
  minTensileMPa: number;
  minYieldMPa: number;
  hardness: string;
  note: Record<Locale, string>;
};

export const STAINLESS_BOLT_GRADES: readonly StainlessBoltGradeSpec[] = [
  {
    grade: "A2",
    standard: "ISO 3506",
    label: { tr: "A2 Paslanmaz (A2-70)", en: "A2 Stainless (A2-70)" },
    minTensileMPa: 700,
    minYieldMPa: 450,
    hardness: "~25 HRC",
    note: {
      tr: "İyi korozyon direnci, karbon çeliklere göre daha düşük mekanik dayanım",
      en: "Good corrosion resistance, lower mechanical strength than alloy carbon steel",
    },
  },
  {
    grade: "A4",
    standard: "ISO 3506",
    label: { tr: "A4 Paslanmaz (A4-80)", en: "A4 Stainless (A4-80)" },
    minTensileMPa: 800,
    minYieldMPa: 600,
    hardness: "~29 HRC",
    note: {
      tr: "Asit/kimyasal ve deniz suyu ortamına dayanıklı paslanmaz sınıf",
      en: "Acid/chemical and marine salt-spray resistant stainless grade",
    },
  },
] as const;

export type PreloadFactorOption = {
  key: PreloadFactorKey;
  c: number;
  value: string;
  label: Record<Locale, string>;
  shortLabel: Record<Locale, string>;
};

export const PRELOAD_FACTOR_OPTIONS: readonly PreloadFactorOption[] = [
  {
    key: "reusable",
    c: 0.75,
    value: "0.75",
    label: {
      tr: "Sökülüp tekrar takılan bağlantı (c = 0,75)",
      en: "Reusable / non-permanent connection (c = 0.75)",
    },
    shortLabel: {
      tr: "Sökülüp tekrar takılan bağlantı",
      en: "Reusable connection",
    },
  },
  {
    key: "permanent",
    c: 0.9,
    value: "0.90",
    label: {
      tr: "Kalıcı bağlantı — cıvata yeniden kullanılmaz (c = 0,90)",
      en: "Permanent connection — bolt not reused (c = 0.90)",
    },
    shortLabel: {
      tr: "Kalıcı bağlantı",
      en: "Permanent connection",
    },
  },
] as const;

export const DEFAULT_PRELOAD_FACTOR_KEY: PreloadFactorKey = "reusable";
export const DEFAULT_PRELOAD_FACTOR = PRELOAD_FACTOR_OPTIONS[0].c;
export const DEFAULT_PRELOAD_FACTOR_VALUE = PRELOAD_FACTOR_OPTIONS[0].value;

export type NutFactorPresetOption = {
  key: Exclude<NutFactorPresetKey, "custom">;
  K: number;
  label: Record<Locale, string>;
  shortLabel: Record<Locale, string>;
};

/**
 * Single source of truth for Nut Factor (K) presets.
 * Sources: Shigley's Mechanical Engineering Design & Machinery's Handbook.
 */
export const NUT_FACTOR_PRESETS: readonly NutFactorPresetOption[] = [
  {
    key: "unknown",
    K: 0.2,
    label: {
      tr: "Bilinmiyor (K = 0,20 — varsayılan)",
      en: "Unknown (K = 0.20 — default)",
    },
    shortLabel: {
      tr: "Bilinmiyor",
      en: "Unknown",
    },
  },
  {
    key: "uncoated",
    K: 0.3,
    label: {
      tr: "Kaplamasız / siyah yüzey (K = 0,30)",
      en: "Uncoated / black oxide surface (K = 0.30)",
    },
    shortLabel: {
      tr: "Kaplamasız / siyah yüzey",
      en: "Uncoated / black oxide",
    },
  },
  {
    key: "zinc",
    K: 0.2,
    label: {
      tr: "Çinko kaplı (K = 0,20)",
      en: "Zinc-plated (K = 0.20)",
    },
    shortLabel: {
      tr: "Çinko kaplı",
      en: "Zinc-plated",
    },
  },
  {
    key: "lubricated",
    K: 0.18,
    label: {
      tr: "Yağlanmış (K = 0,18)",
      en: "Lubricated (K = 0.18)",
    },
    shortLabel: {
      tr: "Yağlanmış",
      en: "Lubricated",
    },
  },
  {
    key: "cadmium",
    K: 0.16,
    label: {
      tr: "Kadmiyum kaplı (K = 0,16)",
      en: "Cadmium-plated (K = 0.16)",
    },
    shortLabel: {
      tr: "Kadmiyum kaplı",
      en: "Cadmium-plated",
    },
  },
] as const;

export const DEFAULT_NUT_FACTOR_PRESET: Exclude<NutFactorPresetKey, "custom"> = "unknown";
export const DEFAULT_NUT_FACTOR =
  NUT_FACTOR_PRESETS.find((item) => item.key === DEFAULT_NUT_FACTOR_PRESET)!.K;

export function getNutFactorPreset(
  preset: NutFactorPresetKey | string | undefined,
): NutFactorPresetOption | null {
  if (!preset || preset === "custom") return null;

  const direct = NUT_FACTOR_PRESETS.find((item) => item.key === preset);
  if (direct) return direct;

  // Backward compatibility for legacy URLs/bookmarks using older key names
  const legacyMap: Record<string, Exclude<NutFactorPresetKey, "custom">> = {
    dry: "uncoated",
    oiled: "lubricated",
    coated: "zinc",
  };
  const mappedKey = legacyMap[preset];
  return mappedKey ? NUT_FACTOR_PRESETS.find((item) => item.key === mappedKey) ?? null : null;
}

export function getPresetNutFactorValue(preset: Exclude<NutFactorPresetKey, "custom">): number {
  const found = getNutFactorPreset(preset);
  if (!found) {
    throw new Error(`Unknown nut-factor preset: ${preset}`);
  }
  return found.K;
}

export function computeStressAreaMm2(dMm: number, pitchMm: number): number {
  return (Math.PI / 4) * Math.pow(dMm - 0.9382 * pitchMm, 2);
}

export const BOLT_POLICY_REFERENCES = {
  tr: [
    { title: "Shigley's Mechanical Engineering Design (Tork katsayısı K yöntemi)" },
    { title: "Machinery's Handbook (Standart K katsayıları ve ön yük)" },
    { title: "ISO 898-1 (Cıvata gerilme kesit alanı A_s ve proof gerilmesi S_p)" },
    { title: "ISO 68-1 (ISO metrik diş temel profili)" },
  ],
  en: [
    { title: "Shigley's Mechanical Engineering Design (Nut-factor K torque method)" },
    { title: "Machinery's Handbook (Nut factors and clamp preload)" },
    { title: "ISO 898-1 (Tensile stress area A_s and proof strength S_p)" },
    { title: "ISO 68-1 (ISO general purpose metric screw threads)" },
  ],
} as const;

export const BOLT_METHOD_SUMMARY = {
  tr: {
    heading: "Yöntem ve Kaynaklar",
    formulas: [
      "F_p = A_s · S_p   |   F_i = c · A_s · S_p   |   T = K · F_i · d",
    ],
    uncertaintyNote:
      "Tork katsayısı K, aynı yüzey koşulu için bile ±%25 ve üzerinde belirsizlik taşıyabilen ampirik bir çarpandır. VDI 2230 tablolarındaki %90 oranı, akma dayanımının eşdeğer gerilme (çekme + dişteki sürtünmeden doğan burulma) cinsinden kullanım oranıdır ve bu araçtaki ISO 898-1 proof yük oranı (c) ile doğrudan karşılaştırılamaz. Kritik bağlantılarda tam VDI 2230 hesabı veya üretici verisi kullanın.",
    sources: [
      "Shigley's Mechanical Engineering Design — c = 0,75 (sökülüp tekrar takılan) ve c = 0,90 (kalıcı bağlantı), T = K · F_i · d",
      "Machinery's Handbook — Yüzey/kaplama durumuna göre ampirik K faktörü aralıkları",
      "ISO 898-1 — Etkin gerilme kesit alanı A_s ve sınıf bazlı proof gerilmesi S_p değerleri",
    ],
  },
  en: {
    heading: "Method and References",
    formulas: [
      "F_p = A_s · S_p   |   F_i = c · A_s · S_p   |   T = K · F_i · d",
    ],
    uncertaintyNote:
      "The nut factor K is an empirical multiplier that can carry ±25% or greater preload uncertainty even within the same surface category. The 90% utilization ratio in VDI 2230 tables is defined against equivalent von Mises stress (axial tension plus thread torsional shear) and cannot be compared directly to the ISO 898-1 proof-load ratio (c) used here. For critical joints, use a full VDI 2230 calculation or manufacturer test data.",
    sources: [
      "Shigley's Mechanical Engineering Design — c = 0.75 (reusable) and c = 0.90 (permanent), T = K · F_i · d",
      "Machinery's Handbook — Empirical nut factor K presets by surface/lubrication condition",
      "ISO 898-1 — Tensile stress area A_s and property-class proof strength S_p",
    ],
  },
} as const;

export const BOLT_TOOL_SEO_COPY = {
  tr: {
    title: "Cıvata Ön Yük ve Sıkma Torku Hesaplayıcı",
    description:
      "ISO 898-1 değerleriyle gerilme alanı, montaj ön yükü ve T = K·F·d ile sıkma torku. K, yağlama ve kaplamayı kapsayan ampirik tork faktörüdür.",
  },
  en: {
    title: "Bolt Preload and Tightening Torque Calculator",
    description:
      "Tensile stress area from ISO 898-1, assembly preload, and tightening torque via T = K·F·d, where K is an empirical nut factor covering lubrication and coating.",
  },
} as const;

const M10_VALIDATION_AS = computeStressAreaMm2(10, 1.5);
const M10_VALIDATION_SP = getIsoProofStrength("8.8", 10);
const M10_VALIDATION_FI_KN = (DEFAULT_PRELOAD_FACTOR * M10_VALIDATION_AS * M10_VALIDATION_SP) / 1000;
const M10_VALIDATION_TORQUE_NM = DEFAULT_NUT_FACTOR * (M10_VALIDATION_FI_KN * 1000) * 0.01;

export const BOLT_VALIDATION_EXAMPLE = {
  d: 10,
  P: 1.5,
  grade: "8.8" as GradeKey,
  c: DEFAULT_PRELOAD_FACTOR,
  preset: DEFAULT_NUT_FACTOR_PRESET,
  K: DEFAULT_NUT_FACTOR,
  As: M10_VALIDATION_AS,
  Sp: M10_VALIDATION_SP,
  FiKn: M10_VALIDATION_FI_KN,
  torqueNm: M10_VALIDATION_TORQUE_NM,
} as const;
