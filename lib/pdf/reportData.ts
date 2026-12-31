import type { DatedReport, ReportData } from "@/lib/pdf/types";
import type { ToolReference } from "@/tools/_shared/types";
import type { ToolReport } from "@/tools/_shared/report";
import type { Locale } from "@/utils/locale";
import { getNumberLocale } from "@/utils/number-format";

/** Formula lines are kept as one text: `F = p · A | v = Q / A`. */
export const splitFormula = (formula?: string) =>
  (formula ?? "")
    .split("|")
    .map((line) => line.trim())
    .filter(Boolean);

export const createReportData = ({
  report,
  locale,
  toolName,
  path,
  formula,
  assumptions,
  references,
}: {
  report: ToolReport;
  locale: Locale;
  toolName: string;
  path: string;
  formula?: string;
  assumptions?: string[];
  references?: ToolReference[];
}): ReportData => ({
  ...report,
  locale,
  toolName,
  path,
  formulas: splitFormula(formula),
  assumptions: assumptions ?? [],
  references: (references ?? []).map(({ title, note }) => (note ? `${title}: ${note}` : title)),
});

export const withToday = (report: ReportData): DatedReport => ({
  ...report,
  date: new Date().toLocaleDateString(getNumberLocale(report.locale), { dateStyle: "long" }),
});

/** `/tr/tools/kama-hesabi` becomes `kama-hesabi-2026-12-31.pdf`. */
export const getReportFilename = (path: string, date = new Date()) => {
  const slug = path.split("/").filter(Boolean).at(-1) ?? "torqyx";
  const [year, month, day] = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
  return `${slug}-${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}.pdf`;
};
