import { describe, expect, it } from "vitest";
import { AXIAL_MATERIALS, calculateAxialStress } from "@/lib/strength/axial";

describe("axial stress", () => {
  it("gives stress, length change and safety factor", () => {
    const result = calculateAxialStress({ force: 8000, area: 100, length: 500, yieldStrength: 235, modulus: 210 });
    expect(result?.stress).toBeCloseTo(80, 6);
    expect(result?.elongation).toBeCloseTo(0.19048, 4);
    expect(result?.safetyFactor).toBeCloseTo(2.9375, 4);
    expect(result?.areaForSafetyTwo).toBeCloseTo(68.085, 2);
  });

  it("matches the documented tie rod", () => {
    const steel = AXIAL_MATERIALS.find((item) => item.key === "S355");
    const result = calculateAxialStress({
      force: 200_000,
      area: 1963.5,
      length: 1000,
      yieldStrength: steel?.yieldStrength ?? 0,
      modulus: steel?.modulus ?? 0,
    });
    expect(result?.stress).toBeCloseTo(101.859, 2);
    expect(result?.safetyFactor).toBeCloseTo(3.485, 2);
  });

  it("uses yield strengths, not tensile strengths", () => {
    const yields = Object.fromEntries(AXIAL_MATERIALS.map((item) => [item.key, item.yieldStrength]));
    expect(yields).toEqual({ S235: 235, S355: 355, C45: 430, "42CrMo4": 750, "304": 190, "6082": 260 });
  });

  it.each([
    { force: 0, area: 100, length: 500, yieldStrength: 235, modulus: 210 },
    { force: 8000, area: 0, length: 500, yieldStrength: 235, modulus: 210 },
    { force: 8000, area: 100, length: 500, yieldStrength: Number.NaN, modulus: 210 },
  ])("returns nothing for incomplete input %#", (input) => {
    expect(calculateAxialStress(input)).toBeNull();
  });
});
