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
  disabled?: boolean;
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "sm" | "lg";
  className?: string;
}

export default function PdfExportButton({
  toolId,
  reportData,
  disabled = false,
  variant = "outline",
  size = "default",
  className,
}: PdfExportButtonProps) {
  const { locale } = useLocale();
  const pdfCopy = getMessages(locale).components.pdfReport;
  const { exportPdf, isExporting, isPdfUnavailable, canExport } = usePdfExport({
    toolId,
    onSuccess: () => {
      alert(pdfCopy.exportSuccess);
    },
    onError: (error) => {
      alert(`${pdfCopy.exportErrorPrefix}: ${error}`);
    },
  });

  const handleExport = () => {
    if (!reportData) return;
    exportPdf(reportData);
  };

  if (isPdfUnavailable) {
    return null;
  }

  return (
    <Button
      variant={variant}
      size={size}
      onClick={handleExport}
      disabled={disabled || !reportData || isExporting || !canExport}
      className={className}
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      ) : (
        <FileText className="w-4 h-4 mr-2" />
      )}
      {isExporting ? pdfCopy.preparingButton : pdfCopy.downloadButton}
    </Button>
  );
}
