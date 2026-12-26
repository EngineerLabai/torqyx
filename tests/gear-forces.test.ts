import { describe, expect, it } from "vitest";
import { calculateGearForces, estimateBacklash } from "@/lib/gears/forces";

describe("calculateGearForces", () => {
  it("gives a spur gear no axial force", () => {
    const forces = calculateGearForces({ torque: 80, pitchDiameter: 100, pressureAngle: 20, helixAngle: 0 });
    expect(forces.tangential).toBeCloseTo(1600, 6);
    expect(forces.radial).toBeCloseTo(582.35, 1);
    expect(forces.axial).toBe(0);
  });

  it("raises the radial force of a helical gear by 1/cos(beta)", () => {
    const forces = calculateGearForces({ torque: 150, pitchDiameter: 100, pressureAngle: 20, helixAngle: 25 });
    expect(forces.tangential).toBeCloseTo(3000, 6);
    expect(forces.radial).toBeCloseTo(1204.8, 1);
    expect(forces.axial).toBeCloseTo(1398.9, 1);
  });
});

describe("estimateBacklash", () => {
  const gearbox = { module: 2, faceWidth: 30, centerDistance: 150, deltaT: 40 };

  it("opens the backlash in an aluminium housing", () => {
    const result = estimateBacklash({ ...gearbox, expansionDifference: 11.6e-6 });
    expect(result.nominal).toBeCloseTo(0.11, 6);
    expect(result.min).toBeCloseTo(0.088, 6);
    expect(result.max).toBeCloseTo(0.132, 6);
    expect(result.centerShift).toBeCloseTo(0.0696, 4);
    expect(result.thermalChange).toBeCloseTo(0.0507, 4);
    expect(result.nominalWarm).toBeCloseTo(0.1607, 4);
  });

  it("does not change when housing and gears expand alike", () => {
    const result = estimateBacklash({ ...gearbox, expansionDifference: 0 });
    expect(result.nominalWarm).toBe(result.nominal);
  });

  it("closes slightly in a cast iron housing", () => {
    const result = estimateBacklash({ module: 6, faceWidth: 75, centerDistance: 240, deltaT: 50, expansionDifference: -1e-6 });
    expect(result.thermalChange).toBeCloseTo(-0.0087, 4);
  });
});
