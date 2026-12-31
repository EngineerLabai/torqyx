"use client";

import ExplanationPanel from "@/components/tools/ExplanationPanel";
import ResultFrame from "@/components/tools/ResultFrame";
import { useLocale } from "@/components/i18n/LocaleProvider";
import type { ToolResultProps } from "@/tools/_shared/types";
import { pipePressureLossReport } from "./report";
import type { PipePressureLossResult } from "./types";

export default function ResultSection({ result }: ToolResultProps<PipePressureLossResult>) {
  const { locale } = useLocale();
  const isTr = locale === "tr";
  return (
    <ResultFrame
      title={isTr ? "Sonuçlar" : "Results"}
      description={
        isTr ? "Düz borudaki basınç kaybı, akış rejimi ve sürtünme katsayısı." : "Pressure loss in the straight pipe, flow regime, and friction factor."
      }
      error={result.error}
      fields={pipePressureLossReport.results}
      result={result}
    >
      {result.regime === "transition" ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-900" role="status">
          {isTr
            ? "Re 2300-4000 geçiş bölgesindedir. Gösterilen Swamee-Jain değeri yalnız ön tahmindir; çalışma noktası ve ölçümle doğrulayın."
            : "Re is in the 2300-4000 transition range. The displayed Swamee-Jain value is a screening estimate; verify the operating point and measurements."}
        </div>
      ) : null}

      <ExplanationPanel
        title={isTr ? "Formül ve değişkenler" : "Formula and variables"}
        formulas={[
          "A = pi * D^2 / 4",
          "v = Q / A",
          "Re = rho * v * D / mu",
          isTr ? "f = 64 / Re (laminer)" : "f = 64 / Re (laminar)",
          isTr
            ? "f = 0,25 / [log_10(epsilon / (3,7 * D) + 5,74 / Re^0,9)]^2 (Swamee-Jain)"
            : "f = 0.25 / [log_10(epsilon / (3.7 * D) + 5.74 / Re^0.9)]^2 (Swamee-Jain)",
          "Delta p = f * (L / D) * rho * v^2 / 2",
        ]}
        variables={isTr ? [
          { symbol: "rho", description: "Yoğunluk (kg/m³)." },
          { symbol: "mu", description: "Dinamik viskozite (Pa·s)." },
          { symbol: "Q", description: "Debi (m³/s)." },
          { symbol: "D", description: "İç çap (m)." },
          { symbol: "L", description: "Boru boyu (m)." },
          { symbol: "epsilon", description: "Pürüzlülük (m)." },
        ] : [
          { symbol: "rho", description: "Fluid density (kg/m³)." },
          { symbol: "mu", description: "Dynamic viscosity (Pa·s)." },
          { symbol: "Q", description: "Volumetric flow rate (m³/s)." },
          { symbol: "D", description: "Internal pipe diameter (m)." },
          { symbol: "L", description: "Pipe length (m)." },
          { symbol: "epsilon", description: "Roughness (m)." },
        ]}
        notes={isTr
          ? ["Re < 2300 laminer; Re 2300-4000 geçiş; Re > 4000 türbülanslı kabul edilir.", "Dirsek, vana ve girişlerin kaybı hesaba katılmaz; onu Δp = ΣK · ρ · v² / 2 ile ekleyin.", "Pompa gücü %70 pompa verimiyle hesaplanır."]
          : ["Re < 2300 is laminar; 2300-4000 is transition; Re > 4000 is turbulent.", "Losses in elbows, valves, and entrances are not included; add them with Δp = ΣK · ρ · v² / 2.", "Pump power assumes 70% efficiency."]}
      />
    </ResultFrame>
  );
}
