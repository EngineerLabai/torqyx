import type { ToolDefinition, ToolInputMeta } from "@/tools/_shared/types";
import type { BoltInput, BoltResult } from "./types";
import { BOLT_PRESETS, calculateBolt, DEFAULT_INPUT } from "./logic";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { boltReport } from "./report";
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
    type: "select",
    options: ["custom", ...BOLT_PRESETS.map((item) => item.id)],
  },
  { key: "d", min: 0.1 },
  { key: "P", min: 0.01 },
  {
    key: "grade",
    type: "select",
    options: [...ALL_BOLT_GRADES],
  },
  {
    key: "preloadFactor",
    type: "select",
    options: PRELOAD_FACTOR_OPTIONS.map((item) => item.value),
  },
  {
    key: "nutFactorPreset",
    type: "select",
    options: [...NUT_FACTOR_PRESETS.map((item) => item.key), "custom"],
  },
  { key: "customK", min: 0.01, max: 1.5 },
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
  report: boltReport,
};
