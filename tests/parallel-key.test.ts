import { describe, expect, it } from "vitest";
import { KEYWAY_TOLERANCE_BANDS, PARALLEL_KEY_DEFINITIONS, calculateKeyCapacity, findKeyForShaft } from "@/data/parallel-key-table";
import { DEFAULT_INPUT, calculateParallelKey, parseParallelKeyInput } from "@/tools/parallel-key/logic";
import type { ParallelKeyInput } from "@/tools/parallel-key/types";

const run = (input: Partial<ParallelKeyInput>) => calculateParallelKey({ ...DEFAULT_INPUT, locale: "tr", ...input });

describe("parallel key calculator (DIN 6892, method C)", () => {
  it("solves the example in the text by hand calculation", () => {
    // d = 40 mm, 12 × 8 × 56 form A, T = 200 N·m, K_A = 1.25
    // F = 2 · 250 000 / 40 = 12 500 N; l_tr = 56 − 12 = 44 mm
    // p = 12 500 / (3 · 44) = 94.70 MPa; τ = 12 500 / (12 · 44) = 23.67 MPa
    const result = run({});
    expect(result.keyWidth).toBe(12);
    expect(result.keyHeight).toBe(8);
    expect(result.shaftDepth).toBe(5);
    expect(result.force).toBeCloseTo(12500, 6);
    expect(result.loadedLength).toBe(44);
    expect(result.pressure).toBeCloseTo(94.697, 3);
    expect(result.shear).toBeCloseTo(23.674, 3);
    expect(result.torqueCapacity).toBeCloseTo(264 / 1.25, 6);
    expect(result.isSafe).toBe(true);
    // Needs 12 500 / (100 · 3) = 41.7 mm of loaded length, so 56 mm is the shortest standard key.
    expect(result.requiredLoadedLength).toBeCloseTo(41.667, 3);
    expect(result.recommendedLength).toBe(56);
  });

  it("reproduces two published examples", () => {
    // dswerk.de: d = 40 mm, 12 × 8 × 60 form A, 500 N·m gives p ≈ 173.6 MPa
    expect(run({ torque: "500", applicationFactor: "1", keyLength: "60" }).pressure).toBeCloseTo(173.6, 1);
    // same page, two keys of 63 mm: p ≈ 108.9 MPa
    expect(run({ torque: "500", applicationFactor: "1", keyLength: "63", keyCount: "2" }).pressure).toBeCloseTo(108.9, 1);
  });

  it("takes the torque from power and speed", () => {
    const result = run({ loadMode: "power", power: "5,5", speed: "250" });
    expect(result.nominalTorque).toBeCloseTo(210.1, 6);
    expect(result.pressure).toBeCloseTo(99.479, 3);
  });

  it("does not count more than 1.3 × d of the key", () => {
    const capped = run({ keyLength: "80" });
    expect(capped.loadedLengthLimit).toBe(52);
    expect(capped.loadedLength).toBe(52);
    expect(capped.lengthIsCapped).toBe(true);
    expect(run({ keyLength: "63" }).lengthIsCapped).toBe(false);
  });

  it("says when no length is enough and lets a second key carry half as much again", () => {
    const single = run({ torque: "300" });
    expect(single.isSafe).toBe(false);
    expect(single.requiredLoadedLength).toBeCloseTo(62.5, 6);
    expect(single.recommendedLength).toBeNull();
    const pair = run({ torque: "300", keyCount: "2" });
    expect(pair.requiredLoadedLength).toBeCloseTo(62.5 / 1.5, 6);
    expect(pair.recommendedLength).toBe(56);
    expect(pair.isSafe).toBe(true);
  });

  it("uses 0.9 × the lowest yield strength when asked", () => {
    const result = run({ pressureSource: "yield", yieldStrength: "305" });
    expect(result.allowablePressure).toBeCloseTo(274.5, 6);
  });

  it("passes at exactly the limit", () => {
    const result = run({ torque: "264", applicationFactor: "1" });
    expect(result.pressure).toBeCloseTo(100, 9);
    expect(result.isSafe).toBe(true);
    expect(result.recommendedLength).toBe(56);
  });

  it("agrees with the key table for every shaft size", () => {
    for (const def of PARALLEL_KEY_DEFINITIONS) {
      const result = run({
        shaftDiameter: String(def.dNominal),
        keyLength: String(def.defaultLength),
        torque: "1",
        applicationFactor: "1",
      });
      const table = calculateKeyCapacity({
        shaftDiameter: def.dNominal,
        keyWidth: def.b,
        keyHeight: def.h,
        t1: def.t1,
        length: def.defaultLength,
      });
      expect(result.torqueCapacity, def.id).toBeCloseTo(table.torqueSteelNm, 1);
      expect(result.lengthIsCapped, def.id).toBe(false);
    }
  });

  it("marks the field that is wrong instead of printing NaN", () => {
    const errorsFor = (input: Partial<ParallelKeyInput>) =>
      Object.keys(parseParallelKeyInput({ ...DEFAULT_INPUT, ...input }, "tr").errors);
    expect(errorsFor({})).toEqual([]);
    expect(errorsFor({ torque: "" })).toEqual(["torque"]);
    expect(errorsFor({ torque: "", loadMode: "power" })).toEqual([]);
    expect(errorsFor({ shaftDiameter: "600" })).toEqual(["shaftDiameter"]);
    expect(errorsFor({ applicationFactor: "0,5" })).toEqual(["applicationFactor"]);
    expect(errorsFor({ applicationFactor: "1.125" })).toEqual([]);
    expect(errorsFor({ applicationFactor: "11" })).toEqual(["applicationFactor"]);
    expect(errorsFor({ keyLength: "12" })).toEqual(["keyLength"]);
    expect(errorsFor({ keyLength: "12", keyForm: "B" })).toEqual([]);
    expect(errorsFor({ sizeMode: "custom", shaftDepth: "8" })).toEqual(["shaftDepth"]);

    // A dot before exactly three digits: 1250 or 1,25? The page asks, it does not guess.
    const typed = (torque: string, locale: "tr" | "en") => parseParallelKeyInput({ ...DEFAULT_INPUT, torque }, locale);
    expect(typed("1.250", "tr").errors.torque).toBe("1.250 iki türlü okunur. 1250 ya da 1,25 yazın.");
    expect(typed("2.000", "tr").errors.torque).toBe("2.000 iki türlü okunur. 2000 ya da 2 yazın.");
    expect(typed("1.250,5", "tr").values?.nominalTorque).toBe(1250.5);
    expect(typed("1,250", "tr").values?.nominalTorque).toBe(1.25);
    expect(typed("0.125", "tr").values?.nominalTorque).toBe(0.125);
    expect(typed("1,250", "en").values?.nominalTorque).toBe(1250);
    expect(typed("1.250", "en").values?.nominalTorque).toBe(1.25);

    const broken = run({ torque: "abc" });
    expect(broken.error).toBeTruthy();
    expect(broken.pressure).toBeNull();
    expect(broken.isSafe).toBeNull();
  });
});

describe("key section data", () => {
  it("picks the section at both ends of every range", () => {
    expect(findKeyForShaft(6)?.b).toBe(2);
    expect(findKeyForShaft(5.9)).toBeNull();
    expect(findKeyForShaft(38)?.b).toBe(10);
    expect(findKeyForShaft(38.1)?.b).toBe(12);
    expect(findKeyForShaft(44)?.b).toBe(12);
    expect(findKeyForShaft(500)?.b).toBe(100);
    expect(findKeyForShaft(501)).toBeNull();
  });

  it("matches the published DIN 6885-1 values that used to be wrong here", () => {
    const largest = PARALLEL_KEY_DEFINITIONS[PARALLEL_KEY_DEFINITIONS.length - 1];
    expect(largest.t2).toBe(19.5);
    expect(largest.standardLengths[0]).toBe(280);
    expect(largest.standardLengths[largest.standardLengths.length - 1]).toBe(400);
    const depthTolerance = (b: number) => PARALLEL_KEY_DEFINITIONS.find((def) => def.b === b)?.tolDepth;
    expect(depthTolerance(6)).toBe("+0.1 / 0");
    expect(depthTolerance(32)).toBe("+0.2 / 0");
    expect(depthTolerance(36)).toBe("+0.3 / 0");
  });

  it("has a tolerance band for every key width, with N9 = −IT9 and P9 one IT9 wide", () => {
    for (const def of PARALLEL_KEY_DEFINITIONS) {
      expect(KEYWAY_TOLERANCE_BANDS.some((band) => def.b <= band.maxWidth), String(def.b)).toBe(true);
    }
    const parse = (text: string) => text.split(" / ").map((part) => Number(part.replace("−", "-")));
    for (const band of KEYWAY_TOLERANCE_BANDS) {
      const it9 = parse(band.H9)[0];
      expect(-parse(band.h9)[1], band.id).toBeCloseTo(it9, 6);
      expect(parse(band.N9)[0] - parse(band.N9)[1], band.id).toBeCloseTo(it9, 6);
      expect(parse(band.P9)[0] - parse(band.P9)[1], band.id).toBeCloseTo(it9, 6);
      expect(Number(band.JS9.replace("±", "")) * 2, band.id).toBeCloseTo(it9, 6);
    }
  });
});
