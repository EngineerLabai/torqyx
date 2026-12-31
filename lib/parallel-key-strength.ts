/**
 * Strength of a parallel key joint after method C of DIN 6892.
 *
 * The key table, the key calculator and the machine elements page all use these functions,
 * so the same key never shows two different results.
 */

/** A: both ends rounded, B: both ends square. */
export type KeyForm = "A" | "B";

/** Method C counts at most this multiple of the shaft diameter as loaded length. */
export const MAX_LOADED_LENGTH_FACTOR = 1.3;

/** Two keys do not share the load equally: together they carry 2 × 0.75 = 1.5 times as much as one. */
export const TWO_KEY_SHARE = 0.75;

const round = (value: number, digits: number) => Number(value.toFixed(digits));

export type LoadedLength = {
  /** Straight part of the key that touches the hub, mm. */
  straight: number;
  /** Longest length that method C counts, mm. */
  limit: number;
  /** Length used in the calculation, mm. */
  loaded: number;
};

export const getLoadedLength = (params: {
  length: number;
  keyWidth: number;
  shaftDiameter: number;
  form: KeyForm;
}): LoadedLength => {
  const straight = params.form === "A" ? params.length - params.keyWidth : params.length;
  const limit = round(MAX_LOADED_LENGTH_FACTOR * params.shaftDiameter, 6);
  return { straight, limit, loaded: Math.max(0, Math.min(straight, limit)) };
};

/** Number of keys that carry load in the calculation: 1, or 1.5 for two keys. */
export const getEffectiveKeyCount = (keyCount: 1 | 2) => (keyCount === 2 ? 2 * TWO_KEY_SHARE : 1);

/** Tangential force on the shaft surface in N, from a torque in N·m. */
export const getTangentialForce = (torqueNm: number, shaftDiameter: number) => (2000 * torqueNm) / shaftDiameter;

export type KeySection = {
  keyWidth: number;
  keyHeight: number;
  /** Depth of the keyway in the shaft, mm. The hub flank is the rest of the key height. */
  t1: number;
};

export type KeyStress = {
  /** Pressure on the hub flank, MPa. */
  pressure: number;
  /** Shear stress in the key at the shaft surface, MPa. */
  shear: number;
};

export const getKeyStress = (
  params: KeySection & { force: number; loadedLength: number; keyCount: 1 | 2 },
): KeyStress => {
  const loadedKeys = getEffectiveKeyCount(params.keyCount);
  return {
    pressure: params.force / ((params.keyHeight - params.t1) * params.loadedLength * loadedKeys),
    shear: params.force / (params.keyWidth * params.loadedLength * loadedKeys),
  };
};

/** Largest torque in N·m for a stress limit in MPa acting on an area of `faceWidth` × loaded length. */
export const getTorqueCapacity = (params: {
  allowable: number;
  faceWidth: number;
  loadedLength: number;
  shaftDiameter: number;
  keyCount: 1 | 2;
}) =>
  (params.allowable *
    params.faceWidth *
    params.loadedLength *
    params.shaftDiameter *
    getEffectiveKeyCount(params.keyCount)) /
  2000;
