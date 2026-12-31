"use client";

import { FileText, Loader2 } from "lucide-react";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { Button } from "@/components/ui/button";
import { usePdfExport } from "@/hooks/usePdfExport";
import type { ReportData } from "@/lib/pdf/types";
import { getMessages } from "@/utils/messages";

interface PdfExportButtonProps {
  toolId: string;
  reportData: ReportData | null;
}

export default function PdfExportButton({ toolId, reportData }: PdfExportButtonProps) {
  const { locale } = useLocale();
  const pdfCopy = getMessages(locale).components.pdfReport;
  const { exportPdf, isExporting, error, isAvailable, canExport } = usePdfExport(toolId);

  if (!isAvailable) return null;

  return (
    <>
      <Button
        size="sm"
        variant="outline"
        onClick={() => {
          if (reportData) void exportPdf(reportData);
        }}
        disabled={!reportData || isExporting || !canExport}
      >
        {isExporting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FileText className="mr-2 h-4 w-4" />}
        {isExporting ? pdfCopy.preparingButton : pdfCopy.downloadButton}
      </Button>
      {error ? (
        <p role="alert" className="text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </>
  );
}
