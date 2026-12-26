export type AxialMaterial = {
  key: string;
  label: { tr: string; en: string };
  /** Minimum yield strength, MPa. */
  yieldStrength: number;
  /** Young's modulus, GPa. */
  modulus: number;
};

/** Minimum values from EN 10025-2, EN 10083-2/-3, EN 10088-3 and EN 755-2 for the thickness in the label. */
export const AXIAL_MATERIALS: AxialMaterial[] = [
  { key: "S235", label: { tr: "S235 (16 mm'ye kadar)", en: "S235 (up to 16 mm)" }, yieldStrength: 235, modulus: 210 },
  { key: "S355", label: { tr: "S355 (16 mm'ye kadar)", en: "S355 (up to 16 mm)" }, yieldStrength: 355, modulus: 210 },
  { key: "C45", label: { tr: "C45 ıslah edilmiş (16–40 mm)", en: "C45 +QT (16–40 mm)" }, yieldStrength: 430, modulus: 210 },
  { key: "42CrMo4", label: { tr: "42CrMo4 ıslah edilmiş (16–40 mm)", en: "42CrMo4 +QT (16–40 mm)" }, yieldStrength: 750, modulus: 210 },
  { key: "304", label: { tr: "Paslanmaz 1.4301 / 304", en: "Stainless 1.4301 / 304" }, yieldStrength: 190, modulus: 200 },
  { key: "6082", label: { tr: "Alüminyum 6082-T6 (5–25 mm)", en: "Aluminium 6082-T6 (5–25 mm)" }, yieldStrength: 260, modulus: 70 },
];

export type AxialStressInput = {
  /** Axial force, N. */
  force: number;
  /** Net cross-section, mm². */
  area: number;
  /** Loaded length, mm. */
  length: number;
  /** Yield strength, MPa. */
  yieldStrength: number;
  /** Young's modulus, GPa. */
  modulus: number;
};

export type AxialStressResult = {
  /** Normal stress, MPa. */
  stress: number;
  /** Elastic length change, mm. */
  elongation: number;
  /** Yield strength divided by stress. */
  safetyFactor: number;
  /** Smallest area for a safety factor of 2, mm². */
  areaForSafetyTwo: number;
};

/** Uniform axial stress: σ = F/A, ΔL = F·L/(E·A), n = Re/σ. */
export function calculateAxialStress(input: AxialStressInput): AxialStressResult | null {
  const { force, area, length, yieldStrength, modulus } = input;
  if (![force, area, length, yieldStrength, modulus].every((value) => Number.isFinite(value) && value > 0)) return null;
  const stress = force / area;
  return {
    stress,
    elongation: (stress * length) / (modulus * 1000),
    safetyFactor: yieldStrength / stress,
    areaForSafetyTwo: (2 * force) / yieldStrength,
  };
}
