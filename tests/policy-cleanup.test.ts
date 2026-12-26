import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { PAID_PLANS_ENABLED } from "@/config/features";
import { INDEXING_CONFIG } from "@/config/indexing";
import {
  DETAILED_TOOL_DOCUMENTATION_COUNT,
  FORMULA_DISPLAY_TOOL_COUNT,
  VERIFIED_TEST_COUNT,
} from "@/config/metrics";
import {
  TOOL_LAST_UPDATED_BY_ID,
  TOOL_RELEASE_VERSION,
  TOOL_VERIFIED_AT,
  formatToolVersionBadge,
  getToolLastUpdated,
} from "@/data/tool-documentation";
import { toolCatalog } from "@/tools/_shared/catalog";
import { getMessages } from "@/utils/messages";

const notFoundMock = vi.fn(() => {
  throw new Error("NEXT_NOT_FOUND");
});

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  notFound: notFoundMock,
  permanentRedirect: vi.fn(),
}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: vi.fn(async () => "tr"),
}));

describe("IP-3 policy cleanup & consistency", () => {
  it("disables paid plan routes and excludes sales policy from indexing", async () => {
    expect(PAID_PLANS_ENABLED).toBe(false);
    expect(INDEXING_CONFIG.showSalesPolicy).toBe(false);

    const [{ default: PricingPage }, { default: PremiumPage }, { default: SalesPage }] = await Promise.all([
      import("@/app/pricing/page"),
      import("@/app/premium/page"),
      import("@/app/satis-iade-teslimat/page"),
    ]);

    await expect(PricingPage()).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(PremiumPage()).rejects.toThrow("NEXT_NOT_FOUND");
    await expect(SalesPage()).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFoundMock).toHaveBeenCalledTimes(3);
  });

  it("splits version badges cleanly between automated-tested and update-only tools", () => {
    expect(TOOL_RELEASE_VERSION).toBe("1.0");
    expect(TOOL_VERIFIED_AT).toBe("2026-12-06");
    expect(formatToolVersionBadge("tr", undefined, undefined, true)).toBe("v1.0 · Son doğrulama: 6 Aralık 2026");
    expect(formatToolVersionBadge("en", undefined, undefined, true)).toBe("v1.0 · Last verified: 6 Dec 2026");
    expect(formatToolVersionBadge("tr", undefined, undefined, false)).toBe("v1.0 · Son güncelleme: 6 Aralık 2026");
    expect(formatToolVersionBadge("en", undefined, undefined, false)).toBe("v1.0 · Last updated: 6 Dec 2026");

    expect(toolCatalog).toHaveLength(38);
    expect(FORMULA_DISPLAY_TOOL_COUNT).toBe(33);
    expect(DETAILED_TOOL_DOCUMENTATION_COUNT).toBe(6);

    const testedCount = toolCatalog.filter((tool) => tool.hasAutomatedTests).length;
    expect(testedCount).toBe(22);

    for (const tool of toolCatalog) {
      const expectedDate = getToolLastUpdated(tool.id);
      expect(tool.access).toBe("free");
      expect(tool.status).not.toBe("beta");
      expect(tool.version).toBe("1.0");
      expect(TOOL_LAST_UPDATED_BY_ID[tool.id]).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(tool.verifiedAt).toBe(expectedDate);
      expect(tool.lastUpdated).toBe(expectedDate);
    }

    for (const id of ["bolt-calculator", "bolt-database", "bearing-life", "shaft-torsion", "hydraulic-cylinder", "fillet-weld", "torque-power", "compressor-cc", "sanity-check", "tolerance-lab", "simple-stress", "bending-stress"]) {
      expect(getToolLastUpdated(id) >= "2026-12-06", id).toBe(true);
    }

    const inventoryMd = fs.readFileSync(
      path.join(process.cwd(), "docs", "audits", "tool-content-inventory.md"),
      "utf8",
    );
    for (const tool of toolCatalog) {
      expect(inventoryMd).toContain(`| \`${tool.id}\` |`);
    }

    const aboutSource = fs.readFileSync(path.join(process.cwd(), "app", "hakkinda", "page.tsx"), "utf8");
    const methodologySource = fs.readFileSync(path.join(process.cwd(), "app", "metodoloji", "page.tsx"), "utf8");
    const editorialSource = fs.readFileSync(path.join(process.cwd(), "app", "editoryal-politika", "page.tsx"), "utf8");

    expect(aboutSource).toContain("FORMULA_DISPLAY_TOOL_COUNT");
    expect(aboutSource).toContain("DETAILED_TOOL_DOCUMENTATION_COUNT");
    expect(methodologySource).toContain("FORMULA_DISPLAY_TOOL_COUNT");
    expect(methodologySource).toContain("DETAILED_TOOL_DOCUMENTATION_COUNT");
    expect(editorialSource).toContain("VERIFIED_TEST_COUNT");
    expect(VERIFIED_TEST_COUNT).toBeGreaterThan(0);
  });

  it("provides canonical ad support notice, 7-business-day SLA, and localized PDF UI copy", () => {
    const tr = getMessages("tr");
    const en = getMessages("en");

    expect(tr.common.adSupportNotice).toBe(
      "TORQYX ücretsizdir; giderleri reklam gelirleriyle karşılanır. Reklamlar hesaplama sonuçlarını etkilemez.",
    );
    expect(en.common.adSupportNotice).toBe(
      "TORQYX is free to use and supported by advertising. Ads never affect calculation results.",
    );
    expect(tr.common.responseTimeSla).toBe("en geç 7 iş günü");
    expect(en.common.responseTimeSla).toBe("within 7 business days");

    expect(en.components.pdfReport.previewTitle).toBe("PDF Report Preview");
    expect(en.components.pdfReport.footerNotice).not.toMatch(/[çğıöşüÇĞİÖŞÜ]/);
  });

  it("keeps the v1.0 changelog entry and lists newer entries above it in both locales", async () => {
    const { getChangelogEntries } = await import("@/utils/changelog");
    const [trEntries, enEntries] = await Promise.all([
      getChangelogEntries("tr"),
      getChangelogEntries("en"),
    ]);

    for (const entries of [trEntries, enEntries]) {
      expect(entries.find((entry) => entry.version === "1.0")?.date).toBe("2026-12-06");
      const dates = entries.map((entry) => entry.date);
      expect(dates).toEqual([...dates].sort().reverse());
    }
    expect(trEntries.map((entry) => entry.version)).toEqual(enEntries.map((entry) => entry.version));
  });
});
