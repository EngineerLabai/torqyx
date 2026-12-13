import type { Locale } from "@/utils/locale";

const BASIC_ENGINEERING_TR = {
  input: {
    title: "Girdiler",
    description: "Isıl iletkenlik, kesit alanı, sıcaklık farkı ve kalınlık değerlerini girin.",
    conductivityLabel: "Isıl iletkenlik (k)",
    conductivityPlaceholder: "örn. 0.9",
    areaLabel: "Alan (A)",
    areaPlaceholder: "örn. 0.5",
    deltaTLabel: "Sıcaklık farkı (dT)",
    deltaTPlaceholder: "örn. 20",
    thicknessLabel: "Kalınlık (L)",
    thicknessPlaceholder: "örn. 0.05",
  },
  result: {
    title: "Sonuçlar",
    description: "Girdilerinize göre ısı akışı ve ısıl direnç değerleri.",
    step1Title: "Adım 1",
    step1Description: "Girdileri ve birimleri kontrol edin.",
    step2Title: "Adım 2",
    formulaLabel: "Formül",
    step3Title: "Adım 3",
    heatFlowLabel: "Isı akışı Q",
    heatFlowDescription: "Katman üzerinden tahmin edilen ısı akışı.",
    resistanceLabel: "Isıl direnç R",
    resistanceDescription: "Katmanın ısı transferine karşı ısıl direnci.",
    variables: [
      { symbol: "Q", description: "Isı akış debisi (W)." },
      { symbol: "k", description: "Isıl iletkenlik (W/mK)." },
      { symbol: "A", description: "Kesit alanı (m2)." },
      { symbol: "dT", description: "Sıcaklık farkı (K)." },
      { symbol: "L", description: "Kalınlık (m)." },
      { symbol: "R", description: "Isıl direnç (K/W)." },
    ],
    notes: ["Kararlı rejimde tek boyutlu (1B) iletim varsayılır.", "Birimler SI sistemindedir (W, m, K)."],
  },
  visualization: {
    title: "Görselleştirme",
    description: "Sıcaktan soğuğa ısı akışı özeti.",
    exportLabel: "Dışa aktar",
    previewAlt: "Isı akışı önizlemesi",
    helperText: "Paylaşım için PNG, vektör düzenleme için SVG.",
    diagramLabel: "Isı akışı diyagramı",
    hotLabel: "Sıcak",
    coldLabel: "Soğuk",
  },
};

const BASIC_ENGINEERING_EN: typeof BASIC_ENGINEERING_TR = {
  input: {
    title: "Inputs",
    description: "Enter conductivity, area, temperature difference, and thickness.",
    conductivityLabel: "Thermal conductivity (k)",
    conductivityPlaceholder: "e.g. 0.9",
    areaLabel: "Area (A)",
    areaPlaceholder: "e.g. 0.5",
    deltaTLabel: "Temperature difference (dT)",
    deltaTPlaceholder: "e.g. 20",
    thicknessLabel: "Thickness (L)",
    thicknessPlaceholder: "e.g. 0.05",
  },
  result: {
    title: "Results",
    description: "Heat flow and thermal resistance based on your inputs.",
    step1Title: "Step 1",
    step1Description: "Check the inputs and units.",
    step2Title: "Step 2",
    formulaLabel: "Formula",
    step3Title: "Step 3",
    heatFlowLabel: "Heat flow Q",
    heatFlowDescription: "Estimated heat flow through the layer.",
    resistanceLabel: "Thermal resistance R",
    resistanceDescription: "Resistance of the layer to heat transfer.",
    variables: [
      { symbol: "Q", description: "Heat flow rate (W)." },
      { symbol: "k", description: "Thermal conductivity (W/mK)." },
      { symbol: "A", description: "Area (m2)." },
      { symbol: "dT", description: "Temperature difference (K)." },
      { symbol: "L", description: "Thickness (m)." },
      { symbol: "R", description: "Thermal resistance (K/W)." },
    ],
    notes: ["Assumes steady-state, 1D conduction.", "Units are SI (W, m, K)."],
  },
  visualization: {
    title: "Visualization",
    description: "Hot-to-cold heat flow overview.",
    exportLabel: "Export",
    previewAlt: "Heat flow preview",
    helperText: "PNG for sharing, SVG for vector editing.",
    diagramLabel: "Heat flow diagram",
    hotLabel: "Hot",
    coldLabel: "Cold",
  },
};

const BASIC_ENGINEERING_COPY: Record<Locale, typeof BASIC_ENGINEERING_TR> = {
  tr: BASIC_ENGINEERING_TR,
  en: BASIC_ENGINEERING_EN,
};

export const getBasicEngineeringCopy = (locale: Locale) =>
  BASIC_ENGINEERING_COPY[locale] ?? BASIC_ENGINEERING_COPY.tr;
