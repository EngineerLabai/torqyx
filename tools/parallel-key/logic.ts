import { PARALLEL_KEY_DEFINITIONS, PERMISSIBLE_KEY_SHEAR, PERMISSIBLE_PRESSURE, findKeyForShaft } from "@/data/parallel-key-table";
import {
  getEffectiveKeyCount,
  getKeyStress,
  getLoadedLength,
  getTangentialForce,
  getTorqueCapacity,
  type KeySection,
} from "@/lib/parallel-key-strength";
import { formatNumber, localizeDecimals, parseEngineeringNumber } from "@/utils/number-format";
import type { Locale } from "@/utils/locale";
import type { ParallelKeyField, ParallelKeyInput, ParallelKeyResult, PressureSource } from "./types";

export const DEFAULT_INPUT: ParallelKeyInput = {
  shaftDiameter: "40",
  loadMode: "torque",
  torque: "200",
  power: "5.5",
  speed: "250",
  applicationFactor: "1.25",
  keyLength: "56",
  keyForm: "A",
  keyCount: "1",
  sizeMode: "din",
  keyWidth: "12",
  keyHeight: "8",
  shaftDepth: "5",
  pressureSource: "steel",
  yieldStrength: "305",
  allowablePressure: "100",
  allowableShear: String(PERMISSIBLE_KEY_SHEAR),
};

/** Cautious values for the pressure on the hub flank, MPa. */
export const PRESSURE_PRESETS: Record<Exclude<PressureSource, "yield" | "custom">, number> = {
  steel: PERMISSIBLE_PRESSURE.steel,
  quenched: 150,
  castIron: PERMISSIBLE_PRESSURE.castIron,
  aluminium: 40,
};

/** DIN 6892, method C: permissible pressure = 0.9 × lowest yield strength. */
export const YIELD_FACTOR = 0.9;

/** Shaft diameters covered by DIN 6885-1, mm. */
export const SHAFT_RANGE = {
  min: PARALLEL_KEY_DEFINITIONS[0].dMin,
  max: PARALLEL_KEY_DEFINITIONS[PARALLEL_KEY_DEFINITIONS.length - 1].dMax,
};

const toNumber = (value: string, locale: Locale): number =>
  parseEngineeringNumber(value, { locale }) ?? Number.NaN;

type FieldErrors = Partial<Record<ParallelKeyField, string>>;

const MESSAGES = {
  tr: {
    positive: "Sıfırdan büyük bir sayı girin.",
    shaftRange: `DIN 6885-1 ${SHAFT_RANGE.min}–${SHAFT_RANGE.max} mm arasını kapsar. Bunun dışında kama ölçüsünü elle girin.`,
    factor: "1 ile 5 arasında bir değer girin.",
    shortKey: (minimum: string) => `A tipi kama ${minimum} mm'den uzun olmalı.`,
    depth: "Kanal derinliği kama yüksekliğinden küçük olmalı.",
    summary: "Sonucu görmek için işaretli alanları düzeltin.",
  },
  en: {
    positive: "Enter a number greater than zero.",
    shaftRange: `DIN 6885-1 covers ${SHAFT_RANGE.min}–${SHAFT_RANGE.max} mm. Outside this range, enter the key size by hand.`,
    factor: "Enter a value between 1 and 5.",
    shortKey: (minimum: string) => `A form A key must be longer than ${minimum} mm.`,
    depth: "The keyway must be shallower than the key height.",
    summary: "Correct the marked fields to see the result.",
  },
} as const;

/**
 * "1.250" typed on a Turkish page means 1250 to one reader and 1,25 to another. The wrong guess would pass a key
 * that fails, so the visitor is asked. The load factor is left out: it never reaches a thousand.
 */
const TWO_READINGS = /^[1-9]\d{0,2}\.\d{3}$/;
const twoReadingsMessage = (typed: string) =>
  `${typed} iki türlü okunur. ${typed.replace(".", "")} ya da ${localizeDecimals(String(Number(typed)), "tr")} yazın.`;

type ParsedInput = {
  shaftDiameter: number;
  nominalTorque: number;
  applicationFactor: number;
  keyLength: number;
  section: KeySection;
  standardLengths: number[];
  allowablePressure: number;
  allowableShear: number;
  keyCount: 1 | 2;
};

export const parseParallelKeyInput = (
  input: ParallelKeyInput,
  locale: Locale,
): { values: ParsedInput | null; errors: FieldErrors } => {
  const messages = MESSAGES[locale];
  const errors: FieldErrors = {};
  const positive = (field: ParallelKeyField) => {
    const typed = String(input[field]).trim();
    const value = toNumber(typed, locale);
    if (!(value > 0)) errors[field] = messages.positive;
    else if (locale === "tr" && field !== "applicationFactor" && TWO_READINGS.test(typed)) {
      errors[field] = twoReadingsMessage(typed);
    }
    return value;
  };

  const shaftDiameter = positive("shaftDiameter");
  const applicationFactor = positive("applicationFactor");
  if (!errors.applicationFactor && (applicationFactor < 1 || applicationFactor > 5)) {
    errors.applicationFactor = messages.factor;
  }

  const nominalTorque =
    input.loadMode === "power" ? (9550 * positive("power")) / positive("speed") : positive("torque");

  let section: KeySection | null = null;
  let standardLengths: number[] = [];
  if (input.sizeMode === "custom") {
    section = { keyWidth: positive("keyWidth"), keyHeight: positive("keyHeight"), t1: positive("shaftDepth") };
    if (!errors.keyHeight && !errors.shaftDepth && section.t1 >= section.keyHeight) errors.shaftDepth = messages.depth;
    const { keyWidth, keyHeight } = section;
    standardLengths =
      PARALLEL_KEY_DEFINITIONS.find((def) => def.b === keyWidth && def.h === keyHeight)?.standardLengths ?? [];
  } else if (!errors.shaftDiameter) {
    const def = findKeyForShaft(shaftDiameter);
    if (def) {
      section = { keyWidth: def.b, keyHeight: def.h, t1: def.t1 };
      standardLengths = def.standardLengths;
    } else {
      errors.shaftDiameter = messages.shaftRange;
    }
  }

  const keyLength = positive("keyLength");
  if (section && !errors.keyLength && !errors.keyWidth && input.keyForm === "A" && keyLength <= section.keyWidth) {
    errors.keyLength = messages.shortKey(formatNumber(section.keyWidth, locale));
  }

  const allowablePressure =
    input.pressureSource === "yield"
      ? YIELD_FACTOR * positive("yieldStrength")
      : input.pressureSource === "custom"
        ? positive("allowablePressure")
        : PRESSURE_PRESETS[input.pressureSource];
  const allowableShear = positive("allowableShear");

  if (!section || Object.keys(errors).length > 0) return { values: null, errors };

  return {
    values: {
      shaftDiameter,
      nominalTorque,
      applicationFactor,
      keyLength,
      section,
      standardLengths,
      allowablePressure,
      allowableShear,
      keyCount: String(input.keyCount) === "2" ? 2 : 1,
    },
    errors,
  };
};

const EMPTY_RESULT: Omit<ParallelKeyResult, "locale"> = {
  shaftDiameter: null,
  keyWidth: null,
  keyHeight: null,
  shaftDepth: null,
  keyLength: null,
  keyForm: "A",
  keyCount: 1,
  nominalTorque: null,
  designTorque: null,
  force: null,
  loadedLength: null,
  loadedLengthLimit: null,
  lengthIsCapped: false,
  pressure: null,
  allowablePressure: null,
  shear: null,
  allowableShear: null,
  torqueCapacity: null,
  requiredLoadedLength: null,
  recommendedLength: null,
  isSafe: null,
};

/** Guards against 100.00000000000001 being "over" a limit of 100. */
const withinLimit = (value: number, limit: number) => value <= limit * (1 + 1e-9);

export const calculateParallelKey = (input: ParallelKeyInput): ParallelKeyResult => {
  const locale: Locale = input.locale === "en" ? "en" : "tr";
  const { values } = parseParallelKeyInput(input, locale);
  if (!values) return { ...EMPTY_RESULT, locale, error: MESSAGES[locale].summary };

  const { shaftDiameter, nominalTorque, applicationFactor, keyLength, section, keyCount } = values;
  const { allowablePressure, allowableShear, standardLengths } = values;
  const flankHeight = section.keyHeight - section.t1;

  const designTorque = nominalTorque * applicationFactor;
  const force = getTangentialForce(designTorque, shaftDiameter);
  const lengthOf = (length: number) =>
    getLoadedLength({ length, keyWidth: section.keyWidth, shaftDiameter, form: input.keyForm });
  const { straight, limit, loaded } = lengthOf(keyLength);
  const { pressure, shear } = getKeyStress({ ...section, force, loadedLength: loaded, keyCount });

  const capacity = Math.min(
    getTorqueCapacity({ allowable: allowablePressure, faceWidth: flankHeight, loadedLength: loaded, shaftDiameter, keyCount }),
    getTorqueCapacity({ allowable: allowableShear, faceWidth: section.keyWidth, loadedLength: loaded, shaftDiameter, keyCount }),
  );
  const requiredLoadedLength =
    Math.max(force / (allowablePressure * flankHeight), force / (allowableShear * section.keyWidth)) /
    getEffectiveKeyCount(keyCount);
  const recommendedLength =
    standardLengths.find((length) => withinLimit(requiredLoadedLength, lengthOf(length).loaded)) ?? null;

  return {
    locale,
    shaftDiameter,
    keyWidth: section.keyWidth,
    keyHeight: section.keyHeight,
    shaftDepth: section.t1,
    keyLength,
    keyForm: input.keyForm,
    keyCount,
    nominalTorque,
    designTorque,
    force,
    loadedLength: loaded,
    loadedLengthLimit: limit,
    lengthIsCapped: straight > limit + 1e-9,
    pressure,
    allowablePressure,
    shear,
    allowableShear,
    torqueCapacity: capacity / applicationFactor,
    requiredLoadedLength,
    recommendedLength,
    isSafe: withinLimit(pressure, allowablePressure) && withinLimit(shear, allowableShear),
  };
};
