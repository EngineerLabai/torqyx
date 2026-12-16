import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { UnitSystemProvider } from "@/contexts/UnitSystemContext";
import ToolPage from "@/components/tools/ToolPage";
import GenericToolPage from "@/components/tools/GenericToolPage";
import { boltCalculatorTool } from "@/tools/bolt-calculator";
import type { ToolDefinition } from "@/tools/_shared/types";

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/tr/tools/bolt-calculator",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn() }),
}));
vi.mock("@/auth", () => ({
  auth: vi.fn(async () => null),
}));
vi.mock("@/hooks/useAnalytics", () => ({
  useAnalytics: () => ({ track: vi.fn() }),
}));
vi.mock("@/components/auth/AuthProvider", () => ({
  useAuth: () => ({ user: null, isLoading: false, refreshUser: vi.fn() }),
}));
vi.mock("@/components/i18n/LanguageSwitcher", () => ({
  default: () => null,
}));
vi.mock("@/components/layout/SiteShell", () => ({
  default: ({ children }: { children: ReactNode }) => createElement("div", null, children),
}));

describe("Tool page PDF button visibility outside folded panel", () => {
  const renderWithProviders = (locale: "tr" | "en", node: ReactNode) => {
    const LocaleWrapper = LocaleProvider as unknown as ComponentType<{
      initialLocale?: "tr" | "en";
      children?: ReactNode;
    }>;
    const UnitWrapper = UnitSystemProvider as unknown as ComponentType<{
      defaultSystem?: "SI" | "Imperial" | "Mixed";
      children?: ReactNode;
    }>;
    return renderToStaticMarkup(
      createElement(
        LocaleWrapper,
        { initialLocale: locale },
        createElement(UnitWrapper, { defaultSystem: "SI" }, node),
      ),
    );
  };

  it("renders Download PDF Report button directly below bolt-calculator results while advanced panel is collapsed", () => {
    const typedBolt = boltCalculatorTool as unknown as ToolDefinition<
      Record<string, unknown>,
      Record<string, unknown>
    >;

    const trHtml = renderWithProviders("tr", createElement(ToolPage, { tool: typedBolt }));
    const enHtml = renderWithProviders("en", createElement(ToolPage, { tool: typedBolt }));

    expect(trHtml).toContain('data-testid="tool-result-pdf-actions"');
    expect(trHtml).toContain("PDF Rapor İndir");
    expect(trHtml).toContain("İleri seçenekleri aç");

    expect(enHtml).toContain('data-testid="tool-result-pdf-actions"');
    expect(enHtml).toContain("Download PDF Report");
    expect(enHtml).toContain("Open advanced tools");

    const pdfIndexTr = trHtml.indexOf("PDF Rapor İndir");
    const advancedCtaIndexTr = trHtml.indexOf("İleri seçenekleri aç");
    expect(pdfIndexTr).toBeGreaterThan(-1);
    expect(advancedCtaIndexTr).toBeGreaterThan(pdfIndexTr);
  });

  it("renders disabled PDF button in DOM on ToolPage even when initial input fails validation", () => {
    const invalidBolt = {
      ...boltCalculatorTool,
      initialInput: {
        ...boltCalculatorTool.initialInput,
        d: "0",
      },
    } as unknown as ToolDefinition<Record<string, unknown>, Record<string, unknown>>;

    const trHtml = renderWithProviders("tr", createElement(ToolPage, { tool: invalidBolt }));
    expect(trHtml).toContain('data-testid="tool-result-pdf-actions"');
    expect(trHtml).toContain("PDF Rapor İndir");
    const actionsSection = trHtml.slice(trHtml.indexOf('data-testid="tool-result-pdf-actions"'));
    expect(actionsSection).toContain("disabled");
  });

  it("renders PDF button directly in DOM on GenericToolPage", () => {
    const trHtml = renderWithProviders(
      "tr",
      createElement(GenericToolPage, { toolId: "torque-power" }),
    );
    expect(trHtml).toContain('data-testid="tool-result-pdf-actions"');
    expect(trHtml).toContain("PDF Rapor İndir");
  });
});
