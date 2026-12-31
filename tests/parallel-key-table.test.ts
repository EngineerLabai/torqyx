import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import KeyTableContent from "@/components/reference/KeyTableContent";
import {
  PARALLEL_KEY_DEFINITIONS,
  PARALLEL_KEY_TABLE_DATA,
  calculateKeyCapacity,
  generateParallelKeyTable,
} from "@/data/parallel-key-table";
import { localePath, resolveInternalPath } from "@/utils/locale-path";
import * as fs from "fs";
import * as path from "path";

describe("DIN 6885-1 Parallel Key Reference Table", () => {
  it("covers all 26 standard shaft diameter ranges from 6 mm to 500 mm", () => {
    expect(PARALLEL_KEY_DEFINITIONS.length).toBe(26);
    expect(PARALLEL_KEY_DEFINITIONS[0].dMin).toBe(6);
    expect(PARALLEL_KEY_DEFINITIONS[0].dMax).toBe(8);
    expect(PARALLEL_KEY_DEFINITIONS[PARALLEL_KEY_DEFINITIONS.length - 1].dMax).toBe(500);

    // Verify contiguous shaft diameter spans
    for (let i = 0; i < PARALLEL_KEY_DEFINITIONS.length - 1; i++) {
      expect(PARALLEL_KEY_DEFINITIONS[i].dMax).toBe(PARALLEL_KEY_DEFINITIONS[i + 1].dMin);
    }
  });

  it("satisfies standard geometric and tolerance rules for all 26 steps", () => {
    for (const def of PARALLEL_KEY_DEFINITIONS) {
      expect(def.b).toBeGreaterThan(0);
      expect(def.h).toBeGreaterThan(0);
      expect(def.t1).toBeGreaterThan(0);
      expect(def.t2).toBeGreaterThan(0);

      // Crucial DIN 6885-1 geometric rule: t1 + t2 > h (radial clearance so top doesn't wedge)
      expect(def.t1 + def.t2).toBeGreaterThan(def.h);

      // Nominal diameter must lie within the range
      expect(def.dNominal).toBeGreaterThanOrEqual(def.dMin);
      expect(def.dNominal).toBeLessThanOrEqual(def.dMax);

      // Available standard lengths, in rising order (the 100 × 50 key has only four)
      expect(def.standardLengths.length).toBeGreaterThanOrEqual(4);
      expect([...def.standardLengths].sort((a, b) => a - b)).toEqual(def.standardLengths);
      expect(def.standardLengths).toContain(def.defaultLength);

      expect(def.tolDepth).toBeDefined();
      expect(def.cornerRadius).toMatch(/^\d\.\d{2}–\d\.\d{2}$/);
    }
  });

  it("computes every table entry deterministically with zero manual numbers", () => {
    const tableData = generateParallelKeyTable();
    expect(tableData.length).toBe(26);
    expect(tableData.length).toBe(PARALLEL_KEY_TABLE_DATA.length);

    for (const row of tableData) {
      const independentCapA = calculateKeyCapacity({
        shaftDiameter: row.dNominal,
        keyWidth: row.b,
        keyHeight: row.h,
        t1: row.t1,
        length: row.defaultLength,
        shape: "A",
        pemSteel: 100,
        pemCastIron: 60,
      });

      const independentCapB = calculateKeyCapacity({
        shaftDiameter: row.dNominal,
        keyWidth: row.b,
        keyHeight: row.h,
        t1: row.t1,
        length: row.defaultLength,
        shape: "B",
        pemSteel: 100,
        pemCastIron: 60,
      });

      // Loaded length: without the round ends, and at most 1.3 × shaft diameter
      expect(row.leffA).toBe(row.defaultLength - row.b);
      expect(row.leffB).toBeCloseTo(Math.min(row.defaultLength, 1.3 * row.dNominal), 6);
      expect(independentCapA.leff).toBe(row.leffA);
      expect(independentCapB.leff).toBe(row.leffB);

      // Torque values must match exactly
      expect(row.torqueSteelDefaultNm).toBe(independentCapA.torqueSteelNm);
      expect(row.torqueCastIronDefaultNm).toBe(independentCapA.torqueCastIronNm);

      // Material proportion check: pem 100 vs 60 -> ratio is exactly 100/60
      expect(row.torqueSteelDefaultNm).toBeCloseTo(row.torqueCastIronDefaultNm * (100 / 60), 1);

      // Verify prefilled calculator URLs
      const prefill = `#shaftDiameter=${row.dNominal}&keyLength=${row.defaultLength}&torque=${Math.floor(row.torqueSteelDefaultNm)}&applicationFactor=1`;
      expect(row.calculatorUrlTr).toBe(`/tr/tools/kama-hesabi${prefill}`);
      expect(row.calculatorUrlEn).toBe(`/en/tools/parallel-key-calculator${prefill}`);
    }
  });

  it("verifies physical calculation example: shaft 40 mm, key 12x8x56 Form A", () => {
    const cap = calculateKeyCapacity({
      shaftDiameter: 40,
      keyWidth: 12,
      keyHeight: 8,
      t1: 5,
      length: 56,
      shape: "A",
      pemSteel: 100,
      pemCastIron: 60,
    });

    expect(cap.leff).toBe(44);
    // T = (100 * (8 - 5) * 44 * 40) / 2000 = 264 N*m
    expect(cap.torqueSteelNm).toBe(264);
    // T_ci = (60 * (8 - 5) * 44 * 40) / 2000 = 158.4 N*m
    expect(cap.torqueCastIronNm).toBe(158.4);
    // Shear capacity: (148 * 12 * 44 * 40) / 2000 = 1562.88 N*m
    expect(cap.shearCapacityNm).toBe(1562.88);
    expect(cap.limitingFactorSteel).toBe("surface_pressure");
  });

  it("resolves localized routes correctly for TR and EN", () => {
    const internal = "/reference/kama-olculeri-ve-tolerans-tablosu";

    expect(localePath("tr", internal)).toBe("/tr/referans/kama-olculeri-ve-tolerans-tablosu");
    expect(localePath("en", internal)).toBe("/en/reference/parallel-key-size-and-tolerance-table");

    expect(resolveInternalPath("/referans/kama-olculeri-ve-tolerans-tablosu")).toBe(internal);
    expect(resolveInternalPath("/reference/parallel-key-size-and-tolerance-table")).toBe(internal);
  });

  it("explains the fits, the measured depths, and the torque in both languages", () => {
    const text = (locale: "tr" | "en") =>
      renderToStaticMarkup(createElement(KeyTableContent, { locale }))
        .replace(/<\/(?:p|li|td|th|h2)>/g, "\n")
        .replace(/<[^>]*>/g, "")
        .replace(/&#x27;/g, "'");
    const tr = text("tr");
    const en = text("en");

    for (const [content, decimal] of [
      [tr, ","],
      [en, "."],
    ] as const) {
      expect(content.split(/\s+/).length).toBeGreaterThanOrEqual(500);
      // DIN 6885-1: normal fit N9/JS9, tight fit P9/P9, sliding fit H9/D10
      expect(content).toMatch(/Normal\nN9\nJS9/);
      expect(content).toMatch(/(?:Sıkı|Tight)\nP9\nP9/);
      expect(content).toMatch(/(?:Kayar|Sliding)\nH9\nD10/);
      expect(content).toContain(`±0${decimal}0215`);
      expect(content).toContain(`43${decimal}3 mm`);
      expect(content).toContain("264 N·m");
      expect(content).toContain("312 N·m");
    }

    const html = renderToStaticMarkup(createElement(KeyTableContent, { locale: "tr" }));
    for (const href of [
      "/tr/tools/kama-hesabi",
      "/tr/guides/kama-tasarimi-101",
      "/tr/tools/shaft-torsion",
      "/tr/blog/mil-gobek-baglantisi-kamali-flansli-gecme-cakma",
    ]) {
      expect(html).toContain(`href="${href}"`);
    }
  });

  it("keeps the search titles of the page", () => {
    const pagePath = path.join(process.cwd(), "app/reference/kama-olculeri-ve-tolerans-tablosu/page.tsx");
    const pageSrc = fs.readFileSync(pagePath, "utf8");
    expect(pageSrc).toContain('"Paralel Kama ve Tolerans Tablosu (DIN 6885-1)"');
    expect(pageSrc).toContain('"Parallel Key Size & Tolerance Table (DIN 6885-1)"');
  });
});
