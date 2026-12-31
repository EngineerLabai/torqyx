import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { PAID_PLANS_ENABLED } from "@/config/features";
import { generatePdfReport } from "@/lib/pdf/generatePdfReport";
import { getReportFilename } from "@/lib/pdf/reportData";
import type { DatedReport } from "@/lib/pdf/types";
import { apiError, zodIssueDetails } from "@/utils/api-response";

export const runtime = "nodejs";

const text = (max: number) => z.string().trim().max(max);
const requiredText = (max: number) => text(max).min(1);

const rowSchema = z.object({ key: requiredText(60), label: requiredText(160), value: requiredText(240), unit: text(48) });

const reportDataSchema = z.object({
  locale: z.enum(["tr", "en"]),
  toolName: requiredText(160),
  path: z.string().regex(/^\/(?:tr|en)(?:\/[a-z0-9_-]+){1,6}$/).max(200),
  date: requiredText(40),
  inputs: z.array(rowSchema).max(60),
  results: z.array(rowSchema).max(60),
  steps: z.array(z.object({ label: requiredText(160), text: requiredText(600) })).max(40),
  formulas: z.array(requiredText(600)).max(40),
  assumptions: z.array(requiredText(600)).max(40),
  references: z.array(requiredText(400)).max(40),
}) satisfies z.ZodType<DatedReport>;

const billingStatusSchema = z.object({
  effectivePlan: z.string(),
});

export async function POST(request: NextRequest) {
  try {
    if (PAID_PLANS_ENABLED) {
      const session = await auth();
      if (!session?.user?.id) {
        return apiError("unauthorized", 401);
      }

      const billingResponse = await fetch(`${request.nextUrl.origin}/api/billing/status`, {
        headers: {
          cookie: request.headers.get("cookie") || "",
        },
      });

      if (!billingResponse.ok) {
        return apiError("billing_check_failed", 500);
      }

      const billingStatus = billingStatusSchema.safeParse(await billingResponse.json());
      if (!billingStatus.success) {
        return apiError("billing_check_failed", 500);
      }

      if (billingStatus.data.effectivePlan === "free") {
        return apiError("pdf_export_unavailable", 403);
      }
    }

    let rawPayload: unknown;
    try {
      rawPayload = await request.json();
    } catch {
      return apiError("invalid_json", 400);
    }

    const parsed = reportDataSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return apiError("invalid_payload", 400, {
        details: zodIssueDetails(parsed.error),
      });
    }

    const pdfBytes = new Uint8Array(await generatePdfReport(parsed.data));

    return new NextResponse(pdfBytes, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${getReportFilename(parsed.data.path)}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("PDF generation error:", error);
    return apiError("pdf_generation_failed", 500);
  }
}
