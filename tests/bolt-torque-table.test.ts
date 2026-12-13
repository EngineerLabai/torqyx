import { describe, expect, it } from "vitest";
import {
  BOLT_PROPERTY_CLASSES,
  BOLT_THREAD_DEFINITIONS,
  BOLT_TORQUE_TABLE_DATA,
  DEFAULT_PRELOAD_FACTOR_STR,
  generateBoltTorqueTable,
} from "@/data/bolt-torque-table";
import { calculateBolt } from "@/tools/bolt-calculator/logic";
import { localePath, resolveInternalPath } from "@/utils/locale-path";
import * as fs from "fs";
import * as path from "path";

describe("Bolt Tightening Torque Table (M3 - M36)", () => {
  it("covers all standard metric diameters from M3 to M36", () => {
    const sizes = BOLT_THREAD_DEFINITIONS.map((def) => def.size);
    const expectedSizes = [
      "M3",
      "M4",
      "M5",
      "M6",
      "M8",
      "M10",
      "M12",
      "M14",
      "M16",
      "M18",
      "M20",
      "M22",
      "M24",
      "M27",
      "M30",
      "M36",
    ];

    expect(sizes).toEqual(expectedSizes);
  });

  it("defines both coarse and fine pitches for every diameter", () => {
    for (const def of BOLT_THREAD_DEFINITIONS) {
      expect(def.coarsePitch).toBeGreaterThan(0);
      expect(def.finePitches.length).toBeGreaterThanOrEqual(1);
      for (const finePitch of def.finePitches) {
        expect(finePitch).toBeLessThan(def.coarsePitch);
      }
    }
  });

  it("includes property classes 8.8, 10.9, and 12.9", () => {
    expect(BOLT_PROPERTY_CLASSES).toEqual(["8.8", "10.9", "12.9"]);
  });

  it("computes every single table entry directly from calculateBolt (zero manual numbers)", () => {
    const tableData = generateBoltTorqueTable();
    expect(tableData.length).toBeGreaterThan(50);
    expect(tableData.length).toBe(BOLT_TORQUE_TABLE_DATA.length);

    for (const row of tableData) {
      const independentUncoated = calculateBolt({
        presetId: "custom",
        d: String(row.d),
        P: String(row.pitch),
        grade: row.grade,
        preloadFactor: DEFAULT_PRELOAD_FACTOR_STR,
        nutFactorPreset: "uncoated",
      });

      const independentStandard = calculateBolt({
        presetId: "custom",
        d: String(row.d),
        P: String(row.pitch),
        grade: row.grade,
        preloadFactor: DEFAULT_PRELOAD_FACTOR_STR,
        nutFactorPreset: "unknown",
      });

      const independentLubricated = calculateBolt({
        presetId: "custom",
        d: String(row.d),
        P: String(row.pitch),
        grade: row.grade,
        preloadFactor: DEFAULT_PRELOAD_FACTOR_STR,
        nutFactorPreset: "lubricated",
      });

      expect(independentUncoated.error).toBeUndefined();
      expect(independentStandard.error).toBeUndefined();
      expect(independentLubricated.error).toBeUndefined();

      // Tensile stress area As must match calculateBolt exactly
      expect(row.As).toBe(independentStandard.As);

      // Preload Fv must match calculateBolt exactly (75% proof stress)
      expect(row.Fv).toBe(independentStandard.Fv);

      // Proof strength and nominal yield strength must match calculateBolt exactly
      expect(row.proofStrength).toBe(independentStandard.proofStrength);
      expect(row.yieldStrength).toBe(independentStandard.yieldStrength);

      // Nut-factor torques must match calculateBolt exactly
      expect(row.torqueUncoated).toBe(independentUncoated.torque);
      expect(row.torqueStandard).toBe(independentStandard.torque);
      expect(row.torqueLubricated).toBe(independentLubricated.torque);

      // Verify exact ratios: K=0.30 / K=0.20 = 1.5 and K=0.18 / K=0.20 = 0.9
      expect(row.torqueUncoated).toBeCloseTo(row.torqueStandard * 1.5, 4);
      expect(row.torqueLubricated).toBeCloseTo(row.torqueStandard * 0.9, 4);

      // Verify prefilled calculator URLs
      expect(row.calculatorUrlTr).toContain(`/tr/tools/bolt-calculator?presetId=custom&d=${row.d}&P=${row.pitch}&grade=${row.grade}`);
      expect(row.calculatorUrlEn).toContain(`/en/tools/bolt-calculator?presetId=custom&d=${row.d}&P=${row.pitch}&grade=${row.grade}`);
    }
  });

  it("verifies physical mechanics: higher grade yields higher preload and torque for identical size", () => {
    const m12Coarse88 = BOLT_TORQUE_TABLE_DATA.find((r) => r.size === "M12" && r.pitchType === "coarse" && r.grade === "8.8")!;
    const m12Coarse109 = BOLT_TORQUE_TABLE_DATA.find((r) => r.size === "M12" && r.pitchType === "coarse" && r.grade === "10.9")!;
    const m12Coarse129 = BOLT_TORQUE_TABLE_DATA.find((r) => r.size === "M12" && r.pitchType === "coarse" && r.grade === "12.9")!;

    expect(m12Coarse88).toBeDefined();
    expect(m12Coarse109).toBeDefined();
    expect(m12Coarse129).toBeDefined();

    expect(m12Coarse109.Fv).toBeGreaterThan(m12Coarse88.Fv);
    expect(m12Coarse129.Fv).toBeGreaterThan(m12Coarse109.Fv);

    expect(m12Coarse109.torqueUncoated).toBeGreaterThan(m12Coarse88.torqueUncoated);
    expect(m12Coarse129.torqueUncoated).toBeGreaterThan(m12Coarse109.torqueUncoated);

    expect(m12Coarse109.torqueStandard).toBeGreaterThan(m12Coarse88.torqueStandard);
    expect(m12Coarse129.torqueStandard).toBeGreaterThan(m12Coarse109.torqueStandard);

    expect(m12Coarse109.torqueLubricated).toBeGreaterThan(m12Coarse88.torqueLubricated);
    expect(m12Coarse129.torqueLubricated).toBeGreaterThan(m12Coarse109.torqueLubricated);
  });

  it("verifies fine pitch stress area As is greater than coarse pitch for same nominal diameter", () => {
    const m16Coarse = BOLT_TORQUE_TABLE_DATA.find((r) => r.size === "M16" && r.pitchType === "coarse" && r.grade === "8.8")!;
    const m16Fine = BOLT_TORQUE_TABLE_DATA.find((r) => r.size === "M16" && r.pitchType === "fine" && r.grade === "8.8")!;

    expect(m16Fine.As).toBeGreaterThan(m16Coarse.As);
    expect(m16Fine.Fv).toBeGreaterThan(m16Coarse.Fv);
  });

  it("resolves localized routes correctly for TR and EN", () => {
    const internal = "/reference/civata-sikma-torku-tablosu";

    expect(localePath("tr", internal)).toBe("/tr/referans/civata-sikma-torku-tablosu");
    expect(localePath("en", internal)).toBe("/en/reference/bolt-tightening-torque-table");

    expect(resolveInternalPath("/referans/civata-sikma-torku-tablosu")).toBe(internal);
    expect(resolveInternalPath("/reference/bolt-tightening-torque-table")).toBe(internal);
  });

  it("provides 500+ words technical explanation with worked example and pitfalls in TR and EN", () => {
    const contentFilePath = path.join(process.cwd(), "components/reference/BoltTorqueContent.tsx");
    const fileContent = fs.readFileSync(contentFilePath, "utf8");

    // Extract TR and EN blocks roughly
    const trIndex = fileContent.indexOf('if (locale === "tr")');
    const enIndex = fileContent.indexOf("// English version");

    const trBlock = fileContent.slice(trIndex, enIndex);
    const enBlock = fileContent.slice(enIndex);

    // Strip HTML/JSX tags
    const trText = trBlock.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
    const enText = enBlock.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");

    const trWords = trText.split(" ").filter((w) => w.length > 1).length;
    const enWords = enText.split(" ").filter((w) => w.length > 1).length;

    expect(trWords).toBeGreaterThanOrEqual(500);
    expect(enWords).toBeGreaterThanOrEqual(500);

    // Verify worked example (M12 8.8 at c=0.75, Sp=580 MPa)
    expect(fileContent).toContain("84.27");
    expect(fileContent).toContain("36.66");
    expect(fileContent).toContain("131.96");
    expect(fileContent).toContain("87.98");
    expect(fileContent).toContain("79.18");

    // Verify pitfalls
    expect(fileContent).toContain("Pitfall");
    expect(fileContent).toContain("Hata");

    // Verify internal links to tools, blogs, and guides
    expect(fileContent).toContain("/tools/bolt-calculator");
    expect(fileContent).toContain("/blog/civata-on-yuku-vdi-2230");
    expect(fileContent).toContain("/blog/tork-katsayisi-k-faktoru-nedir");
    expect(fileContent).toContain("/blog/civata-mukavemet-siniflari-8-8-10-9-12-9");
    expect(fileContent).toContain("/guides/civata-basi-sekilleri-ve-turleri");
  });
});
