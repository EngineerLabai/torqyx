import type { ToolReport } from "@/tools/_shared/report";
import type { Locale } from "@/utils/locale";

/** What the browser sends to `/api/generate-pdf`: texts and numbers are already written in the page language. */
export type ReportData = ToolReport & {
  locale: Locale;
  toolName: string;
  /** Path of the calculator, for the link in the report: `/tr/tools/kama-hesabi`. */
  path: string;
  formulas: string[];
  assumptions: string[];
  references: string[];
};

/** The date is added when the button is pressed, so it is right in the visitor's time zone. */
export type DatedReport = ReportData & { date: string };
