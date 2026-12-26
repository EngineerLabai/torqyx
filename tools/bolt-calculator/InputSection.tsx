"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import FormulaText from "@/components/tools/FormulaText";
import type { ToolInputProps } from "@/tools/_shared/types";
import type { BoltInput, BoltPresetId, GradeKey, NutFactorPresetKey } from "./types";
import { BOLT_PRESETS, getTorqueFactor } from "./logic";
import {
  ALL_BOLT_GRADES,
  NUT_FACTOR_PRESETS,
  PRELOAD_FACTOR_OPTIONS,
} from "@/data/bolt-torque-policy";

const COPY = {
  tr: {
    title: "Giriş Parametreleri",
    description:
      "ISO 898-1 proof gerilmesi S_p, bağlantı kullanım oranı c ve ampirik tork katsayısı K ile montaj ön yükü ve sıkma torku hesaplayın.",
    presetLabel: "Standart cıvata seç (opsiyonel)",
    customPreset: "Manuel giriş",
    presetHelper: "Preset seçerseniz d ve P alanları otomatik dolar; isterseniz elle güncelleyebilirsiniz.",
    nominalDiameter: "Nominal çap d [mm]",
    pitch: "Diş adımı P [mm]",
    grade: "ISO 898-1 kalite sınıfı",
    preloadFactor: "Bağlantı tipi / ön yük oranı (c)",
    nutFactorPreset: "Yüzey durumu / tork katsayısı (K)",
    customNutFactor: "Özel K değeri (elle giriş)",
    customNutFactorLabel: "Özel K girin...",
    exampleDiameter: "Örn. 12",
    examplePitch: "Örn. 1.75",
    exampleCustomK: "Örn. 0.20",
  },
  en: {
    title: "Input Parameters",
    description:
      "Calculate assembly preload and tightening torque from ISO 898-1 proof strength S_p, preload ratio c, and empirical nut factor K.",
    presetLabel: "Select standard bolt (optional)",
    customPreset: "Manual input",
    presetHelper: "Choosing a preset fills d and P automatically; you can edit both fields manually.",
    nominalDiameter: "Nominal diameter d [mm]",
    pitch: "Thread pitch P [mm]",
    grade: "ISO 898-1 property class",
    preloadFactor: "Joint type / preload factor (c)",
    nutFactorPreset: "Surface condition / nut factor (K)",
    customNutFactor: "Custom K value (manual entry)",
    customNutFactorLabel: "Enter custom K...",
    exampleDiameter: "e.g. 12",
    examplePitch: "e.g. 1.75",
    exampleCustomK: "e.g. 0.20",
  },
} as const;

export default function InputSection({ input, onChange, errors }: ToolInputProps<BoltInput>) {
  const { locale } = useLocale();
  const copy = COPY[locale];

  const handleFieldChange = <K extends keyof BoltInput>(key: K, value: BoltInput[K]) => {
    const next: BoltInput = { ...input, [key]: value };

    if (key === "d" || key === "P") {
      next.presetId = "custom";
    }

    onChange(next);
  };

  const handlePresetChange = (value: BoltPresetId) => {
    if (value === "custom") {
      onChange({ ...input, presetId: "custom" });
      return;
    }

    const preset = BOLT_PRESETS.find((item) => item.id === value);
    if (!preset) return;

    onChange({
      ...input,
      presetId: preset.id,
      d: preset.d.toString(),
      P: preset.P.toString(),
    });
  };

  const handleNutFactorPresetChange = (value: NutFactorPresetKey) => {
    if (value === "custom") {
      const fallbackK = input.customK && input.customK.trim() !== ""
        ? input.customK
        : String(getTorqueFactor(input.nutFactorPreset));
      onChange({
        ...input,
        nutFactorPreset: "custom",
        customK: fallbackK,
      });
      return;
    }

    onChange({
      ...input,
      nutFactorPreset: value,
      customK: String(getTorqueFactor(value)),
    });
  };

  return (
    <div className="space-y-4 text-sm">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-slate-900">{copy.title}</h2>
        <p className="text-xs text-slate-500">
          <FormulaText text={copy.description} prose />
        </p>
      </div>

      <div className="space-y-3 text-xs">
        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-slate-700">
            {copy.presetLabel}
          </label>
          <select
            value={input.presetId}
            onChange={(event) => handlePresetChange(event.target.value as BoltPresetId)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
          >
            <option value="custom">{copy.customPreset}</option>
            <optgroup label="Metrik (ISO)">
              {BOLT_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  {preset.label}
                </option>
              ))}
            </optgroup>
          </select>
          <p className="text-[11px] text-slate-500">{copy.presetHelper}</p>
          {errors?.presetId ? <p className="text-[10px] text-red-600">{errors.presetId}</p> : null}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-700">{copy.nominalDiameter}</label>
            <input
              type="number"
              inputMode="decimal"
              value={input.d}
              onChange={(event) => handleFieldChange("d", event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
              placeholder={copy.exampleDiameter}
              step="0.1"
              min="0"
            />
            {errors?.d ? <p className="text-[10px] text-red-600">{errors.d}</p> : null}
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-700">{copy.pitch}</label>
            <input
              type="number"
              inputMode="decimal"
              value={input.P}
              onChange={(event) => handleFieldChange("P", event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
              placeholder={copy.examplePitch}
              step="0.01"
              min="0"
            />
            {errors?.P ? <p className="text-[10px] text-red-600">{errors.P}</p> : null}
          </div>
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-700">{copy.grade}</label>
            <select
              value={input.grade}
              onChange={(event) => handleFieldChange("grade", event.target.value as GradeKey)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
            >
              {ALL_BOLT_GRADES.map((grade) => (
                <option key={grade} value={grade}>
                  {grade}
                </option>
              ))}
            </select>
            {errors?.grade ? <p className="text-[10px] text-red-600">{errors.grade}</p> : null}
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-700">{copy.nutFactorPreset}</label>
            <select
              value={input.nutFactorPreset}
              onChange={(event) => handleNutFactorPresetChange(event.target.value as NutFactorPresetKey)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
            >
              {NUT_FACTOR_PRESETS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label[locale]}
                </option>
              ))}
              <option value="custom">{copy.customNutFactorLabel}</option>
            </select>
            {errors?.nutFactorPreset ? (
              <p className="text-[10px] text-red-600">{errors.nutFactorPreset}</p>
            ) : null}
          </div>
        </div>

        {input.nutFactorPreset === "custom" ? (
          <div className="space-y-1">
            <label className="block text-[11px] font-medium text-slate-700">{copy.customNutFactor}</label>
            <input
              type="number"
              inputMode="decimal"
              value={input.customK ?? ""}
              onChange={(event) => handleFieldChange("customK", event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
              placeholder={copy.exampleCustomK}
              step="0.01"
              min="0.05"
              max="1.5"
            />
            {errors?.customK ? <p className="text-[10px] text-red-600">{errors.customK}</p> : null}
          </div>
        ) : null}

        <div className="space-y-1">
          <label className="block text-[11px] font-medium text-slate-700">{copy.preloadFactor}</label>
          <select
            value={input.preloadFactor}
            onChange={(event) => handleFieldChange("preloadFactor", event.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
          >
            {PRELOAD_FACTOR_OPTIONS.map((option) => (
              <option key={option.key} value={option.value}>
                {option.label[locale]}
              </option>
            ))}
          </select>
          {errors?.preloadFactor ? (
            <p className="text-[10px] text-red-600">{errors.preloadFactor}</p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
