"use client";

import { useId, type ReactNode } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import FormulaText from "@/components/tools/FormulaText";
import type { ToolInputProps } from "@/tools/_shared/types";
import { formatNumber, localizeDecimals } from "@/utils/number-format";
import { getParallelKeyCopy } from "./copy";
import KeyDrawing from "./KeyDrawing";
import { DEFAULT_INPUT, calculateParallelKey, parseParallelKeyInput } from "./logic";
import type { ParallelKeyField, ParallelKeyInput, PressureSource } from "./types";

const CONTROL =
  "w-full rounded-lg border bg-white px-3 py-2.5 text-base text-slate-900 outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40 sm:text-sm";

const PRESSURE_SOURCES: PressureSource[] = ["steel", "quenched", "castIron", "aluminium", "yield", "custom"];

function Field({ label, htmlFor, error, hint, children }: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700">
        <FormulaText text={label} prose />
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm text-red-700">
          {error}
        </p>
      ) : hint ? (
        <div className="text-sm text-slate-600">{hint}</div>
      ) : null}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0 space-y-4 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
      <legend className="float-left mb-3 w-full text-base font-semibold text-slate-900">{title}</legend>
      <div className="clear-both grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function InputSection({ input, onChange }: ToolInputProps<ParallelKeyInput>) {
  const { locale } = useLocale();
  const copy = getParallelKeyCopy(locale).input;
  const sources = getParallelKeyCopy(locale).pressureSources;
  const idPrefix = useId();
  const { errors, values } = parseParallelKeyInput(input, locale);
  const result = calculateParallelKey({ ...input, locale });
  const show = (value: number, digits = 1) => formatNumber(value, locale, { maximumFractionDigits: digits });
  const set = (patch: Partial<ParallelKeyInput>) => onChange({ ...input, ...patch });

  const numberField = (field: ParallelKeyField, label: string, hint?: ReactNode) => {
    const id = `${idPrefix}-${field}`;
    const value = String(input[field]);
    // Turkish pages show the starting value 1.25 as 1,25. What the visitor types stays untouched.
    const shown = value === DEFAULT_INPUT[field] ? localizeDecimals(value, locale) : value;
    return (
      <Field label={label} htmlFor={id} error={errors[field]} hint={hint}>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={shown}
          onChange={(event) => set({ [field]: event.target.value })}
          aria-invalid={errors[field] ? true : undefined}
          aria-describedby={errors[field] ? `${id}-error` : undefined}
          className={`${CONTROL} ${errors[field] ? "border-red-400" : "border-slate-300"}`}
        />
      </Field>
    );
  };

  const selectField = <K extends "keyForm" | "keyCount" | "pressureSource">(
    field: K,
    label: string,
    options: ReadonlyArray<{ value: ParallelKeyInput[K]; label: string }>,
  ) => {
    const id = `${idPrefix}-${field}`;
    return (
      <Field label={label} htmlFor={id}>
        <select
          id={id}
          value={input[field]}
          onChange={(event) => set({ [field]: event.target.value } as Partial<ParallelKeyInput>)}
          className={`${CONTROL} border-slate-300`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </Field>
    );
  };

  const lengths = values?.standardLengths ?? [];
  const suggestion =
    result.recommendedLength !== null && result.recommendedLength !== result.keyLength ? result.recommendedLength : null;

  return (
    <div className="space-y-5">
      <Group title={copy.loadGroup}>
        {numberField(
          "shaftDiameter",
          copy.shaftDiameter,
          input.sizeMode === "din" && result.keyWidth !== null && result.keyHeight !== null && result.shaftDepth !== null
            ? copy.sectionHint(`${show(result.keyWidth)} × ${show(result.keyHeight)}`, show(result.shaftDepth))
            : undefined,
        )}
        <div className="space-y-1.5">
          <p id={`${idPrefix}-loadMode`} className="text-sm font-medium text-slate-700">
            {copy.loadMode}
          </p>
          <div role="group" aria-labelledby={`${idPrefix}-loadMode`} className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
            {(["torque", "power"] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                aria-pressed={input.loadMode === mode}
                onClick={() => set({ loadMode: mode })}
                className={`rounded-md px-2 py-2 text-sm font-medium transition ${
                  input.loadMode === mode ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {copy.loadModes[mode]}
              </button>
            ))}
          </div>
        </div>
        {input.loadMode === "torque" ? (
          numberField("torque", copy.torque)
        ) : (
          <>
            {numberField("power", copy.power)}
            {numberField(
              "speed",
              copy.speed,
              result.nominalTorque !== null ? copy.torqueHint(show(result.nominalTorque)) : undefined,
            )}
          </>
        )}
        <div className={input.loadMode === "power" ? "sm:col-span-2" : undefined}>
          {numberField(
            "applicationFactor",
            copy.applicationFactor,
            <span className="flex flex-wrap gap-1.5">
              {copy.applicationFactors.map((option) => {
                const value = localizeDecimals(option.value, locale);
                const active = localizeDecimals(String(input.applicationFactor).trim(), locale) === value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => set({ applicationFactor: value })}
                    className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                      active
                        ? "border-emerald-600 bg-emerald-50 text-emerald-800"
                        : "border-slate-300 bg-white text-slate-700 hover:border-slate-400"
                    }`}
                  >
                    {value} {option.label.toLocaleLowerCase(locale)}
                  </button>
                );
              })}
            </span>,
          )}
        </div>
      </Group>

      <Group title={copy.keyGroup}>
        {numberField(
          "keyLength",
          copy.keyLength,
          lengths.length > 0 ? (
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {copy.lengthRange(show(lengths[0]), show(lengths[lengths.length - 1]))}
              {suggestion !== null ? (
                <button
                  type="button"
                  onClick={() => set({ keyLength: String(suggestion) })}
                  className="font-medium text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
                >
                  {copy.useLength(show(suggestion))}
                </button>
              ) : null}
            </span>
          ) : undefined,
        )}
        {selectField("keyForm", copy.keyForm, [
          { value: "A", label: copy.keyForms.A },
          { value: "B", label: copy.keyForms.B },
        ])}
        {selectField("keyCount", copy.keyCount, [
          { value: "1", label: copy.keyCounts["1"] },
          { value: "2", label: copy.keyCounts["2"] },
        ])}
        <label className="flex items-center gap-2.5 text-sm text-slate-700 sm:self-end sm:pb-2.5">
          <input
            type="checkbox"
            checked={input.sizeMode === "custom"}
            onChange={(event) =>
              set(
                event.target.checked && result.keyWidth !== null && result.keyHeight !== null && result.shaftDepth !== null
                  ? {
                      sizeMode: "custom",
                      keyWidth: localizeDecimals(String(result.keyWidth), locale),
                      keyHeight: localizeDecimals(String(result.keyHeight), locale),
                      shaftDepth: localizeDecimals(String(result.shaftDepth), locale),
                    }
                  : { sizeMode: event.target.checked ? "custom" : "din" },
              )
            }
            className="h-5 w-5 rounded border-slate-300 accent-emerald-700"
          />
          {copy.customSize}
        </label>
        {input.sizeMode === "custom" ? (
          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-3">
            {numberField("keyWidth", copy.keyWidth)}
            {numberField("keyHeight", copy.keyHeight)}
            {numberField("shaftDepth", copy.shaftDepth)}
          </div>
        ) : null}
      </Group>

      <Group title={copy.materialGroup}>
        {selectField(
          "pressureSource",
          copy.pressureSource,
          PRESSURE_SOURCES.map((value) => ({ value, label: sources[value] })),
        )}
        {input.pressureSource === "yield"
          ? numberField(
              "yieldStrength",
              copy.yieldStrength,
              result.allowablePressure !== null ? (
                <FormulaText text={copy.yieldHint(show(result.allowablePressure))} prose />
              ) : undefined,
            )
          : null}
        {input.pressureSource === "custom" ? numberField("allowablePressure", copy.allowablePressure) : null}
        {numberField("allowableShear", copy.allowableShear, copy.shearHint)}
      </Group>

      {/* On wide screens the drawing fills the space under the form; on phones it follows the result. */}
      {values && result.loadedLength !== null ? (
        <div className="hidden border-t border-slate-100 pt-5 lg:block">
          <KeyDrawing
            locale={locale}
            shaftDiameter={values.shaftDiameter}
            keyWidth={values.section.keyWidth}
            keyHeight={values.section.keyHeight}
            shaftDepth={values.section.t1}
            keyLength={values.keyLength}
            loadedLength={result.loadedLength}
            keyForm={input.keyForm}
          />
        </div>
      ) : null}
    </div>
  );
}
