const toRad = (degrees: number) => (degrees * Math.PI) / 180;

export type GearForceInput = {
  /** Torque on the gear, N·m. */
  torque: number;
  /** Pitch diameter, mm. */
  pitchDiameter: number;
  /** Normal pressure angle, degrees. */
  pressureAngle: number;
  /** Helix angle, degrees. Zero for spur gears. */
  helixAngle: number;
};

export type GearForces = { tangential: number; radial: number; axial: number };

/** Tooth forces of a cylindrical gear in N: Ft = 2000·T/d, Fr = Ft·tan(αn)/cos(β), Fa = Ft·tan(β). */
export function calculateGearForces({ torque, pitchDiameter, pressureAngle, helixAngle }: GearForceInput): GearForces {
  const tangential = (2000 * torque) / pitchDiameter;
  return {
    tangential,
    radial: (tangential * Math.tan(toRad(pressureAngle))) / Math.cos(toRad(helixAngle)),
    axial: tangential * Math.tan(toRad(helixAngle)),
  };
}

export type BacklashInput = {
  /** Module, mm. */
  module: number;
  /** Face width, mm. */
  faceWidth: number;
  /** Centre distance, mm. */
  centerDistance: number;
  /** Temperature rise, °C. */
  deltaT: number;
  /** Expansion coefficient of the housing minus that of the gears, 1/°C. */
  expansionDifference: number;
};

const PRESSURE_ANGLE = 20;

/**
 * Rough circumferential backlash for a 20° gear pair, mm.
 * A housing that expands more than the gears moves the shafts apart by Δa and opens the backlash by 2·Δa·tan(20°).
 */
export function estimateBacklash({ module, faceWidth, centerDistance, deltaT, expansionDifference }: BacklashInput) {
  const nominal = 0.04 * module + 0.001 * faceWidth;
  const min = 0.8 * nominal;
  const max = 1.2 * nominal;
  const centerShift = centerDistance * expansionDifference * deltaT;
  const thermalChange = 2 * centerShift * Math.tan(toRad(PRESSURE_ANGLE));
  return {
    min,
    nominal,
    max,
    centerShift,
    thermalChange,
    minWarm: min + thermalChange,
    nominalWarm: nominal + thermalChange,
    maxWarm: max + thermalChange,
  };
}
