import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import PdfExportButton from "@/components/pdf/PdfExportButton";
import { PAID_PLANS_ENABLED } from "@/config/features";
import { PLAN_DEFINITIONS, resolveEffectivePlanLimits } from "@/constants/plans";
import { buildBillingStatus } from "@/lib/billing";
import { createReportData, getReportFilename, withToday } from "@/lib/pdf/reportData";
import { buildToolReport } from "@/tools/_shared/report";
import { boltCalculatorTool } from "@/tools/bolt-calculator";
import { DEFAULT_INPUT } from "@/tools/bolt-calculator/logic";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");

vi.mock("server-only", () => ({}));
vi.mock("@/auth", () => ({
  auth: vi.fn(async () => null),
}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));

const boltReportData = (locale: "tr" | "en") => {
  const result = boltCalculatorTool.calculate({ ...DEFAULT_INPUT, locale });
  return createReportData({
    report: buildToolReport(boltCalculatorTool.report, DEFAULT_INPUT, result, locale),
    locale,
    toolName: locale === "tr" ? "Cıvata Ön Yük ve Sıkma Torku Hesaplayıcı" : "Bolt Torque Calculator",
    path: `/${locale}/tools/bolt-calculator`,
    assumptions: ["K_A"],
    references: [{ title: "ISO 898-1", note: "S_p" }],
  });
};

const postReport = async (body: unknown) => {
  const { POST } = await import("@/app/api/generate-pdf/route");
  return POST(
    new NextRequest("https://torqyx.com/api/generate-pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
};

describe("Public PDF export access when PAID_PLANS_ENABLED is false", () => {
  it("opens pdfExport gate for free/guest users without deleting paid plan definitions", () => {
    expect(PAID_PLANS_ENABLED).toBe(false);
    expect(PLAN_DEFINITIONS.free.limits.pdfExport).toBe(false);
    expect(PLAN_DEFINITIONS.extended.limits.pdfExport).toBe(true);

    expect(resolveEffectivePlanLimits(PLAN_DEFINITIONS.free, false).pdfExport).toBe(true);
    expect(resolveEffectivePlanLimits(PLAN_DEFINITIONS.free, true).pdfExport).toBe(false);

    const guestBilling = buildBillingStatus({
      authenticated: false,
      userId: null,
      tier: "FREE",
      trialStart: null,
      trialEnd: null,
    });
    expect(guestBilling.effectivePlan).toBe("free");
    expect(guestBilling.plan.limits.pdfExport).toBe(true);
  });

  it("renders enabled PdfExportButton for unauthenticated guests in TR and EN", () => {
    const reportData = boltReportData("tr");
    const Provider = LocaleProvider as unknown as ComponentType<{ initialLocale?: "tr" | "en" }>;
    const wrap = (locale: "tr" | "en", node: ReactNode) =>
      renderToStaticMarkup(createElement(Provider, { initialLocale: locale }, node));

    const trHtml = wrap("tr", createElement(PdfExportButton, { toolId: "bolt-calculator", reportData }));
    const enHtml = wrap("en", createElement(PdfExportButton, { toolId: "bolt-calculator", reportData }));

    expect(trHtml).toContain("PDF Rapor İndir");
    expect(trHtml).not.toContain('disabled=""');
    expect(enHtml).toContain("Download PDF Report");
    expect(enHtml).not.toContain('disabled=""');
  });

  it("generates a real PDF from POST /api/generate-pdf without authentication", async () => {
    for (const locale of ["tr", "en"] as const) {
      const res = await postReport(withToday(boltReportData(locale)));
      expect(res.status).toBe(200);
      expect(res.headers.get("Content-Type")).toBe("application/pdf");
      expect(res.headers.get("Content-Disposition")).toMatch(/filename="bolt-calculator-\d{4}-\d{2}-\d{2}\.pdf"/);
      const file = Buffer.from(await res.arrayBuffer()).toString("latin1");
      expect(file.startsWith("%PDF-")).toBe(true);
      // The built-in fonts of a PDF have no ğ, ş or ı: the report must bring its own.
      expect(file).toContain("/BaseFont /Inter");
      expect(file).toContain(locale === "tr" ? "/Lang (tr)" : "/Lang (en-US)");
    }
  });

  it("rejects payloads that are not a report of this site", async () => {
    const report = withToday(boltReportData("tr"));
    for (const broken of [{}, { ...report, path: "https://example.com" }, { ...report, locale: "de" }, { ...report, inputs: "x" }]) {
      expect((await postReport(broken)).status).toBe(400);
    }
  });

  it("names the file after the address of the calculator", () => {
    expect(getReportFilename("/tr/tools/kama-hesabi", new Date(2026, 11, 31))).toBe("kama-hesabi-2026-12-31.pdf");
  });

  it("discloses server-side PDF report processing in Privacy Policy (TR/EN)", async () => {
    const { default: PrivacyPage } = await import("@/app/gizlilik/page");

    const Provider = LocaleProvider as unknown as ComponentType<{ initialLocale?: "tr" | "en" }>;

    localeMock.mockResolvedValue("tr");
    const trPrivacyPage = await PrivacyPage();
    const trHtml = renderToStaticMarkup(
      createElement(Provider, { initialLocale: "tr" }, trPrivacyPage),
    );
    expect(trHtml).toContain("/api/generate-pdf");

    localeMock.mockResolvedValue("en");
    const enPrivacyPage = await PrivacyPage();
    const enHtml = renderToStaticMarkup(
      createElement(Provider, { initialLocale: "en" }, enPrivacyPage),
    );
    expect(enHtml).toContain("/api/generate-pdf");
  });
});
