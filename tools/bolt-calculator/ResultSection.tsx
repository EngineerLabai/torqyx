"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import FormulaText from "@/components/tools/FormulaText";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { formatNumberFixed } from "@/utils/number-format";
import type { ToolResultProps } from "@/tools/_shared/types";
import type { BoltResult } from "./types";
import { BOLT_METHOD_SUMMARY, NUT_FACTOR_PRESETS } from "@/data/bolt-torque-policy";

const formatValue = (value: number | null, decimals: number, locale: "tr" | "en", unit?: string) => {
  if (value === null || Number.isNaN(value)) {
    return "-";
  }

  const formatted = formatNumberFixed(value, locale, decimals);
  return unit ? `${formatted} ${unit}` : formatted;
};

export default function ResultSection({ result }: ToolResultProps<BoltResult>) {
  const { locale } = useLocale();
  const methodCopy = BOLT_METHOD_SUMMARY[locale];

  const copy = locale === "tr"
    ? {
        title: "Hesap Sonuçları",
        description: "ISO 898-1 proof gerilmesi S_p, ön yük oranı c ve nut-factor K ile sıkma torku.",
        area: "Gerilme kesit alanı A_s",
        proof: "ISO 898-1 proof gerilmesi S_p",
        proofLoad: "Proof yükü F_p (A_s · S_p)",
        preloadRatio: "Ön yük oranı c",
        preload: "Hedef montaj ön yükü F_i",
        factor: "Tork katsayısı K",
        torque: "Hesaplanan sıkma torku T",
        stress: "Eksenel çekme gerilmesi σ (F_i / A_s)",
        safety: "Proof yüküne göre emniyet oranı S_p / σ",
        tableSurface: "Yüzey / Yağlama Durumu",
        tableK: "K Katsayısı",
        sourcesTitle: "Kaynaklar",
      }
    : {
        title: "Calculation Results",
        description: "Assembly preload and tightening torque from ISO 898-1 proof strength S_p, ratio c, and nut factor K.",
        area: "Tensile stress area A_s",
        proof: "ISO 898-1 proof strength S_p",
        proofLoad: "Proof load F_p (A_s · S_p)",
        preloadRatio: "Preload factor c",
        preload: "Target assembly preload F_i",
        factor: "Nut factor K",
        torque: "Calculated tightening torque T",
        stress: "Axial tensile stress σ (F_i / A_s)",
        safety: "Proof-stress margin S_p / σ",
        tableSurface: "Surface / Lubrication Condition",
        tableK: "Nut Factor K",
        sourcesTitle: "Sources",
      };

  return (
    <div className="space-y-4 text-sm">
      <div className="space-y-1">
        <h2 className="text-sm font-semibold text-slate-900">{copy.title}</h2>
        <p className="text-xs text-slate-500">
          <FormulaText text={copy.description} prose />
        </p>
      </div>

      {result.error && (
        <div className="rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-[11px] text-red-700">
          {result.error}
        </div>
      )}

      <div className="space-y-2 text-xs">
        <ResultRow label={copy.area} value={formatValue(result.As, 2, locale, "mm²")} />
        <ResultRow label={copy.proof} value={formatValue(result.proofStrength, 0, locale, "MPa")} />
        <ResultRow label={copy.proofLoad} value={formatValue(result.proofLoad, 2, locale, "kN")} />
        <ResultRow label={copy.preloadRatio} value={formatValue(result.preloadFactor, 2, locale)} />
        <ResultRow label={copy.preload} value={formatValue(result.Fv, 2, locale, "kN")} />
        <ResultRow label={copy.factor} value={formatValue(result.torqueFactor, 2, locale)} />
        <ResultRow label={copy.torque} value={formatValue(result.torque, 1, locale, "N·m")} />
        <ResultRow label={copy.stress} value={formatValue(result.sigma, 1, locale, "MPa")} />
        <ResultRow label={copy.safety} value={formatValue(result.safety, 2, locale)} />
      </div>

      <section className="space-y-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="space-y-1">
          <h3 className="text-xs font-semibold text-slate-900">{methodCopy.heading}</h3>
          <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-800">
            {methodCopy.formulas.map((formula) => (
              <div key={formula}>
                <FormulaText text={formula} />
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="min-w-full text-left text-[11px]">
            <thead className="border-b border-slate-200 bg-slate-50 text-slate-700">
              <tr>
                <th className="px-3 py-2 font-semibold">{copy.tableSurface}</th>
                <th className="px-3 py-2 text-right font-semibold">{copy.tableK}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {NUT_FACTOR_PRESETS.map((preset) => (
                <tr key={preset.key}>
                  <td className="px-3 py-1.5">{preset.shortLabel[locale]}</td>
                  <td className="px-3 py-1.5 text-right font-mono font-semibold">
                    {formatNumberFixed(preset.K, locale, 2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-[11px] leading-relaxed text-slate-600">{methodCopy.uncertaintyNote}</p>

        <div className="space-y-1">
          <p className="text-[11px] font-semibold text-slate-800">{copy.sourcesTitle}</p>
          <ul className="list-disc space-y-1 pl-4 text-[11px] text-slate-600">
            {methodCopy.sources.map((src) => (
              <li key={src}>{src}</li>
            ))}
          </ul>
        </div>
      </section>

      <ExplanationPanel
        title={locale === "tr" ? "Formül ve değişkenler" : "Formula and variables"}
        formulas={[
          "As = (pi/4) * (d - 0.9382 * P)^2",
          "Fp = As * Sp",
          "Fi = c * As * Sp",
          "T = K * Fi * d",
          "sigma = Fi / As",
          "S = Sp / sigma",
        ]}
        variables={locale === "tr" ? [
          { symbol: "d", description: "Nominal çap (mm; tork formülünde metreye çevrilir)." },
          { symbol: "P", description: "Diş adımı (mm)." },
          { symbol: "As", description: "ISO 898-1 gerilme kesit alanı (mm²)." },
          { symbol: "Sp", description: "ISO 898-1 proof gerilmesi (MPa)." },
          { symbol: "c", description: "Ön yük kullanım oranı (0,75 sökülen, 0,90 kalıcı)." },
          { symbol: "Fi", description: "Hedef montaj ön yükü (N / kN)." },
          { symbol: "K", description: "Ampirik nut-factor katsayısı (±%25+ belirsizlik)." },
          { symbol: "T", description: "Sıkma torku (N·m)." },
        ] : [
          { symbol: "d", description: "Nominal diameter (mm; converted to metres in T = K·F_i·d)." },
          { symbol: "P", description: "Thread pitch (mm)." },
          { symbol: "As", description: "ISO 898-1 tensile stress area (mm²)." },
          { symbol: "Sp", description: "ISO 898-1 proof strength (MPa)." },
          { symbol: "c", description: "Preload factor (0.75 reusable, 0.90 permanent)." },
          { symbol: "Fi", description: "Target assembly preload (N / kN)." },
          { symbol: "K", description: "Empirical nut factor (±25%+ uncertainty)." },
          { symbol: "T", description: "Tightening torque (N·m)." },
        ]}
        notes={[
          methodCopy.uncertaintyNote,
        ]}
      />
    </div>
  );
}

type ResultRowProps = {
  label: string;
  value: string;
};

function ResultRow({ label, value }: ResultRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2">
      <span className="text-[11px] text-slate-600">
        <FormulaText text={label} prose />
      </span>
      <span className="font-mono text-[11px] font-semibold text-slate-900">{value}</span>
    </div>
  );
}
