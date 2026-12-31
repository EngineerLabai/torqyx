import { buildReportRows, stepTools, type ReportStep, type ToolReport } from "@/tools/_shared/report";
import type { Locale } from "@/utils/locale";
import type { LocalizedValue } from "@/utils/locale-values";
import { getToolLastUpdated } from "@/data/tool-documentation";

export type ToolInputType = "number" | "select" | "slider";

export type ToolInputOption = {
  label: string;
  value: string | number;
};

export type ToolInputDefinition = {
  key: string;
  label: string;
  labelEn?: string;
  unit?: string;
  type: ToolInputType;
  min?: number;
  max?: number;
  step?: number;
  default: string | number;
  help?: string;
  helpEn?: string;
  options?: ToolInputOption[];
};

export type ToolChartDataset = {
  label: string;
  data: Array<number | null>;
  borderColor?: string;
  backgroundColor?: string;
  fill?: boolean;
};

export type ToolChartConfig = {
  type?: "line" | "bar";
  labels: string[];
  datasets: ToolChartDataset[];
  xLabel?: string;
  yLabel?: string;
};

export type ToolReference = {
  title: string;
  url?: string;
  note?: string;
};

export type ToolDefinition<TInputs extends Record<string, unknown>, TResult> = {
  id: string;
  title: string;
  description: string;
  categories: string[];
  tags: string[];
  lastUpdated: string;
  inputs: ToolInputDefinition[];
  calculate: (inputs: TInputs, locale?: "tr" | "en") => TResult;
  /** Only results listed here are shown; without a label a raw key such as `torqueNmEff` would reach the page. */
  resultLabels: Record<string, { tr: string; en: string; unit?: string; digits?: number }>;
  steps?: (inputs: TInputs, results: TResult, locale: Locale) => ReportStep[];
  chartConfig?: (results: TResult, inputs: TInputs, locale?: "tr" | "en") => ToolChartConfig | null;
  formulaDisplay?: string;
  formula?: LocalizedValue<string>;
  assumptions?: LocalizedValue<string[]>;
  references?: LocalizedValue<ToolReference[]>;
};

type TorquePowerInputs = {
  powerKw: number;
  rpm: number;
  mechEff: number;
};

type TorquePowerResults = {
  torqueNm: number | null;
  torqueNmEff: number | null;
  powerHp: number | null;
  inputPowerKw: number | null;
  outputPowerKw: number | null;
  efficiency: number | null;
  error?: string;
};

export const torqueFromPowerAndSpeed = (powerKw: number, rpm: number): number | null =>
  Number.isFinite(powerKw) && Number.isFinite(rpm) && powerKw > 0 && rpm > 0
    ? (9550 * powerKw) / rpm
    : null;

export const powerFromTorqueAndSpeed = (torqueNm: number, rpm: number): number | null =>
  Number.isFinite(torqueNm) && Number.isFinite(rpm) && torqueNm > 0 && rpm > 0
    ? (torqueNm * rpm) / 9550
    : null;

export const speedFromPowerAndTorque = (powerKw: number, torqueNm: number): number | null =>
  Number.isFinite(powerKw) && Number.isFinite(torqueNm) && powerKw > 0 && torqueNm > 0
    ? (9550 * powerKw) / torqueNm
    : null;

export const torquePowerTool: ToolDefinition<TorquePowerInputs, TorquePowerResults> = {
  id: "torque-power",
  title: "Güç - Tork - Devir",
  description: "kW, hp ve rpm ilişkisine göre tork veya güç hesabını yapın.",
  categories: ["Mechanical"],
  tags: ["torque"],
  lastUpdated: getToolLastUpdated("torque-power"),
  inputs: [
    {
      key: "powerKw",
      label: "Güç",
      labelEn: "Power",
      unit: "kW",
      type: "number",
      min: 0.1,
      step: 0.1,
      default: 5.5,
      help: "Kayıplardan önceki mekanik giriş gücü (kW).",
      helpEn: "Mechanical input power before losses (kW).",
    },
    {
      key: "rpm",
      label: "Devir",
      labelEn: "Speed",
      unit: "rpm",
      type: "number",
      min: 1,
      step: 1,
      default: 1500,
      help: "Mil devri.",
      helpEn: "Shaft rotational speed.",
    },
    {
      key: "mechEff",
      label: "Mekanik verim",
      labelEn: "Mechanical efficiency",
      unit: "%",
      type: "slider",
      min: 0,
      max: 100,
      step: 1,
      default: 95,
      help: "Giriş gücünden çıkış gücüne mekanik verim. Tipik %90–98.",
      helpEn: "Mechanical efficiency from input to output power. Typical 90–98%.",
    },
  ],
  calculate: (inputs, locale = "tr") => {
    const efficiency = inputs.mechEff / 100;
    const torqueNm = torqueFromPowerAndSpeed(inputs.powerKw, inputs.rpm);
    if (torqueNm === null || !Number.isFinite(efficiency) || efficiency < 0 || efficiency > 1) {
      return {
        torqueNm: null,
        torqueNmEff: null,
        powerHp: null,
        inputPowerKw: null,
        outputPowerKw: null,
        efficiency: null,
        error:
          locale === "en"
            ? "Power and speed must be positive; efficiency must be between 0% and 100%."
            : "Güç ve devir pozitif; verim %0-%100 aralığında olmalıdır.",
      };
    }
    const outputPowerKw = inputs.powerKw * efficiency;
    const torqueNmEff = torqueNm * efficiency;
    const powerHp = inputs.powerKw * 1.34102;
    return {
      torqueNm,
      torqueNmEff,
      powerHp,
      inputPowerKw: inputs.powerKw,
      outputPowerKw,
      efficiency,
    };
  },
  resultLabels: {
    torqueNm: { tr: "Giriş torku", en: "Input torque", unit: "N·m", digits: 2 },
    torqueNmEff: { tr: "Çıkış torku (verim dahil)", en: "Output torque (with efficiency)", unit: "N·m", digits: 2 },
    inputPowerKw: { tr: "Giriş gücü", en: "Input power", unit: "kW" },
    outputPowerKw: { tr: "Çıkış gücü", en: "Output power", unit: "kW", digits: 2 },
    powerHp: { tr: "Giriş gücü", en: "Input power", unit: "hp", digits: 2 },
    efficiency: { tr: "Verim (η)", en: "Efficiency (η)" },
  },
  steps: (inputs, results, locale) => {
    if (results.torqueNm === null || results.efficiency === null) return [];
    const { show } = stepTools(locale);
    const tr = locale === "tr";
    const [torque, power, eta] = [show(results.torqueNm), show(inputs.powerKw), show(results.efficiency)];
    return [
      {
        label: tr ? "Giriş torku" : "Input torque",
        text: `T = 9550 · P / n = 9550 · ${power} / ${show(inputs.rpm)} = ${torque} N·m`,
      },
      {
        label: tr ? "Çıkış torku" : "Output torque",
        text: `T_${tr ? "çıkış" : "out"} = η · T = ${eta} · ${torque} = ${show(results.torqueNmEff)} N·m`,
      },
      {
        label: tr ? "Çıkış gücü" : "Output power",
        text: `P_${tr ? "çıkış" : "out"} = η · P = ${eta} · ${power} = ${show(results.outputPowerKw)} kW`,
      },
    ];
  },
  chartConfig: (results, _inputs, locale = "tr") => ({
    type: "bar",
    labels: locale === "en" ? ["Input torque", "Output torque"] : ["Giriş torku", "Çıkış torku"],
    datasets: [
      {
        label: locale === "en" ? "Torque (N·m)" : "Tork (N·m)",
        data: [results.torqueNm, results.torqueNmEff],
        backgroundColor: "rgba(16, 185, 129, 0.25)",
        borderColor: "#10b981",
      },
    ],
    yLabel: "N·m",
  }),
  formulaDisplay:
    "T_in = 9550 * P_in / n | P_out = η * P_in | T_out = η * T_in | P = T * n / 9550 | n = 9550 * P / T",
  formula: {
    tr: "T_giriş = 9550 * P_giriş / n | P_çıkış = η * P_giriş | T_çıkış = η * T_giriş | P = T * n / 9550 | n = 9550 * P / T",
    en: "T_input = 9550 * P_input / n | P_output = η * P_input | T_output = η * T_input | P = T * n / 9550 | n = 9550 * P / T",
  },
  assumptions: {
    tr: ["Sürekli rejim, kayıplar mekanik verim ile temsil edilir.", "RPM sabit ve moment dalgalanması ihmal edilir."],
    en: ["Steady-state operation; losses are represented by mechanical efficiency.", "RPM is constant and torque ripple is ignored."],
  },
  references: {
    tr: [
      { title: "DIN 70020 (Motor gücü tanımları)", note: "kW-hp dönüşümü için temel referans." },
      { title: "ISO 3046 (İçten yanmalı motor performansı)" },
    ],
    en: [
      { title: "DIN 70020 (Engine power definitions)", note: "Reference for kW-hp conversion." },
      { title: "ISO 3046 (Reciprocating engine performance)" },
    ],
  },
};

export const toolRegistry = [torquePowerTool] as const;

export const getToolById = (id: string) => toolRegistry.find((tool) => tool.id === id) ?? null;

type AnyRecord = Record<string, unknown>;

export const buildGenericReport = (
  tool: ToolDefinition<AnyRecord, AnyRecord>,
  inputs: AnyRecord,
  results: AnyRecord,
  locale: Locale,
): ToolReport => ({
  inputs: buildReportRows(
    tool.inputs.map(({ key, label, labelEn, unit }) => ({ key, label: { tr: label, en: labelEn ?? label }, unit })),
    inputs,
    locale,
  ),
  results: buildReportRows(
    Object.entries(tool.resultLabels).map(([key, { unit, digits, ...label }]) => ({ key, label, unit, digits })),
    results,
    locale,
  ),
  steps: tool.steps?.(inputs, results, locale) ?? [],
});
