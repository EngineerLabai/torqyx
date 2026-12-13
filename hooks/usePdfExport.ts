"use client";

import { useCallback, useState } from "react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { useFeatureGate } from "@/hooks/useFeatureGate";
import type { ReportData } from "@/lib/pdf/types";
import { getMessages } from "@/utils/messages";

type UsePdfExportOptions = {
  toolId: string;
  onSuccess?: () => void;
  onError?: (error: string) => void;
};

type UsePdfExportResult = {
  exportPdf: (reportData: ReportData) => Promise<void>;
  isExporting: boolean;
  isPdfUnavailable: boolean;
  canExport: boolean;
};

export function usePdfExport({
  toolId,
  onSuccess,
  onError,
}: UsePdfExportOptions): UsePdfExportResult {
  const { locale } = useLocale();
  const pdfCopy = getMessages(locale).components.pdfReport;
  const [isExporting, setIsExporting] = useState(false);
  const { hasAccess: hasPdfAccess, isLoading: isCheckingPdfAccess } = useFeatureGate("pdf_export", {
    toolId,
  });

  const exportPdf = useCallback(
    async (reportData: ReportData) => {
      if (!hasPdfAccess) {
        onError?.(pdfCopy.exportUnavailable);
        return;
      }

      setIsExporting(true);

      try {
        const response = await fetch("/api/generate-pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            toolId,
            reportData,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || pdfCopy.exportFailed);
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${toolId}-report-${new Date().toISOString().split("T")[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        onSuccess?.();
      } catch (error) {
        console.error("PDF export error:", error);
        onError?.(error instanceof Error ? error.message : pdfCopy.unknownError);
      } finally {
        setIsExporting(false);
      }
    },
    [toolId, hasPdfAccess, onSuccess, onError, pdfCopy]
  );

  return {
    exportPdf,
    isExporting,
    isPdfUnavailable: !hasPdfAccess,
    canExport: hasPdfAccess && !isCheckingPdfAccess,
  };
}
