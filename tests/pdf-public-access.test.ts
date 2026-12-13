import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import PdfExportButton from "@/components/pdf/PdfExportButton";
import { PAID_PLANS_ENABLED } from "@/config/features";
import { PLAN_DEFINITIONS, resolveEffectivePlanLimits } from "@/constants/plans";
import { buildBillingStatus } from "@/lib/billing";
import { getToolPdfConverter } from "@/lib/pdf/reportConverters";
import { calculateBolt, DEFAULT_INPUT } from "@/tools/bolt-calculator/logic";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");

vi.mock("server-only", () => ({}));
vi.mock("@/auth", () => ({
  auth: vi.fn(async () => null),
}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));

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
    const boltResult = calculateBolt(DEFAULT_INPUT);
    const reportData = getToolPdfConverter("bolt-calculator")(
      DEFAULT_INPUT,
      boltResult,
      "bolt-calculator",
      "Bolt Calculator",
      "SI",
    );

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

  it("generates a real PDF buffer from POST /api/generate-pdf without authentication", async () => {
    const { POST } = await import("@/app/api/generate-pdf/route");
    const boltResult = calculateBolt(DEFAULT_INPUT);
    const reportData = getToolPdfConverter("bolt-calculator")(
      DEFAULT_INPUT,
      boltResult,
      "bolt-calculator",
      "Cıvata Tork ve Ön Yük Hesaplayıcı",
      "SI",
    );

    const req = new NextRequest("https://torqyx.com/api/generate-pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ toolId: "bolt-calculator", reportData }),
    });

    const res = await POST(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("application/pdf");
    const bytes = new Uint8Array(await res.arrayBuffer());
    expect(bytes.byteLength).toBeGreaterThan(500);
    expect(Buffer.from(bytes.slice(0, 5)).toString("ascii")).toBe("%PDF-");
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
