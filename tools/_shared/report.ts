import type { Locale } from "@/utils/locale";
import { formatNumber, formatNumberFixed } from "@/utils/number-format";
import { parseEngineeringNumber } from "@/utils/number-parser";

type LocalizedText = Record<Locale, string>;

/**
 * One line of a report: how a value is called on the page, its unit and how it is written.
 * The PDF, the report page, the CSV file and the comparison table all read these lines.
 */
export type ReportField<TValues> = {
  key: Extract<keyof TValues, string>;
  label: LocalizedText;
  unit?: string | LocalizedText | ((values: TValues) => string);
  /** Fixed number of decimals. Without it a number keeps the decimals it needs, at most four. */
  digits?: number;
  /** Names of the values of a select box. */
  options?: Record<string, LocalizedText>;
  /** Leaves the line out when it plays no part in this calculation. */
  when?: (values: TValues) => boolean;
  /** For values that need another unit or wording than the stored one. */
  read?: (values: TValues, locale: Locale) => string | number | null;
};

/** One step of the calculation with its numbers filled in: `τ = 16 · T / (π · d^3) = ... = 47.2 MPa`. */
export type ReportStep = { label: string; text: string };

export type ToolReportFields<TInput, TResult> = {
  inputs: ReportField<TInput>[];
  results: ReportField<TResult>[];
  steps?: (input: TInput, result: TResult, locale: Locale) => ReportStep[];
};

export type ReportRow = { key: string; label: string; value: string; unit: string };

const NO_VALUE = "-";

const formatValue = (raw: unknown, digits: number | undefined, locale: Locale): string => {
  if (raw === null || raw === undefined || raw === "") return NO_VALUE;
  const number = typeof raw === "number" ? raw : parseEngineeringNumber(raw, { locale });
  if (number === null) return typeof raw === "string" ? raw : NO_VALUE;
  if (!Number.isFinite(number)) return NO_VALUE;
  if (digits !== undefined) return formatNumberFixed(number, locale, digits);
  // Small inputs such as a viscosity of 0.000018 must not end up as 0.
  const isSmall = number !== 0 && Math.abs(number) < 0.01;
  return formatNumber(number, locale, isSmall ? { maximumSignificantDigits: 4 } : { maximumFractionDigits: 4 });
};

const readUnit = <TValues>({ unit }: ReportField<TValues>, values: TValues, locale: Locale) => {
  if (typeof unit === "function") return unit(values);
  return typeof unit === "string" ? unit : (unit?.[locale] ?? "");
};

export const buildReportRows = <TValues>(
  fields: ReportField<TValues>[],
  values: TValues,
  locale: Locale,
): ReportRow[] =>
  fields
    .filter((field) => field.when?.(values) ?? true)
    .map((field) => {
      const raw = field.read ? field.read(values, locale) : values[field.key];
      const option = field.options?.[String(raw)];
      const value = option ? option[locale] : formatValue(raw, field.digits, locale);
      const unit = value === NO_VALUE ? "" : readUnit(field, values, locale);
      const row = { key: field.key, label: field.label[locale] };
      // Turkish writes the percent sign in front of the number.
      if (unit === "%") return { ...row, value: locale === "tr" ? `%${value}` : `${value}%`, unit: "" };
      return { ...row, value, unit };
    });

/** Reads an input as a number and writes numbers the way the page language does; for the text of a step. */
export const stepTools = (locale: Locale) => ({
  read: (value: string) => parseEngineeringNumber(value, { locale }) ?? Number.NaN,
  show: (value: number | null, digits = 2) => formatNumber(value, locale, { maximumFractionDigits: digits }),
});

/** "Preload F_i" as plain text, for files and messages that cannot show a subscript. */
export const plainLabel = (label: string) => label.replace(/_/g, "");

/** "94.7 MPa", but "1.8°" without a space. */
export const withUnit = ({ value, unit }: Pick<ReportRow, "value" | "unit">) =>
  unit ? `${value}${unit === "°" ? "" : " "}${unit}` : value;

/** Everything a report shows about one calculation. */
export type ToolReport = { inputs: ReportRow[]; results: ReportRow[]; steps: ReportStep[] };

export const buildToolReport = <TInput, TResult>(
  fields: ToolReportFields<TInput, TResult>,
  input: TInput,
  result: TResult,
  locale: Locale,
): ToolReport => ({
  inputs: buildReportRows(fields.inputs, input, locale),
  results: buildReportRows(fields.results, result, locale),
  steps: fields.steps?.(input, result, locale) ?? [],
});
