/** Minimum yield and tensile strength by section size, MPa. Ruling section or thickness in mm. */
export type SectionStrengthRow = {
  grade: string;
  condition: { tr: string; en: string };
  section: string;
  yieldStrength: number;
  tensileStrength: string;
};

const structural = { tr: "Sıcak haddelenmiş (EN 10025-2)", en: "Hot rolled (EN 10025-2)" };
const quenched = { tr: "Islah edilmiş (EN 10083)", en: "Quenched and tempered (EN 10083)" };
const normalized = { tr: "Normalize (EN 10083-2)", en: "Normalized (EN 10083-2)" };

export const STEEL_SECTION_STRENGTH: readonly SectionStrengthRow[] = [
  { grade: "S235", condition: structural, section: "≤ 16", yieldStrength: 235, tensileStrength: "360 – 510" },
  { grade: "S235", condition: structural, section: "16 – 40", yieldStrength: 225, tensileStrength: "360 – 510" },
  { grade: "S235", condition: structural, section: "40 – 100", yieldStrength: 215, tensileStrength: "360 – 510" },
  { grade: "S355", condition: structural, section: "≤ 16", yieldStrength: 355, tensileStrength: "470 – 630" },
  { grade: "S355", condition: structural, section: "16 – 40", yieldStrength: 345, tensileStrength: "470 – 630" },
  { grade: "S355", condition: structural, section: "40 – 63", yieldStrength: 335, tensileStrength: "470 – 630" },
  { grade: "C45", condition: normalized, section: "16 – 100", yieldStrength: 305, tensileStrength: "≥ 580" },
  { grade: "C45", condition: quenched, section: "≤ 16", yieldStrength: 490, tensileStrength: "700 – 850" },
  { grade: "C45", condition: quenched, section: "16 – 40", yieldStrength: 430, tensileStrength: "650 – 800" },
  { grade: "C45", condition: quenched, section: "40 – 100", yieldStrength: 370, tensileStrength: "630 – 780" },
  { grade: "42CrMo4", condition: quenched, section: "≤ 16", yieldStrength: 900, tensileStrength: "1100 – 1300" },
  { grade: "42CrMo4", condition: quenched, section: "16 – 40", yieldStrength: 750, tensileStrength: "1000 – 1200" },
  { grade: "42CrMo4", condition: quenched, section: "40 – 100", yieldStrength: 650, tensileStrength: "900 – 1100" },
  { grade: "42CrMo4", condition: quenched, section: "100 – 160", yieldStrength: 550, tensileStrength: "800 – 950" },
];
