/**
 * ISO metric thread data and geometry (ISO 68-1 profile, ISO 261 sizes, ISO 273 holes, ISO 898-1 stress area).
 * All lengths are in mm, areas in mm².
 */

export type ThreadSeries = "coarse" | "fine";

export type MetricThread = {
  /** Designation as written on a drawing: M8 or M8×1. */
  label: string;
  series: ThreadSeries;
  nominal: number;
  pitch: number;
  /** Common workshop tap drill. */
  tapDrill: number;
};

export type ThreadGeometry = {
  /** Pitch diameter d2 = D2. */
  pitchDiameter: number;
  /** Minor diameter of the bolt thread, d3. */
  boltMinorDiameter: number;
  /** Minor diameter of the nut thread, D1. */
  nutMinorDiameter: number;
  /** Tensile stress area. */
  stressArea: number;
};

export type ClearanceHole = { close: number; normal: number; loose: number };

const coarse = (nominal: number, pitch: number, tapDrill: number): MetricThread => ({
  label: `M${nominal}`,
  series: "coarse",
  nominal,
  pitch,
  tapDrill,
});

const fine = (nominal: number, pitch: number, tapDrill: number): MetricThread => ({
  label: `M${nominal}×${pitch}`,
  series: "fine",
  nominal,
  pitch,
  tapDrill,
});

export const COARSE_THREADS: readonly MetricThread[] = [
  coarse(3, 0.5, 2.5),
  coarse(4, 0.7, 3.3),
  coarse(5, 0.8, 4.2),
  coarse(6, 1, 5),
  coarse(8, 1.25, 6.8),
  coarse(10, 1.5, 8.5),
  coarse(12, 1.75, 10.2),
  coarse(14, 2, 12),
  coarse(16, 2, 14),
  coarse(18, 2.5, 15.5),
  coarse(20, 2.5, 17.5),
  coarse(22, 2.5, 19.5),
  coarse(24, 3, 21),
  coarse(27, 3, 24),
  coarse(30, 3.5, 26.5),
  coarse(33, 3.5, 29.5),
  coarse(36, 4, 32),
];

export const FINE_THREADS: readonly MetricThread[] = [
  fine(8, 1, 7),
  fine(10, 1, 9),
  fine(10, 1.25, 8.8),
  fine(12, 1.25, 10.8),
  fine(12, 1.5, 10.5),
  fine(14, 1.5, 12.5),
  fine(16, 1.5, 14.5),
  fine(18, 1.5, 16.5),
  fine(20, 1.5, 18.5),
  fine(20, 2, 18),
  fine(22, 1.5, 20.5),
  fine(24, 2, 22),
  fine(27, 2, 25),
  fine(30, 2, 28),
];

/** ISO 273 clearance holes by nominal diameter. */
export const CLEARANCE_HOLES: Readonly<Record<number, ClearanceHole>> = {
  3: { close: 3.2, normal: 3.4, loose: 3.6 },
  4: { close: 4.3, normal: 4.5, loose: 4.8 },
  5: { close: 5.3, normal: 5.5, loose: 5.8 },
  6: { close: 6.4, normal: 6.6, loose: 7 },
  8: { close: 8.4, normal: 9, loose: 10 },
  10: { close: 10.5, normal: 11, loose: 12 },
  12: { close: 13, normal: 13.5, loose: 14.5 },
  14: { close: 15, normal: 15.5, loose: 16.5 },
  16: { close: 17, normal: 17.5, loose: 18.5 },
  18: { close: 19, normal: 20, loose: 21 },
  20: { close: 21, normal: 22, loose: 24 },
  22: { close: 23, normal: 24, loose: 26 },
  24: { close: 25, normal: 26, loose: 28 },
  27: { close: 28, normal: 30, loose: 32 },
  30: { close: 31, normal: 33, loose: 35 },
  33: { close: 34, normal: 36, loose: 38 },
  36: { close: 37, normal: 39, loose: 42 },
};

export type EngagementMaterial = {
  id: "steel" | "cast-iron" | "aluminium" | "brass" | "plastic";
  label: { tr: string; en: string };
  /** Starting thread engagement as a multiple of the nominal diameter. */
  factor: number;
  note: { tr: string; en: string };
};

export const ENGAGEMENT_MATERIALS: readonly EngagementMaterial[] = [
  {
    id: "steel",
    label: { tr: "Çelik", en: "Steel" },
    factor: 1,
    note: { tr: "8.8 cıvatayla başlangıç değeri.", en: "Starting value with a class 8.8 bolt." },
  },
  {
    id: "cast-iron",
    label: { tr: "Dökme demir", en: "Cast iron" },
    factor: 1.25,
    note: { tr: "Gevrek diş kenarı için biraz daha uzun.", en: "Slightly longer because the thread crests are brittle." },
  },
  {
    id: "brass",
    label: { tr: "Pirinç, bronz", en: "Brass, bronze" },
    factor: 1.25,
    note: { tr: "Sık sökülecekse 1,5 × d.", en: "Use 1.5 × d if it is opened often." },
  },
  {
    id: "aluminium",
    label: { tr: "Alüminyum", en: "Aluminium" },
    factor: 1.5,
    note: { tr: "Sık sökülecekse çelik insert takılır.", en: "Fit a steel insert if it is opened often." },
  },
  {
    id: "plastic",
    label: { tr: "Plastik (PA6, POM)", en: "Plastic (PA6, POM)" },
    factor: 2.5,
    note: { tr: "Mümkünse metal insert kullanılır.", en: "Prefer a metal insert." },
  },
];

/** Thread diameters and stress area from the ISO 68-1 basic profile. */
export function getThreadGeometry({ nominal, pitch }: Pick<MetricThread, "nominal" | "pitch">): ThreadGeometry {
  const pitchDiameter = nominal - 0.649519 * pitch;
  const boltMinorDiameter = nominal - 1.226869 * pitch;
  const nutMinorDiameter = nominal - 1.082532 * pitch;
  const stressDiameter = (pitchDiameter + boltMinorDiameter) / 2;
  return {
    pitchDiameter,
    boltMinorDiameter,
    nutMinorDiameter,
    stressArea: (Math.PI / 4) * stressDiameter * stressDiameter,
  };
}

export type BlindHoleDepth = {
  /** Depth of full thread needed for the material. */
  threadDepth: number;
  /** Drill depth including about five pitches of tap run-out (DIN 76-1). */
  drillDepth: number;
};

/** Thread and drill depth of a blind hole, rounded up to the next half millimetre. */
export function getBlindHoleDepth(thread: Pick<MetricThread, "nominal" | "pitch">, engagementFactor: number): BlindHoleDepth {
  const roundUp = (value: number) => Math.ceil(value * 2 - 1e-9) / 2;
  const threadDepth = roundUp(thread.nominal * engagementFactor);
  return { threadDepth, drillDepth: roundUp(threadDepth + 5 * thread.pitch) };
}
