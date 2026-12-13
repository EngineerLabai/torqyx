import { describe, expect, it } from "vitest";
import {
  calculateBolt,
  calculateTorqueFromNutFactor,
  DEFAULT_INPUT,
  getProofStrength,
  getTorqueFactor,
} from "@/tools/bolt-calculator/logic";
import {
  DEFAULT_NUT_FACTOR_PRESET,
  DEFAULT_PRELOAD_FACTOR_VALUE,
  getIsoNominalYieldStrength,
  getIsoTensileStrength,
  getIsoYieldStrength,
  NUT_FACTOR_PRESETS,
} from "@/data/bolt-torque-policy";
import boltGradesTable from "@/data/standards/bolt-grades.json";

describe("bolt preload and tightening torque", () => {
  it("verifies the stated T = K F d example", () => {
    expect(calculateTorqueFromNutFactor({ nutFactor: 0.2, preloadN: 25_000, nominalDiameterM: 0.01 })).toBeCloseTo(50, 12);
  });

  it("uses c = 0.75 and unknown (K = 0.20) as defaults on M8 8.8", () => {
    expect(DEFAULT_INPUT.preloadFactor).toBe("0.75");
    expect(DEFAULT_INPUT.nutFactorPreset).toBe("unknown");
    expect(getTorqueFactor("unknown")).toBe(0.2);

    const result = calculateBolt(DEFAULT_INPUT);
    expect(result.error).toBeUndefined();
    expect(result.As).toBeCloseTo(36.61, 2);
    expect(result.proofStrength).toBe(580);
    expect(result.preloadFactor).toBe(0.75);
    expect(result.Fv).toBeCloseTo(15.92, 2);
    expect(result.torqueFactor).toBe(0.2);
    expect(result.torque).toBeCloseTo(25.5, 1);
  });

  it("matches hand calculation for M12 10.9 at c = 0.75 and c = 0.90 (K = 0.20)", () => {
    const reusable = calculateBolt({
      presetId: "M12",
      d: "12",
      P: "1.75",
      grade: "10.9",
      preloadFactor: "0.75",
      nutFactorPreset: "zinc",
    });
    expect(reusable.error).toBeUndefined();
    expect(reusable.As).toBeCloseTo(84.27, 2);
    expect(reusable.proofStrength).toBe(830);
    expect(reusable.proofLoad).toBeCloseTo(69.94, 1);
    expect(reusable.Fv).toBeCloseTo(52.46, 1);
    expect(reusable.torque).toBeCloseTo(125.9, 1);

    const permanent = calculateBolt({
      presetId: "M12",
      d: "12",
      P: "1.75",
      grade: "10.9",
      preloadFactor: "0.90",
      nutFactorPreset: "zinc",
    });
    expect(permanent.error).toBeUndefined();
    expect(permanent.Fv).toBeCloseTo(62.95, 1);
    expect(permanent.torque).toBeCloseTo(151.1, 1);
  });

  it("matches hand calculation for M8 8.8 at c = 0.75 and K = 0.20", () => {
    const result = calculateBolt({
      presetId: "M8",
      d: "8",
      P: "1.25",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: "unknown",
    });
    expect(result.error).toBeUndefined();
    expect(result.As).toBeCloseTo(36.61, 2);
    expect(result.proofStrength).toBe(580);
    expect(result.Fv).toBeCloseTo(15.92, 2);
    expect(result.torque).toBeCloseTo(25.5, 1);
  });

  it.each(NUT_FACTOR_PRESETS)("supports K preset $key ($K) deterministically", (preset) => {
    expect(getTorqueFactor(preset.key)).toBe(preset.K);
    const res = calculateBolt({
      presetId: "M10",
      d: "10",
      P: "1.5",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: preset.key,
    });
    expect(res.error).toBeUndefined();
    expect(res.torqueFactor).toBe(preset.K);
    expect(res.torque).toBeCloseTo(preset.K * (res.Fv! * 1000) * 0.01, 8);
  });

  it("supports custom user-entered K values", () => {
    const res = calculateBolt({
      presetId: "M10",
      d: "10",
      P: "1.5",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: "custom",
      customK: "0.24",
    });
    expect(res.error).toBeUndefined();
    expect(res.torqueFactor).toBe(0.24);
    expect(res.torque).toBeCloseTo(0.24 * (res.Fv! * 1000) * 0.01, 8);
  });

  it("applies ISO 898-1 S_p diameter threshold for class 8.8 and supports 4.8-12.9", () => {
    expect(getProofStrength("4.8", 10)).toBe(310);
    expect(getProofStrength("5.8", 10)).toBe(380);
    expect(getProofStrength("6.8", 10)).toBe(440);
    expect(getProofStrength("8.8", 16)).toBe(580);
    expect(getProofStrength("8.8", 20)).toBe(600);
    expect(getProofStrength("10.9", 12)).toBe(830);
    expect(getProofStrength("12.9", 12)).toBe(970);
  });

  it.each([
    { presetId: "custom" as const, d: "0", P: "1", grade: "8.8" as const, preloadFactor: "0.75", nutFactorPreset: "unknown" as const },
    { presetId: "custom" as const, d: "8", P: "-1", grade: "8.8" as const, preloadFactor: "0.75", nutFactorPreset: "unknown" as const },
    { presetId: "custom" as const, d: "8", P: "1.25", grade: "8.8" as const, preloadFactor: "0", nutFactorPreset: "unknown" as const },
    { presetId: "custom" as const, d: "8", P: "1.25", grade: "8.8" as const, preloadFactor: "1.2", nutFactorPreset: "unknown" as const },
    { presetId: "custom" as const, d: "text", P: "1.25", grade: "8.8" as const, preloadFactor: "0.75", nutFactorPreset: "unknown" as const },
    { presetId: "custom" as const, d: "8", P: "1.25", grade: "8.8" as const, preloadFactor: "0.75", nutFactorPreset: "custom" as const, customK: "0" },
  ])("rejects invalid input %#", (input) => {
    const result = calculateBolt(input);
    expect(result.error).toBeTruthy();
    expect(result.torque).toBeNull();
  });

  it("handles decimal and comma-formatted inputs properly", () => {
    const decimal = calculateBolt({
      presetId: "custom",
      d: "10.5",
      P: "1.25",
      grade: "10.9",
      preloadFactor: "0.75",
      nutFactorPreset: "lubricated",
    });
    expect(Number.isFinite(decimal.torque)).toBe(true);

    const comma = calculateBolt({
      presetId: "custom",
      d: "10,5",
      P: "1,25",
      grade: "10.9",
      preloadFactor: "0,75",
      nutFactorPreset: "lubricated",
    });
    expect(comma.error).toBeUndefined();
    expect(Number.isFinite(comma.torque)).toBe(true);
    expect(comma.torque).toBeGreaterThan(0);
  });

  it("rejects ambiguous thousands separators and trailing junk without explicit locale", () => {
    const junk = calculateBolt({
      presetId: "custom",
      d: "10,5abc",
      P: "1.25",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: "unknown",
    });
    expect(junk.error).toBeTruthy();
    expect(junk.torque).toBeNull();

    const thousands = calculateBolt({
      presetId: "custom",
      d: "1.234,56",
      P: "1.25",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: "unknown",
    });
    expect(thousands.error).toBeTruthy();
    expect(thousands.torque).toBeNull();
  });

  it("accepts valid localized inputs when locale is provided", () => {
    const trBolt = calculateBolt({
      presetId: "custom",
      d: "10,5",
      P: "1,5",
      grade: "8.8",
      preloadFactor: "0,75",
      nutFactorPreset: "uncoated",
      locale: "tr",
    });
    expect(trBolt.error).toBeUndefined();
    expect(trBolt.torque).toBeGreaterThan(0);

    const enBolt = calculateBolt({
      presetId: "custom",
      d: "10.5",
      P: "1.5",
      grade: "8.8",
      preloadFactor: "0.75",
      nutFactorPreset: "uncoated",
      locale: "en",
    });
    expect(enBolt.error).toBeUndefined();
    expect(enBolt.torque).toBeGreaterThan(0);
  });

  it("rejects invalid direct nut-factor inputs", () => {
    expect(calculateTorqueFromNutFactor({ nutFactor: 0, preloadN: 25_000, nominalDiameterM: 0.01 })).toBeNull();
    expect(calculateTorqueFromNutFactor({ nutFactor: 0.2, preloadN: -1, nominalDiameterM: 0.01 })).toBeNull();
  });

  it("derives ISO 898-1 strength values from bolt-grades.json without duplication", () => {
    expect(boltGradesTable.rows.some((r) => r.grade === "8.8" && r.minYield === 640)).toBe(true);
    expect(boltGradesTable.rows.some((r) => r.grade === "8.8" && r.minYield === 660)).toBe(true);

    expect(getIsoYieldStrength("8.8", 12)).toBe(640);
    expect(getIsoYieldStrength("8.8", 20)).toBe(660);
    expect(getIsoYieldStrength("10.9", 12)).toBe(940);
    expect(getIsoYieldStrength("12.9", 12)).toBe(1100);

    expect(getIsoNominalYieldStrength("8.8")).toBe(640);
    expect(getIsoNominalYieldStrength("10.9")).toBe(900);
    expect(getIsoNominalYieldStrength("12.9")).toBe(1080);

    expect(getIsoTensileStrength("8.8", 12)).toBe(800);
    expect(getIsoTensileStrength("8.8", 20)).toBe(830);
    expect(getIsoTensileStrength("10.9", 12)).toBe(1040);
    expect(getIsoTensileStrength("12.9", 12)).toBe(1220);

    expect(getProofStrength("8.8", 12)).toBe(580);
    expect(getProofStrength("8.8", 20)).toBe(600);
    expect(getProofStrength("10.9", 12)).toBe(830);
    expect(getProofStrength("12.9", 12)).toBe(970);
  });

  it("gives identical M12 10.9 default torque (125.9 N·m) for bolt-calculator and bolt-database", () => {
    const sharedInput = {
      presetId: "custom" as const,
      d: "12",
      P: "1.75",
      grade: "10.9" as const,
      preloadFactor: DEFAULT_PRELOAD_FACTOR_VALUE,
      nutFactorPreset: DEFAULT_NUT_FACTOR_PRESET,
    };

    const res = calculateBolt(sharedInput);
    expect(res.error).toBeUndefined();
    expect(res.As).toBeCloseTo(84.27, 2);
    expect(res.proofStrength).toBe(830);
    expect(res.Fv).toBeCloseTo(52.46, 2);
    expect(Number(res.torque!.toFixed(1))).toBe(125.9);
  });
});
