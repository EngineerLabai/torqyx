import type { Locale } from "@/utils/locale";

const BOLT_CALCULATOR_COPY = {
  tr: {
    visualization: {
      title: "Görselleştirme",
      description:
        "Canlı sigma-proof gerilmesi (S_p) karşılaştırması, ön yük oranı c ve d-P değerlerine bağlı cıvata şeması.",
      chartTitle: "sigma - Proof gerilmesi S_p karşılaştırması",
      chartSeriesLabel: "Gerilme karşılaştırması",
      chartSigmaLabel: "sigma",
      chartYieldLabel: "Proof S_p",
      preloadTitle: "Ön yük seviyesi",
      preloadGaugeUnit: "%S_p",
      sigmaLabel: "sigma",
      yieldLabel: "S_p",
      schematicTitle: "Cıvata şeması",
      schematicAria: "Nominal çap ve diş adımına göre güncellenen cıvata şeması",
    },
  },
  en: {
    visualization: {
      title: "Visualization",
      description:
        "Live sigma-vs-proof-strength comparison, preload ratio c, and a bolt schematic driven by d and pitch.",
      chartTitle: "sigma vs proof strength S_p comparison",
      chartSeriesLabel: "Stress comparison",
      chartSigmaLabel: "sigma",
      chartYieldLabel: "Proof S_p",
      preloadTitle: "Preload level",
      preloadGaugeUnit: "%S_p",
      sigmaLabel: "sigma",
      yieldLabel: "S_p",
      schematicTitle: "Bolt schematic",
      schematicAria: "Bolt schematic that updates by nominal diameter and pitch",
    },
  },
} as const;

export const getBoltCalculatorCopy = (locale: Locale) =>
  BOLT_CALCULATOR_COPY[locale] ?? BOLT_CALCULATOR_COPY.tr;

export type BoltVisualizationCopy = (typeof BOLT_CALCULATOR_COPY)[Locale]["visualization"];
