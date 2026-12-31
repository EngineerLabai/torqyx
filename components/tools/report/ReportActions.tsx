"use client";

import Link from "next/link";
import PdfExportButton from "@/components/pdf/PdfExportButton";
import type { ReportData } from "@/lib/pdf/types";

type ReportActionsProps = {
  printLabel: string;
  backLabel: string;
  toolHref: string;
  toolId: string;
  reportData: ReportData | null;
};

const SECONDARY =
  "inline-flex h-9 items-center rounded-md border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 transition hover:border-slate-400";

export default function ReportActions({ printLabel, backLabel, toolHref, toolId, reportData }: ReportActionsProps) {
  return (
    <div className="no-print flex flex-wrap items-center gap-3 print:hidden">
      {reportData ? <PdfExportButton toolId={toolId} reportData={reportData} /> : null}
      <button type="button" onClick={() => window.print()} className={SECONDARY}>
        {printLabel}
      </button>
      <Link href={toolHref} className={SECONDARY}>
        {backLabel}
      </Link>
    </div>
  );
}
