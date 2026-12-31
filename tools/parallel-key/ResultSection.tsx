"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import FormulaText from "@/components/tools/FormulaText";
import { PARALLEL_KEY_DEFINITIONS } from "@/data/parallel-key-table";
import type { ToolResultProps } from "@/tools/_shared/types";
import { formatNumber } from "@/utils/number-format";
import { getParallelKeyCopy } from "./copy";
import KeyDrawing from "./KeyDrawing";
import type { ParallelKeyResult } from "./types";

function Usage({ label, value, detail, ratio }: { label: string; value: string; detail: string; ratio: number }) {
  const over = ratio > 1 + 1e-9;
  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-sm text-slate-600">
          <strong className={`text-lg font-semibold ${over ? "text-red-700" : "text-slate-900"}`}>{value}</strong> · {detail}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
        <div
          className={`h-full rounded-full ${over ? "bg-red-600" : ratio > 0.9 ? "bg-amber-500" : "bg-emerald-600"}`}
          style={{ width: `${Math.max(2, Math.min(100, ratio * 100)).toFixed(1)}%` }}
        />
      </div>
    </div>
  );
}

function Value({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
      <dt className="text-sm text-slate-600">
        <FormulaText text={label} prose />
      </dt>
      <dd className="mt-0.5 text-xl font-semibold text-slate-900">{value}</dd>
      {hint ? (
        <dd className="text-xs text-slate-500">
          <FormulaText text={hint} prose />
        </dd>
      ) : null}
    </div>
  );
}

export default function ResultSection({ result }: ToolResultProps<ParallelKeyResult>) {
  const { locale } = useLocale();
  const { result: copy } = getParallelKeyCopy(locale);
  const show = (value: number, digits = 1) => formatNumber(value, locale, { maximumFractionDigits: digits });

  const {
    shaftDiameter,
    keyWidth,
    keyHeight,
    shaftDepth,
    keyLength,
    nominalTorque,
    designTorque,
    force,
    loadedLength,
    loadedLengthLimit,
    pressure,
    allowablePressure,
    shear,
    allowableShear,
    torqueCapacity,
    requiredLoadedLength,
    recommendedLength,
  } = result;

  if (
    result.error ||
    shaftDiameter === null ||
    keyWidth === null ||
    keyHeight === null ||
    shaftDepth === null ||
    keyLength === null ||
    nominalTorque === null ||
    designTorque === null ||
    force === null ||
    loadedLength === null ||
    loadedLengthLimit === null ||
    pressure === null ||
    allowablePressure === null ||
    shear === null ||
    allowableShear === null ||
    torqueCapacity === null ||
    requiredLoadedLength === null
  ) {
    return (
      <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        {result.error}
      </p>
    );
  }

  const pressureRatio = pressure / allowablePressure;
  const shearRatio = shear / allowableShear;
  const governing = pressureRatio >= shearRatio ? "pressure" : "shear";
  const lengths = PARALLEL_KEY_DEFINITIONS.find((def) => def.b === keyWidth && def.h === keyHeight)?.standardLengths ?? [];
  const lengthAdvice =
    recommendedLength !== null
      ? copy.enoughLength(show(recommendedLength))
      : lengths.length > 0
        ? copy.noLength(show(requiredLoadedLength), show(loadedLengthLimit), result.keyCount === 2)
        : copy.noLengthCustom(show(requiredLoadedLength));

  const notes: ReactNode[] = [];
  if (result.lengthIsCapped) notes.push(copy.capped(show(loadedLengthLimit)));
  if (lengths.length > 0 && (keyLength < lengths[0] || keyLength > lengths[lengths.length - 1])) {
    notes.push(copy.outOfRange(show(lengths[0]), show(lengths[lengths.length - 1])));
  }

  const factor = show(designTorque / nominalTorque, 2);

  return (
    <div className="space-y-5">
      <div
        role="status"
        className={`rounded-xl border px-4 py-3 ${
          result.isSafe ? "border-emerald-200 bg-emerald-50 text-emerald-950" : "border-red-200 bg-red-50 text-red-950"
        }`}
      >
        <h2 className="text-base font-semibold">{result.isSafe ? copy.safe : copy.unsafe}</h2>
        <p className="mt-0.5 text-sm">
          {result.isSafe
            ? copy.safeDetail(show(Math.max(pressureRatio, shearRatio) * 100, 0), copy.limits[governing])
            : `${
                governing === "pressure"
                  ? copy.unsafePressure(show(pressure), show(allowablePressure))
                  : copy.unsafeShear(show(shear), show(allowableShear))
              } ${lengthAdvice}`}
        </p>
      </div>

      <div className="space-y-4">
        <Usage
          label={copy.pressure}
          value={`${show(pressure)} MPa`}
          detail={copy.of(show(allowablePressure))}
          ratio={pressureRatio}
        />
        <Usage label={copy.shear} value={`${show(shear)} MPa`} detail={copy.of(show(allowableShear))} ratio={shearRatio} />
      </div>

      <dl className="grid grid-cols-2 gap-3">
        <Value label={copy.capacity} value={`${show(torqueCapacity, torqueCapacity < 10 ? 1 : 0)} N·m`} hint={copy.capacityHint(factor)} />
        <Value
          label={copy.recommended}
          value={recommendedLength !== null ? `${show(recommendedLength)} mm` : copy.noRecommendation}
          hint={recommendedLength !== null ? copy.recommendedHint : undefined}
        />
      </dl>

      {notes.length > 0 ? (
        <ul className="space-y-1.5 text-sm text-slate-700">
          {notes.map((note, index) => (
            <li key={index} className="rounded-lg bg-amber-50 px-3 py-2 text-amber-950">
              {note}
            </li>
          ))}
        </ul>
      ) : null}

      <KeyDrawing
        locale={locale}
        shaftDiameter={shaftDiameter}
        keyWidth={keyWidth}
        keyHeight={keyHeight}
        shaftDepth={shaftDepth}
        keyLength={keyLength}
        loadedLength={loadedLength}
        keyForm={result.keyForm}
        className="lg:hidden"
      />
    </div>
  );
}
