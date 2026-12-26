"use client";

import { useMemo, useState } from "react";
import PageShell from "@/components/layout/PageShell";
import ToolDocTabs from "@/components/tools/ToolDocTabs";
import ToolMethodNotes from "@/components/tools/ToolMethodNotes";
import type { ToolDocsResponse } from "@/lib/toolDocs/types";
import { getToolMethodNotes } from "@/lib/tool-method-notes";
import { AXIAL_MATERIALS, calculateAxialStress } from "@/lib/strength/axial";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { formatNumber } from "@/utils/number-format";

type SimpleStressClientProps = {
  initialDocs?: ToolDocsResponse | null;
};

const COPY = {
  tr: {
    title: "Çekme ve Basma Gerilmesi Hesabı",
    description:
      "Eksenel yük, kesit alanı ve malzeme girin. Gerilmeyi, uzamayı ve akmaya karşı emniyet katsayısını görün.",
    force: "Kuvvet F [N]",
    area: "Net kesit alanı A [mm²]",
    length: "Boy L [mm]",
    material: "Malzeme",
    yieldStrength: "Akma dayanımı Re [MPa]",
    stress: "Gerilme σ",
    elongation: "Uzama veya kısalma ΔL",
    safety: "Emniyet katsayısı n",
    minArea: "n = 2 için en küçük kesit",
    invalid: "Bütün alanlara sıfırdan büyük değer girin.",
    safe: "n 2'nin üstünde. Sabit yükte yeterli pay var.",
    marginal: "n 1,2 ile 2 arasında. Yükü ve malzeme belgesini kontrol edin.",
    risky: "n 1,2'nin altında. Kesiti büyütün veya daha dayanıklı malzeme seçin.",
    note:
      "Delik veya kanal varsa alan olarak kalan net kesiti girin. Basma yükünde ince parça bu gerilmeden önce burkulabilir; burkulmayı ayrıca hesaplayın.",
  },
  en: {
    title: "Tensile and Compressive Stress Calculator",
    description:
      "Enter the axial load, the cross-section, and the material to get the stress, the length change, and the safety factor against yielding.",
    force: "Force F [N]",
    area: "Net cross-section A [mm²]",
    length: "Length L [mm]",
    material: "Material",
    yieldStrength: "Yield strength Re [MPa]",
    stress: "Stress σ",
    elongation: "Length change ΔL",
    safety: "Safety factor n",
    minArea: "Smallest area for n = 2",
    invalid: "Enter values above zero in every field.",
    safe: "n is above 2. Enough margin for a steady load.",
    marginal: "n is between 1.2 and 2. Check the load and the material certificate.",
    risky: "n is below 1.2. Use a larger section or a stronger material.",
    note:
      "With holes or slots, enter the net area that remains. In compression a slender part can buckle before it reaches this stress, so check buckling separately.",
  },
} as const;

const INPUT_CLASS =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/30";

export default function SimpleStressPage({ initialDocs }: SimpleStressClientProps) {
  const { locale } = useLocale();
  const copy = COPY[locale];
  const methodNotes = getToolMethodNotes("simple-stress", locale);
  const [materialKey, setMaterialKey] = useState(AXIAL_MATERIALS[0].key);
  const [values, setValues] = useState({ force: "8000", area: "100", length: "500", yieldStrength: "235" });
  const material = AXIAL_MATERIALS.find((item) => item.key === materialKey) ?? AXIAL_MATERIALS[0];

  const result = useMemo(
    () =>
      calculateAxialStress({
        force: Number(values.force),
        area: Number(values.area),
        length: Number(values.length),
        yieldStrength: Number(values.yieldStrength),
        modulus: material.modulus,
      }),
    [values, material.modulus],
  );

  const selectMaterial = (key: string) => {
    const next = AXIAL_MATERIALS.find((item) => item.key === key) ?? AXIAL_MATERIALS[0];
    setMaterialKey(next.key);
    setValues((current) => ({ ...current, yieldStrength: String(next.yieldStrength) }));
  };

  const field = (key: keyof typeof values, label: string) => (
    <label className="space-y-1">
      <span className="block text-[11px] font-medium text-slate-700">{label}</span>
      <input
        type="number"
        inputMode="decimal"
        min="0"
        value={values[key]}
        onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
        className={INPUT_CLASS}
      />
    </label>
  );

  const verdict = !result
    ? null
    : result.safetyFactor >= 2
      ? { text: copy.safe, tone: "border-emerald-200 bg-emerald-50 text-emerald-800" }
      : result.safetyFactor >= 1.2
        ? { text: copy.marginal, tone: "border-amber-200 bg-amber-50 text-amber-800" }
        : { text: copy.risky, tone: "border-red-200 bg-red-50 text-red-800" };

  return (
    <PageShell>
      <ToolDocTabs slug="simple-stress" initialDocs={initialDocs}>
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h1 className="text-balance text-2xl font-semibold leading-snug text-slate-900 md:text-3xl">{copy.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">{copy.description}</p>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {field("force", copy.force)}
            {field("area", copy.area)}
            {field("length", copy.length)}
            <label className="space-y-1">
              <span className="block text-[11px] font-medium text-slate-700">{copy.material}</span>
              <select value={materialKey} onChange={(event) => selectMaterial(event.target.value)} className={INPUT_CLASS}>
                {AXIAL_MATERIALS.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.label[locale]}
                  </option>
                ))}
              </select>
            </label>
            {field("yieldStrength", copy.yieldStrength)}
          </div>

          {result && verdict ? (
            <div className="mt-4 space-y-3">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Result label={copy.stress} value={`${formatNumber(result.stress, locale, { maximumFractionDigits: 1 })} MPa`} />
                <Result label={copy.safety} value={formatNumber(result.safetyFactor, locale, { maximumFractionDigits: 2 })} />
                <Result
                  label={copy.elongation}
                  value={`${formatNumber(result.elongation, locale, { maximumFractionDigits: 3 })} mm`}
                />
                <Result
                  label={copy.minArea}
                  value={`${formatNumber(result.areaForSafetyTwo, locale, { maximumFractionDigits: 1 })} mm²`}
                />
              </div>
              <p className={`rounded-lg border px-3 py-2 text-sm ${verdict.tone}`}>{verdict.text}</p>
            </div>
          ) : (
            <p className="mt-3 text-xs text-red-600">{copy.invalid}</p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-slate-600">{copy.note}</p>
        </section>
        {methodNotes ? <ToolMethodNotes notes={methodNotes} /> : null}
      </ToolDocTabs>
    </PageShell>
  );
}

function Result({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-slate-50 px-3 py-2">
      <p className="text-[11px] text-slate-600">{label}</p>
      <p className="font-mono text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
