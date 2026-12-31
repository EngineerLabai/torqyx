"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import FormulaText from "@/components/tools/FormulaText";
import { buildReportRows, withUnit, type ReportField } from "@/tools/_shared/report";

type ResultFrameProps<TResult> = {
  title: string;
  description: string;
  /** Shown instead of the values. */
  error?: string;
  /** The result lines of the report, so page, PDF and CSV file use the same names and units. */
  fields: ReportField<TResult>[];
  result: TResult;
  children?: ReactNode;
};

export default function ResultFrame<TResult>({ title, description, error, fields, result, children }: ResultFrameProps<TResult>) {
  const { locale } = useLocale();

  return (
    <div className="space-y-4 text-sm">
      <div className="space-y-1">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-600">{description}</p>
      </div>

      {error ? (
        <p role="status" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {error}
        </p>
      ) : (
        <dl className="grid grid-cols-2 gap-2 sm:gap-3">
          {buildReportRows(fields, result, locale).map((row) => (
            <div key={row.key} className="min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-2.5 sm:px-4 sm:py-3">
              <dt className="text-sm text-slate-600">
                <FormulaText text={row.label} prose />
              </dt>
              <dd className="mt-0.5 text-lg font-semibold text-slate-900">{withUnit(row)}</dd>
            </div>
          ))}
        </dl>
      )}

      {children}
    </div>
  );
}
