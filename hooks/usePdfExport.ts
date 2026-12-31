"use client";

import { useCallback, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { useFeatureGate } from "@/hooks/useFeatureGate";
import { getReportFilename, withToday } from "@/lib/pdf/reportData";
import type { ReportData } from "@/lib/pdf/types";
import { getMessages } from "@/utils/messages";

export function usePdfExport(toolId: string) {
  const { locale } = useLocale();
  const { exportFailed } = getMessages(locale).components.pdfReport;
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState("");
  const { hasAccess, isLoading } = useFeatureGate("pdf_export", { toolId });

  const exportPdf = useCallback(
    async (reportData: ReportData) => {
      setIsExporting(true);
      setError("");
      try {
        const response = await fetch("/api/generate-pdf", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(withToday(reportData)),
        });
        if (!response.ok) throw new Error(`PDF request failed: ${response.status}`);

        const url = window.URL.createObjectURL(await response.blob());
        const link = document.createElement("a");
        link.href = url;
        link.download = getReportFilename(reportData.path);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      } catch (cause) {
        console.error("PDF export error:", cause);
        setError(exportFailed);
      } finally {
        setIsExporting(false);
      }
    },
    [exportFailed],
  );

  return { exportPdf, isExporting, error, isAvailable: hasAccess, canExport: hasAccess && !isLoading };
}
