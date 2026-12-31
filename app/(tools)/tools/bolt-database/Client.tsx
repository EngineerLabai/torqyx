"use client";

import { useState } from "react";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import ToolDocTabs from "@/components/tools/ToolDocTabs";
import type { ToolDocsResponse } from "@/lib/toolDocs/types";
import { useLocale } from "@/components/i18n/LocaleProvider";
import {
  ALL_BOLT_GRADES,
  DEFAULT_NUT_FACTOR_PRESET,
  DEFAULT_PRELOAD_FACTOR_VALUE,
  getIsoGradeSpec,
  getIsoNominalYieldStrength,
  getIsoProofStrength,
  getIsoTensileStrength,
  getIsoYieldStrength,
  NUT_FACTOR_PRESETS,
  PRELOAD_FACTOR_OPTIONS,
  STAINLESS_BOLT_GRADES,
  type GradeKey,
  type NutFactorPresetKey,
  type StainlessBoltGradeKey,
} from "@/data/bolt-torque-policy";
import { calculateBolt } from "@/tools/bolt-calculator/logic";
import { formatNumberFixed } from "@/utils/number-format";
import { withLocalePrefix } from "@/utils/locale-path";
import { useNumberFormat } from "@/hooks/useNumberFormat";

type ThreadInfo = {
  name: string;
  majorDia: number;
  pitch: string;
  drill: string;
  category: "metric" | "unc" | "unf";
};

const THREADS: ThreadInfo[] = [
  // METRIC (coarse)
  { name: "M3", majorDia: 3, pitch: "0.50", drill: "2.5 mm", category: "metric" },
  { name: "M4", majorDia: 4, pitch: "0.70", drill: "3.3 mm", category: "metric" },
  { name: "M5", majorDia: 5, pitch: "0.80", drill: "4.2 mm", category: "metric" },
  { name: "M6", majorDia: 6, pitch: "1.00", drill: "5.0 mm", category: "metric" },
  { name: "M8", majorDia: 8, pitch: "1.25", drill: "6.8 mm", category: "metric" },
  { name: "M10", majorDia: 10, pitch: "1.50", drill: "8.5 mm", category: "metric" },
  { name: "M12", majorDia: 12, pitch: "1.75", drill: "10.2 mm", category: "metric" },
  { name: "M14", majorDia: 14, pitch: "2.00", drill: "12.0 mm", category: "metric" },
  { name: "M16", majorDia: 16, pitch: "2.00", drill: "14.0 mm", category: "metric" },
  { name: "M18", majorDia: 18, pitch: "2.50", drill: "15.5 mm", category: "metric" },
  { name: "M20", majorDia: 20, pitch: "2.50", drill: "17.5 mm", category: "metric" },
  { name: "M22", majorDia: 22, pitch: "2.50", drill: "19.5 mm", category: "metric" },
  { name: "M24", majorDia: 24, pitch: "3.00", drill: "21.0 mm", category: "metric" },
  { name: "M27", majorDia: 27, pitch: "3.00", drill: "24.0 mm", category: "metric" },
  { name: "M30", majorDia: 30, pitch: "3.50", drill: "26.5 mm", category: "metric" },
  { name: "M33", majorDia: 33, pitch: "3.50", drill: "29.5 mm", category: "metric" },
  { name: "M36", majorDia: 36, pitch: "4.00", drill: "32.0 mm", category: "metric" },
  { name: "M39", majorDia: 39, pitch: "4.00", drill: "35.0 mm", category: "metric" },
  { name: "M42", majorDia: 42, pitch: "4.50", drill: "37.5 mm", category: "metric" },
  { name: "M45", majorDia: 45, pitch: "4.50", drill: "40.5 mm", category: "metric" },
  { name: "M48", majorDia: 48, pitch: "5.00", drill: "43.0 mm", category: "metric" },
  { name: "M52", majorDia: 52, pitch: "5.00", drill: "47.0 mm", category: "metric" },
  { name: "M56", majorDia: 56, pitch: "5.50", drill: "50.5 mm", category: "metric" },
  { name: "M60", majorDia: 60, pitch: "5.50", drill: "54.5 mm", category: "metric" },

  // UNC
  {
    name: '5/16"-18 UNC',
    majorDia: 7.94,
    pitch: "18 TPI",
    drill: "6.7 mm",
    category: "unc",
  },
  {
    name: '3/8"-16 UNC',
    majorDia: 9.53,
    pitch: "16 TPI",
    drill: "7.9 mm",
    category: "unc",
  },

  // UNF
  {
    name: '1/4"-28 UNF',
    majorDia: 6.35,
    pitch: "28 TPI",
    drill: "5.3 mm",
    category: "unf",
  },
  {
    name: '3/8"-24 UNF',
    majorDia: 9.53,
    pitch: "24 TPI",
    drill: "8.6 mm",
    category: "unf",
  },
];

type SelectedBoltGradeKey = GradeKey | StainlessBoltGradeKey;

function isIsoGrade(grade: string): grade is GradeKey {
  return (ALL_BOLT_GRADES as readonly string[]).includes(grade);
}

const COPY = {
  tr: {
    title: "Standart Cıvata Veri Merkezi",
    threadLabel: "Cıvata Ölçüsü",
    metricGroup: "Metrik",
    majorDia: "Dış çap:",
    pitch: "Adım / TPI:",
    drill: "Matkap çapı:",
    gradeLabel: "Cıvata Kalitesi",
    isoGroup: "ISO 898-1 Karbon / Alaşımlı Çelik",
    stainlessGroup: "ISO 3506 Paslanmaz Çelik",
    minTensile: "min. R_m (Çekme Dayanımı):",
    minYield: "min. R_p0.2 (Minimum Akma — Tasarım):",
    nominalYield: "nominal R_p0.2 (Nominal Kod Akma):",
    proofStress: "S_p (proof gerilmesi):",
    minTensileIso3506: "min. R_m (ISO 3506 Çekme):",
    minYieldIso3506: "min. R_p0.2 (ISO 3506 Akma):",
    hardness: "Sertlik:",
    toughness: "Tokluk / Uygulama:",
    torqueTitle: "Ön Yük ve Sıkma Torku (Nut-Factor Politikası)",
    torqueSubtitle:
      "bolt-calculator ile aynı tek kaynaktan hesaplanır: F_i = c · A_s · S_p ve T = K · F_i · d.",
    preloadRatioLabel: "Ön Yük Oranı (c):",
    nutFactorLabel: "Yüzey / Yağlama (K):",
    stressAreaLabel: "Gerilme Alanı (A_s):",
    proofLoadLabel: "Proof Yükü (F_p = A_s · S_p):",
    preloadForceLabel: "Montaj Ön Yükü (F_i):",
    torqueOutputLabel: "Sıkma Torku (T):",
    openInCalculator: "Cıvata Hesaplayıcıda Aç",
    stainlessTorqueNote:
      "ISO 898-1 S_p bazlı ön yük ve K ön ayarları karbon/alaşımlı çelik sınıfları (4.8–12.9) içindir. Paslanmaz cıvatalarda anti-seize yağlayıcı ve üretici verisi kullanın.",
    imperialTorqueNote:
      "İnç (UNC/UNF) serilerde metrik S_p / T = K·F_i·d otomatik tablosu yerine ilgili ASME/SAE standardını esas alın.",
    evalTitle: "Uygunluk Değerlendirmesi",
    evalIntro: "cıvatası tipik olarak şu sınıflarda bulunabilir:",
    tenNineMost: "10.9 (çoğu uygulamada)",
    eightEightCommon: "8.8 (yaygın)",
    tenNineSpecial: "10.9 (özel tedarik)",
    stainlessNote: "A2 / A4 paslanmaz (korozyon ortamında)",
    disclaimer:
      "Not: Tasarım hesaplarında nominal R_p0.2 yerine ISO 898-1 min. R_p0.2 ve S_p (proof) değerleri esas alınır. Kritik uygulamalarda tam VDI 2230 hesabı veya üretici kataloğu kullanın.",
  },
  en: {
    title: "Standard Bolt Database",
    threadLabel: "Bolt Thread Size",
    metricGroup: "Metric",
    majorDia: "Major Diameter:",
    pitch: "Pitch / TPI:",
    drill: "Tapping Drill Size:",
    gradeLabel: "Bolt Strength Grade",
    isoGroup: "ISO 898-1 Carbon / Alloy Steel",
    stainlessGroup: "ISO 3506 Stainless Steel",
    minTensile: "min. R_m (Tensile Strength):",
    minYield: "min. R_p0.2 (Minimum Yield — Design):",
    nominalYield: "nominal R_p0.2 (Nominal Code Yield):",
    proofStress: "S_p (proof stress):",
    minTensileIso3506: "min. R_m (ISO 3506 Tensile):",
    minYieldIso3506: "min. R_p0.2 (ISO 3506 Yield):",
    hardness: "Hardness:",
    toughness: "Toughness & Application:",
    torqueTitle: "Preload & Tightening Torque (Nut-Factor Policy)",
    torqueSubtitle:
      "Computed from the exact same policy as bolt-calculator: F_i = c · A_s · S_p and T = K · F_i · d.",
    preloadRatioLabel: "Preload Ratio (c):",
    nutFactorLabel: "Surface / Lubrication (K):",
    stressAreaLabel: "Tensile Stress Area (A_s):",
    proofLoadLabel: "Proof Load (F_p = A_s · S_p):",
    preloadForceLabel: "Assembly Preload (F_i):",
    torqueOutputLabel: "Tightening Torque (T):",
    openInCalculator: "Open in Bolt Calculator",
    stainlessTorqueNote:
      "ISO 898-1 proof-preload and nut-factor presets apply to property classes 4.8–12.9. Use anti-seize paste and manufacturer data for stainless hardware.",
    imperialTorqueNote:
      "Metric ISO 898-1 proof-torque sizing applies to metric threads; verify ASME/SAE specifications for UNC/UNF fasteners.",
    evalTitle: "Application & Grade Suitability",
    evalIntro: "bolts are typically sourced in these property classes:",
    tenNineMost: "10.9 (most applications)",
    eightEightCommon: "8.8 (common)",
    tenNineSpecial: "10.9 (special procurement)",
    stainlessNote: "A2 / A4 Stainless (marine & corrosive environments)",
    disclaimer:
      "Note: Design calculations rely on ISO 898-1 min. R_p0.2 and S_p (proof) rather than nominal R_p0.2. For critical joints, use a full VDI 2230 calculation or manufacturer catalogs.",
  },
} as const;

type BoltDatabaseClientProps = {
  initialDocs?: ToolDocsResponse | null;
};

export default function BoltDatabasePage({ initialDocs }: BoltDatabaseClientProps) {
  const { num } = useNumberFormat();
  const { locale } = useLocale();
  const isEn = locale === "en";
  const t = COPY[isEn ? "en" : "tr"];

  const [selectedThread, setSelectedThread] = useState<string>(THREADS[0].name);
  const [selectedGrade, setSelectedGrade] = useState<SelectedBoltGradeKey>("8.8");
  const [preloadFactor, setPreloadFactor] = useState<string>(DEFAULT_PRELOAD_FACTOR_VALUE);
  const [nutFactorPreset, setNutFactorPreset] = useState<Exclude<NutFactorPresetKey, "custom">>(
    DEFAULT_NUT_FACTOR_PRESET,
  );

  const thread = THREADS.find((item) => item.name === selectedThread) ?? THREADS[0];
  const isIsoSelected = isIsoGrade(selectedGrade);
  const isoSpec = isIsoSelected ? getIsoGradeSpec(selectedGrade) : null;
  const stainlessSpec = !isIsoSelected
    ? (STAINLESS_BOLT_GRADES.find((item) => item.grade === selectedGrade) ?? STAINLESS_BOLT_GRADES[0])
    : null;

  const isoTensile = isIsoSelected ? getIsoTensileStrength(selectedGrade, thread.majorDia) : null;
  const isoMinYield = isIsoSelected ? getIsoYieldStrength(selectedGrade, thread.majorDia) : null;
  const isoNominalYield = isIsoSelected ? getIsoNominalYieldStrength(selectedGrade) : null;
  const isoProofStress = isIsoSelected ? getIsoProofStrength(selectedGrade, thread.majorDia) : null;
  const isoHardness = isoSpec
    ? thread.majorDia > 16
      ? isoSpec.hardnessLarge
      : isoSpec.hardnessSmall
    : null;
  const isoNote = isoSpec ? isoSpec.note[locale] : null;
  const diameterBandNote =
    isIsoSelected && selectedGrade === "8.8"
      ? thread.majorDia > 16
        ? " (d > 16 mm)"
        : " (d ≤ 16 mm)"
      : "";

  const torqueResult =
    thread.category === "metric" && isIsoSelected
      ? calculateBolt({
          presetId: "custom",
          d: String(thread.majorDia),
          P: thread.pitch,
          grade: selectedGrade,
          preloadFactor,
          nutFactorPreset,
          locale,
        })
      : null;

  const calculatorHref =
    thread.category === "metric" && isIsoSelected
      ? withLocalePrefix(
          `/tools/bolt-calculator#presetId=custom&d=${thread.majorDia}&P=${thread.pitch}&grade=${selectedGrade}&preloadFactor=${preloadFactor}&nutFactorPreset=${nutFactorPreset}`,
          locale,
        )
      : null;

  return (
    <PageShell>
      <ToolDocTabs slug="bolt-database" initialDocs={initialDocs}>
        <section className="rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-sm">
          <h1 className="mb-4 text-2xl font-bold text-slate-900">{t.title}</h1>

          {/* Cıvata ölçüsü seçimi */}
          <div className="mb-6">
            <label htmlFor="bolt-thread-size" className="text-sm font-medium text-gray-700">
              {t.threadLabel}
            </label>
            <select
              id="bolt-thread-size"
              className="mt-1 w-full rounded border p-2 text-sm"
              value={selectedThread}
              onChange={(e) => setSelectedThread(e.target.value)}
            >
              <optgroup label={t.metricGroup}>
                {THREADS.filter((item) => item.category === "metric").map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </optgroup>

              <optgroup label="UNC">
                {THREADS.filter((item) => item.category === "unc").map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </optgroup>

              <optgroup label="UNF">
                {THREADS.filter((item) => item.category === "unf").map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </optgroup>
            </select>

            <div className="mt-3 text-sm">
              <p>
                <strong>{t.majorDia}</strong> {num(thread.majorDia, 2)} mm
              </p>
              <p>
                <strong>{t.pitch}</strong> {thread.pitch}
              </p>
              <p>
                <strong>{t.drill}</strong> {thread.drill}
              </p>
            </div>
          </div>

          {/* Cıvata kalitesi seçimi */}
          <div className="mb-6">
            <label htmlFor="bolt-grade" className="text-sm font-medium text-gray-700">
              {t.gradeLabel}
            </label>
            <select
              id="bolt-grade"
              className="mt-1 w-full rounded border p-2 text-sm"
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value as SelectedBoltGradeKey)}
            >
              <optgroup label={t.isoGroup}>
                {ALL_BOLT_GRADES.map((gradeKey) => (
                  <option key={gradeKey} value={gradeKey}>
                    {gradeKey}
                  </option>
                ))}
              </optgroup>
              <optgroup label={t.stainlessGroup}>
                {STAINLESS_BOLT_GRADES.map((s) => (
                  <option key={s.grade} value={s.grade}>
                    {s.label[locale]}
                  </option>
                ))}
              </optgroup>
            </select>

            {isIsoSelected ? (
              <div className="mt-3 space-y-1 text-sm">
                <p>
                  <strong>{t.minTensile}</strong> {isoTensile} MPa{diameterBandNote}
                </p>
                <p>
                  <strong>{t.minYield}</strong> {isoMinYield} MPa{diameterBandNote}
                </p>
                <p>
                  <strong>{t.nominalYield}</strong> {isoNominalYield} MPa
                </p>
                <p>
                  <strong>{t.proofStress}</strong> {isoProofStress} MPa{diameterBandNote}
                </p>
                <p>
                  <strong>{t.hardness}</strong> {isoHardness}
                </p>
                <p>
                  <strong>{t.toughness}</strong> {isoNote}
                </p>
              </div>
            ) : (
              stainlessSpec && (
                <div className="mt-3 space-y-1 text-sm">
                  <p>
                    <strong>{t.minTensileIso3506}</strong> {stainlessSpec.minTensileMPa} MPa
                  </p>
                  <p>
                    <strong>{t.minYieldIso3506}</strong> {stainlessSpec.minYieldMPa} MPa
                  </p>
                  <p>
                    <strong>{t.hardness}</strong> {stainlessSpec.hardness}
                  </p>
                  <p>
                    <strong>{t.toughness}</strong> {stainlessSpec.note[locale]}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Ortak politika ile Ön Yük ve Sıkma Torku Hesabı */}
          <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h2 className="text-base font-semibold text-slate-900">{t.torqueTitle}</h2>
            <p className="mt-1 text-xs text-slate-600">{t.torqueSubtitle}</p>

            {torqueResult && !torqueResult.error ? (
              <div className="mt-4 space-y-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="bolt-db-preload-factor"
                      className="block text-xs font-medium text-slate-700"
                    >
                      {t.preloadRatioLabel}
                    </label>
                    <select
                      id="bolt-db-preload-factor"
                      className="mt-1 w-full rounded border border-slate-300 bg-white p-2 text-xs"
                      value={preloadFactor}
                      onChange={(e) => setPreloadFactor(e.target.value)}
                    >
                      {PRELOAD_FACTOR_OPTIONS.map((opt) => (
                        <option key={opt.key} value={opt.value}>
                          {opt.label[locale]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bolt-db-nut-factor"
                      className="block text-xs font-medium text-slate-700"
                    >
                      {t.nutFactorLabel}
                    </label>
                    <select
                      id="bolt-db-nut-factor"
                      className="mt-1 w-full rounded border border-slate-300 bg-white p-2 text-xs"
                      value={nutFactorPreset}
                      onChange={(e) =>
                        setNutFactorPreset(e.target.value as Exclude<NutFactorPresetKey, "custom">)
                      }
                    >
                      {NUT_FACTOR_PRESETS.map((preset) => (
                        <option key={preset.key} value={preset.key}>
                          {preset.label[locale]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid gap-2 text-xs sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <span className="text-slate-500">{t.stressAreaLabel}</span>{" "}
                    <strong className="font-mono text-slate-900">
                      {formatNumberFixed(torqueResult.As, locale, 2)} mm²
                    </strong>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <span className="text-slate-500">{t.proofLoadLabel}</span>{" "}
                    <strong className="font-mono text-slate-900">
                      {formatNumberFixed(torqueResult.proofLoad, locale, 2)} kN
                    </strong>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
                    <span className="text-slate-500">{t.preloadForceLabel}</span>{" "}
                    <strong className="font-mono text-slate-900">
                      {formatNumberFixed(torqueResult.Fv, locale, 2)} kN
                    </strong>
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 px-3 py-2">
                    <span className="text-emerald-800">{t.torqueOutputLabel}</span>{" "}
                    <strong className="font-mono text-emerald-950">
                      {formatNumberFixed(torqueResult.torque, locale, 1)} N·m
                    </strong>
                  </div>
                </div>

                {calculatorHref && (
                  <div>
                    <Link
                      href={calculatorHref}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-600 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
                    >
                      <span>{t.openInCalculator}</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <p className="mt-3 text-xs text-slate-600">
                {!isIsoSelected ? t.stainlessTorqueNote : t.imperialTorqueNote}
              </p>
            )}
          </div>

          {/* Uygunluk yorumları */}
          <div className="mt-6 border-t pt-4">
            <h2 className="mb-2 text-lg font-semibold">{t.evalTitle}</h2>

            <p className="mb-1 text-sm">
              <strong>{thread.name}</strong> {t.evalIntro}
            </p>

            <ul className="list-inside list-disc text-sm text-gray-700">
              {thread.majorDia <= 30 ? (
                <>
                  <li>8.8</li>
                  <li>10.9</li>
                  <li>12.9</li>
                </>
              ) : thread.majorDia <= 48 ? (
                <>
                  <li>8.8</li>
                  <li>{t.tenNineMost}</li>
                </>
              ) : (
                <>
                  <li>{t.eightEightCommon}</li>
                  <li>{t.tenNineSpecial}</li>
                </>
              )}
              <li>{t.stainlessNote}</li>
            </ul>

            <p className="mt-3 text-sm text-gray-600">{t.disclaimer}</p>
          </div>
        </section>
      </ToolDocTabs>
    </PageShell>
  );
}
