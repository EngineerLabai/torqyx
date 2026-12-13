import type { ToolCompareMetric, ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { BoltInput, BoltResult } from "./types";
import { BOLT_PRESETS, calculateBolt, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import {
  ALL_BOLT_GRADES,
  BOLT_POLICY_REFERENCES,
  BOLT_TOOL_SEO_COPY,
  NUT_FACTOR_PRESETS,
  PRELOAD_FACTOR_OPTIONS,
} from "@/data/bolt-torque-policy";

const INPUT_META: ToolInputMeta[] = [
  {
    key: "presetId",
    label: "Standart cıvata",
    type: "select",
    options: ["custom", ...BOLT_PRESETS.map((item) => item.id)],
  },
  { key: "d", label: "Nominal çap", unit: "mm", min: 0.1 },
  { key: "P", label: "Diş adımı", unit: "mm", min: 0.01 },
  {
    key: "grade",
    label: "Kalite sınıfı",
    type: "select",
    options: [...ALL_BOLT_GRADES],
  },
  {
    key: "preloadFactor",
    label: "Ön yük kullanım oranı c",
    type: "select",
    options: PRELOAD_FACTOR_OPTIONS.map((item) => item.value),
  },
  {
    key: "nutFactorPreset",
    label: "Yüzey / yağlama durumu (K)",
    type: "select",
    options: [...NUT_FACTOR_PRESETS.map((item) => item.key), "custom"],
  },
  { key: "customK", label: "Özel K katsayısı", min: 0.01, max: 1.5 },
];

export const boltCalculatorTool: ToolDefinition<BoltInput, BoltResult> = {
  id: "bolt-calculator",
  title: BOLT_TOOL_SEO_COPY.tr.title,
  description: BOLT_TOOL_SEO_COPY.tr.description,
  initialInput: DEFAULT_INPUT,
  calculate: calculateBolt,
  InputSection,
  ResultSection,
  VisualizationSection,
  inputMeta: INPUT_META,
  formula: {
    tr: "As = (π/4)·(d - 0.9382·P)^2 | F_i = c·A_s·S_p | T = K·F_i·d",
    en: "As = (π/4)·(d - 0.9382·P)^2 | F_i = c·A_s·S_p | T = K·F_i·d",
  },
  assumptions: {
    tr: [
      "ISO 898-1 gerilme kesit alanı A_s ve sınıf bazlı proof gerilmesi S_p kullanılır.",
      "c = 0,75 sökülüp tekrar takılan bağlantılar (varsayılan), c = 0,90 kalıcı bağlantılar içindir.",
      "K ampirik tork katsayısıdır (±%25+ belirsizlik); kritik bağlantılarda tam VDI 2230 veya üretici verisi önerilir.",
    ],
    en: [
      "Uses ISO 898-1 tensile stress area A_s and property-class proof strength S_p.",
      "c = 0.75 for reusable connections (default) and c = 0.90 for permanent connections.",
      "K is an empirical nut factor (±25%+ scatter); use full VDI 2230 or test data for critical joints.",
    ],
  },
  references: {
    tr: [...BOLT_POLICY_REFERENCES.tr],
    en: [...BOLT_POLICY_REFERENCES.en],
  },
  compareMetrics: [
    {
      key: "error",
      label: "Hata",
      getValue: (result) => result.error,
    },
    {
      key: "As",
      label: "Gerilme alanı As (mm^2)",
      getValue: (result) => (result.As === null ? null : Number(result.As.toFixed(1))),
    },
    {
      key: "Fv",
      label: "Ön yük Fv (kN)",
      getValue: (result) => (result.Fv === null ? null : Number(result.Fv.toFixed(2))),
    },
    {
      key: "torque",
      label: "Önerilen tork T (Nm)",
      getValue: (result) => (result.torque === null ? null : Number(result.torque.toFixed(1))),
    },
    {
      key: "sigma",
      label: "Çekme gerilmesi sigma (MPa)",
      getValue: (result) => (result.sigma === null ? null : Number(result.sigma.toFixed(0))),
    },
    {
      key: "safety",
      label: "Güvenlik katsayısı S",
      getValue: (result) => (result.safety === null ? null : Number(result.safety.toFixed(2))),
    },
  ] satisfies ToolCompareMetric<BoltInput, BoltResult>[],
};
