import { describe, expect, it, vi } from "vitest";
import { localePath, resolveInternalPath } from "@/utils/locale-path";
import materialsData from "@/data/reference/materials.json";
import threadsData from "@/data/reference/threads.json";

vi.mock("server-only", () => ({}));

describe("indexable HTML reference tables", () => {
  it("resolves TR and EN routes cleanly for all three new reference tables", () => {
    const cases = [
      {
        internal: "/reference/celik-mekanik-ozellikleri-tablosu",
        tr: "/tr/referans/celik-mekanik-ozellikleri-tablosu",
        en: "/en/reference/steel-mechanical-properties-table",
      },
      {
        internal: "/reference/metrik-dis-olculeri-tablosu",
        tr: "/tr/referans/metrik-dis-olculeri-tablosu",
        en: "/en/reference/metric-thread-dimensions-table",
      },
      {
        internal: "/reference/iso-vg-viskozite-siniflari-tablosu",
        tr: "/tr/referans/iso-vg-viskozite-siniflari-tablosu",
        en: "/en/reference/iso-vg-viscosity-grades-table",
      },
    ];

    for (const c of cases) {
      expect(localePath("tr", c.internal)).toBe(c.tr);
      expect(localePath("en", c.internal)).toBe(c.en);
      expect(resolveInternalPath(c.tr)).toBe(c.internal);
      expect(resolveInternalPath(c.en)).toBe(c.internal);
    }
  });

  it("backs steel and metric thread tables with non-empty verified datasets", () => {
    expect(materialsData.rows.some((r) => r.material === "S235")).toBe(true);
    expect(materialsData.rows.some((r) => r.material === "42CrMo4")).toBe(true);
    expect(threadsData.rows.some((r) => r.size === "M12" && r.stressArea === 84.3)).toBe(true);
    expect(threadsData.rows.length).toBeGreaterThanOrEqual(12);
  });

  it("publishes localized URLs for the new reference tables in sitemap", async () => {
    const { buildSitemapEntries } = await import("@/lib/sitemap-entries");
    const entries = await buildSitemapEntries();
    const paths = new Set(entries.map((entry) => new URL(entry.url).pathname));

    expect(paths.has("/tr/referans/celik-mekanik-ozellikleri-tablosu")).toBe(true);
    expect(paths.has("/en/reference/steel-mechanical-properties-table")).toBe(true);
    expect(paths.has("/tr/referans/metrik-dis-olculeri-tablosu")).toBe(true);
    expect(paths.has("/en/reference/metric-thread-dimensions-table")).toBe(true);
    expect(paths.has("/tr/referans/iso-vg-viskozite-siniflari-tablosu")).toBe(true);
    expect(paths.has("/en/reference/iso-vg-viscosity-grades-table")).toBe(true);
  }, 30000);
});
