import type { ToolDefinition } from "@/tools/_shared/types";
import InputSection from "./InputSection";
import ResultSection from "./ResultSection";
import VisualizationSection from "./VisualizationSection";
import { parallelKeyReport } from "./report";
import { DEFAULT_INPUT, calculateParallelKey } from "./logic";
import type { ParallelKeyInput, ParallelKeyResult } from "./types";

export const parallelKeyTool: ToolDefinition<ParallelKeyInput, ParallelKeyResult> = {
  id: "parallel-key",
  title: "Kama Hesabı",
  description: "Paralel kamada ezilme, kesme ve gerekli boy.",
  initialInput: DEFAULT_INPUT,
  calculate: calculateParallelKey,
  InputSection,
  ResultSection,
  VisualizationSection,
  formula: {
    tr: "p = 2000 · K_A · T / (d · (h − t_1) · l_tr) | τ = 2000 · K_A · T / (d · b · l_tr)",
    en: "p = 2000 · K_A · T / (d · (h − t_1) · l_tr) | τ = 2000 · K_A · T / (d · b · l_tr)",
  },
  assumptions: {
    tr: [
      "Basınç kamanın taşıyan boyu üzerinde eşit dağılır.",
      "Taşıyan boy en çok 1,3 · d alınır.",
      "İki kama, tek kamanın 1,5 katını taşır.",
    ],
    en: [
      "The pressure is even over the loaded length of the key.",
      "At most 1.3 · d counts as loaded length.",
      "Two keys carry 1.5 times as much as one.",
    ],
  },
  references: {
    tr: [
      { title: "DIN 6892:2025-10", note: "Paralel kamalar, hesap ve tasarım, C yöntemi" },
      { title: "DIN 6885-1:2021-11", note: "Paralel kama ölçüleri" },
    ],
    en: [
      { title: "DIN 6892:2025-10", note: "Parallel keys, calculation and design, method C" },
      { title: "DIN 6885-1:2021-11", note: "Dimensions of parallel keys" },
    ],
  },
  report: parallelKeyReport,
};
