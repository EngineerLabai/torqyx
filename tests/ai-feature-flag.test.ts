import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AI_FEATURES_ENABLED } from "@/config/features";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");
const fetchSpy = vi.fn();
const authMock = vi.fn();
const prismaUserFindUniqueMock = vi.fn();
const prismaFeedbackCreateMock = vi.fn();
const geminiGenerateMock = vi.fn();
const groqGenerateMock = vi.fn();

vi.mock("server-only", () => ({}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));
vi.mock("@/auth", () => ({
  auth: authMock,
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    user: { findUnique: prismaUserFindUniqueMock },
    aiExplainFeedback: { create: prismaFeedbackCreateMock },
  },
}));
vi.mock("@/src/lib/ai/providers/gemini", () => ({
  geminiToolSummaryProvider: {
    id: "gemini",
    generateToolSummary: geminiGenerateMock,
  },
}));
vi.mock("@/src/lib/ai/providers/groq", () => ({
  groqToolSummaryProvider: {
    id: "groq",
    generateToolSummary: groqGenerateMock,
  },
}));
vi.mock("@vercel/speed-insights/next", () => ({
  SpeedInsights: () => createElement("span", { "data-testid": "speed-insights-mock" }),
}));

describe("AI feature flag & SpeedInsights consent gating", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal("fetch", fetchSpy);
    localeMock.mockResolvedValue("tr");
  });

  it("keeps AI_FEATURES_ENABLED disabled by default", () => {
    expect(AI_FEATURES_ENABLED).toBe(false);
  });

  it("returns 404 from all /api/ai/* endpoints and never calls providers when flag is off", async () => {
    const [{ POST: explainPost }, { POST: summaryPost }, { POST: feedbackPost }] = await Promise.all([
      import("@/app/api/ai/explain-result/route"),
      import("@/app/api/ai/tool-summary/route"),
      import("@/app/api/ai/explain-feedback/route"),
    ]);

    const explainRes = await explainPost(
      new Request("https://torqyx.com/api/ai/explain-result", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale: "tr", toolId: "bolt-calculator", toolName: "Bolt", inputs: {}, outputs: {} }),
      }),
    );
    expect(explainRes.status).toBe(404);

    const summaryRes = await summaryPost(
      new NextRequest("https://torqyx.com/api/ai/tool-summary", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ locale: "tr", toolId: "bolt-calculator", toolName: "Bolt", inputs: {}, outputs: {} }),
      }),
    );
    expect(summaryRes.status).toBe(404);

    const feedbackRes = await feedbackPost(
      new Request("https://torqyx.com/api/ai/explain-feedback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ toolId: "bolt-calculator", feedbackType: "up" }),
      }),
    );
    expect(feedbackRes.status).toBe(404);

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(authMock).not.toHaveBeenCalled();
    expect(prismaUserFindUniqueMock).not.toHaveBeenCalled();
    expect(prismaFeedbackCreateMock).not.toHaveBeenCalled();
    expect(geminiGenerateMock).not.toHaveBeenCalled();
    expect(groqGenerateMock).not.toHaveBeenCalled();
  });

  it("renders null from ExplainResultPanel and AISummaryPanel when AI flag is off", async () => {
    const [{ default: ExplainResultPanel }, { default: AISummaryPanel }] = await Promise.all([
      import("@/src/components/ai/ExplainResultPanel"),
      import("@/src/components/ai/AISummaryPanel"),
    ]);

    const explainHtml = renderToStaticMarkup(
      createElement(ExplainResultPanel, {
        locale: "tr",
        toolId: "bolt-calculator",
        toolName: "Bolt",
        inputs: {},
        outputs: {},
      }),
    );
    const summaryHtml = renderToStaticMarkup(
      createElement(AISummaryPanel, {
        locale: "tr",
        toolId: "bolt-calculator",
        toolName: "Bolt",
        inputs: {},
        outputs: {},
      }),
    );

    expect(explainHtml).toBe("");
    expect(summaryHtml).toBe("");
  });

  it("omits AI providers and AI feedback wording from Privacy Policy while flag is off", async () => {
    const [{ default: PrivacyPolicyPage }, { LocaleProvider }] = await Promise.all([
      import("@/app/gizlilik/page"),
      import("@/components/i18n/LocaleProvider"),
    ]);

    const LocaleWrapper = LocaleProvider as ComponentType<{
      initialLocale: "tr" | "en";
      children?: ReactNode;
    }>;

    localeMock.mockResolvedValue("tr");
    const trHtml = renderToStaticMarkup(
      createElement(LocaleWrapper, { initialLocale: "tr" }, await PrivacyPolicyPage()),
    );
    expect(trHtml).not.toContain("OpenAI");
    expect(trHtml).not.toContain("Google Gemini");
    expect(trHtml).not.toContain("Groq");
    expect(trHtml).not.toContain("/api/ai/");
    expect(trHtml).not.toContain("yapay zekâ");
    expect(trHtml).not.toContain("doğrulanmamıştır");
    expect(trHtml).toContain("Speed Insights analitik çerez rızasından sonra yüklenir");

    localeMock.mockResolvedValue("en");
    const enHtml = renderToStaticMarkup(
      createElement(LocaleWrapper, { initialLocale: "en" }, await PrivacyPolicyPage()),
    );
    expect(enHtml).not.toContain("OpenAI");
    expect(enHtml).not.toContain("Google Gemini");
    expect(enHtml).not.toContain("Groq");
    expect(enHtml).not.toContain("/api/ai/");
    expect(enHtml).not.toContain("AI explanation feedback");
    expect(enHtml).not.toContain("not confirmed");
    expect(enHtml).toContain("Speed Insights loads in production only after analytics cookie consent is granted");
  });

  it("gates Vercel Speed Insights behind analytics consent", async () => {
    const { default: ConsentGatedSpeedInsights } = await import(
      "@/components/monitoring/ConsentGatedSpeedInsights"
    );

    const ssrHtml = renderToStaticMarkup(createElement(ConsentGatedSpeedInsights));
    expect(ssrHtml).toBe("");
  });
});
