import trMessages from "@/messages/tr.json";
import enMessages from "@/messages/en.json";
import {
  INDEXING_CONFIG,
  MATERIAL_BOILERPLATE_MAX_SHARE,
  MATERIAL_MIN_CORE_FIELDS,
  MATERIAL_MIN_UNIQUE_WORDS,
} from "@/config/indexing";
import { materials, resolveMaterialNotes } from "@/src/data/materials";
import type { MaterialEntry } from "@/src/data/materials/types";
import type { Locale } from "@/utils/locale";

/**
 * Extended view of MaterialEntry including optional localized prose fields and
 * core property keys mapped from the canonical 8-property checklist.
 */
export type MaterialIndexCandidate = MaterialEntry & {
  notesTr?: string;
  notesEn?: string;
  description?: string;
  descriptionTr?: string;
  descriptionEn?: string;
  elongation?: number | null;
  hardness?: number | null;
  thermalConductivity?: number | null;
};

export type CoreMaterialFieldSpec = {
  id:
    | "density"
    | "elasticModulus"
    | "tensileStrength"
    | "yieldStrength"
    | "elongation"
    | "hardness"
    | "thermalConductivity"
    | "thermalExpansion";
  labelTr: string;
  labelEn: string;
  entryKey: keyof MaterialIndexCandidate | null;
  presentInModel: boolean;
};

/**
 * Canonical 8 core property fields mapped to MaterialEntry.
 * Note: elongation, hardness, and thermalConductivity do not exist in MaterialEntry yet.
 */
export const CORE_MATERIAL_FIELDS: readonly CoreMaterialFieldSpec[] = [
  { id: "density", labelTr: "Yoğunluk", labelEn: "Density", entryKey: "density", presentInModel: true },
  {
    id: "elasticModulus",
    labelTr: "Elastisite modülü (E)",
    labelEn: "Young's modulus (E)",
    entryKey: "E",
    presentInModel: true,
  },
  {
    id: "tensileStrength",
    labelTr: "Çekme dayanımı (Rm / UTS)",
    labelEn: "Tensile strength (Rm / UTS)",
    entryKey: "UTS",
    presentInModel: true,
  },
  {
    id: "yieldStrength",
    labelTr: "Akma dayanımı (Re / Rp0.2)",
    labelEn: "Yield strength (Re / Rp0.2)",
    entryKey: "yield",
    presentInModel: true,
  },
  {
    id: "elongation",
    labelTr: "Kopma uzaması",
    labelEn: "Elongation at break",
    entryKey: "elongation",
    presentInModel: false,
  },
  { id: "hardness", labelTr: "Sertlik", labelEn: "Hardness", entryKey: "hardness", presentInModel: false },
  {
    id: "thermalConductivity",
    labelTr: "Isıl iletkenlik",
    labelEn: "Thermal conductivity",
    entryKey: "thermalConductivity",
    presentInModel: false,
  },
  {
    id: "thermalExpansion",
    labelTr: "Isıl genleşme katsayısı (α)",
    labelEn: "Thermal expansion (α)",
    entryKey: "alpha",
    presentInModel: true,
  },
] as const;

export type MaterialIndexabilityReport = {
  indexable: boolean;
  populatedCoreFields: number;
  totalCoreFields: number;
  totalNonTableWords: number;
  proseTotalWords: number;
  uniqueWords: number;
  hasStandardOrSource: boolean;
  hasValidEnglishText: boolean;
};

const TURKISH_DIACRITIC_REGEX = /[çğıöşüÇĞİÖŞÜ]/;
const TURKISH_ASCII_WORDS = new Set([
  "ve",
  "ile",
  "bir",
  "bu",
  "icin",
  "olarak",
  "gore",
  "kadar",
  "ancak",
  "veya",
  "daha",
  "yuksek",
  "dusuk",
  "tipik",
  "degerler",
  "degerleri",
  "celik",
  "celigi",
  "alasim",
  "alasimi",
  "malzeme",
  "uretim",
  "uygulama",
  "uygulamalarinda",
  "dayanimi",
  "akma",
  "cekme",
  "sicaklik",
  "korozyon",
  "sertlik",
  "yogunluk",
  "kaynak",
  "isleme",
  "kullanilir",
]);

const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

export const countWords = (text: string): number => {
  const normalized = normalizeWhitespace(text);
  return normalized ? normalized.split(" ").length : 0;
};

export const splitSentences = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) => normalizeWhitespace(sentence))
    .filter(Boolean);

const collectTemplateSentences = (locale: Locale): Set<string> => {
  const msg = (locale === "tr" ? trMessages : enMessages).pages.materials;
  const strings = [
    ...Object.values(msg.detail),
    msg.labels.standard,
    msg.labels.category,
    msg.disclaimer,
  ];
  return new Set(strings.flatMap((value) => splitSentences(value)));
};

const TEMPLATE_SENTENCES: Record<Locale, Set<string>> = {
  tr: collectTemplateSentences("tr"),
  en: collectTemplateSentences("en"),
};

/** Resolve material-specific prose outside tables for a given locale. */
export const resolveMaterialProseText = (material: MaterialIndexCandidate, locale: Locale): string => {
  const localizedNotes = resolveMaterialNotes(material.notes, locale);
  const parts =
    locale === "tr"
      ? [material.descriptionTr ?? material.description, material.notesTr ?? localizedNotes]
      : [material.descriptionEn ?? material.description, material.notesEn ?? localizedNotes];

  return parts
    .map((part) => (part ?? "").trim())
    .filter(Boolean)
    .join(" ");
};

/** Count non-table words rendered by MaterialDetailPage (header pills, template UI, notes, sources). */
export const countRenderedNonTableWords = (material: MaterialIndexCandidate, locale: Locale): number => {
  const copy = (locale === "tr" ? trMessages : enMessages).pages.materials;
  const categoryLabel =
    copy.categories[material.category as keyof typeof copy.categories] ?? material.category;
  const proseText = resolveMaterialProseText(material, locale);

  const blocks = [
    copy.detail.back,
    copy.detail.badge,
    material.name,
    `${copy.labels.standard}: ${material.standard}`,
    `${copy.labels.category}: ${categoryLabel}`,
    copy.detail.subtitle,
    copy.detail.propertiesTitle,
    copy.detail.propertiesDescription,
    copy.detail.notesTitle,
    proseText || copy.detail.notesEmpty,
    copy.detail.useTitle,
    copy.detail.useDescription,
    copy.detail.useBolt,
    copy.detail.useBeam,
    copy.detail.useSanity,
    copy.detail.sourcesTitle,
    copy.detail.sourcesDescription,
    ...(material.sources && material.sources.length > 0 ? material.sources : [copy.detail.sourcesEmpty]),
  ];

  return countWords(blocks.join(" "));
};

/** Return populated core property count out of the canonical 8 core fields. */
export const getPopulatedCoreFieldCount = (material: MaterialIndexCandidate): number => {
  let count = 0;
  for (const field of CORE_MATERIAL_FIELDS) {
    if (!field.entryKey) continue;
    const rawValue = material[field.entryKey];
    if (typeof rawValue === "number" && Number.isFinite(rawValue)) {
      count += 1;
    }
  }
  return count;
};

/**
 * Verify that English prose is genuinely present and written in English rather than left
 * empty or untranslated in Turkish.
 */
export const isEnglishMaterialProseValid = (text: string): boolean => {
  const normalized = normalizeWhitespace(text);
  if (!normalized) return false;
  if (TURKISH_DIACRITIC_REGEX.test(normalized)) return false;

  const words = normalized
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  let turkishWordHits = 0;
  for (const word of words) {
    if (TURKISH_ASCII_WORDS.has(word)) {
      turkishWordHits += 1;
      if (turkishWordHits >= 2) return false;
    }
  }

  return words.length > 0;
};

const sentenceFreqCache = new WeakMap<readonly MaterialIndexCandidate[], Record<Locale, Map<string, number>>>();

const getSentenceFrequencies = (
  corpus: readonly MaterialIndexCandidate[],
  locale: Locale,
): Map<string, number> => {
  let byLocale = sentenceFreqCache.get(corpus);
  if (!byLocale) {
    const compute = (targetLocale: Locale) => {
      const counts = new Map<string, number>();
      for (const item of corpus) {
        const uniqueInItem = new Set(splitSentences(resolveMaterialProseText(item, targetLocale)));
        for (const sentence of uniqueInItem) {
          counts.set(sentence, (counts.get(sentence) ?? 0) + 1);
        }
      }
      return counts;
    };
    byLocale = {
      tr: compute("tr"),
      en: compute("en"),
    };
    sentenceFreqCache.set(corpus, byLocale);
  }
  return byLocale[locale];
};

/**
 * Evaluate whether a material detail page passes all quality and locale thresholds
 * defined in `config/indexing.ts`.
 */
export const evaluateMaterialIndexability = (
  material: MaterialIndexCandidate,
  locale: Locale,
  corpus: readonly MaterialIndexCandidate[] = materials,
): MaterialIndexabilityReport => {
  const populatedCoreFields = getPopulatedCoreFieldCount(material);
  const totalCoreFields = CORE_MATERIAL_FIELDS.length;
  const totalNonTableWords = countRenderedNonTableWords(material, locale);
  const proseText = resolveMaterialProseText(material, locale);
  const proseTotalWords = countWords(proseText);

  const sentenceFreq = getSentenceFrequencies(corpus, locale);
  const templateSentences = TEMPLATE_SENTENCES[locale];
  const uniqueSentences = splitSentences(proseText).filter((sentence) => {
    if (templateSentences.has(sentence)) return false;
    const freq = sentenceFreq.get(sentence) ?? 0;
    if (freq <= 1 || corpus.length === 0) return true;
    return freq / corpus.length <= MATERIAL_BOILERPLATE_MAX_SHARE;
  });
  const uniqueWords = countWords(uniqueSentences.join(" "));

  const hasStandardOrSource =
    Boolean(material.standard?.trim()) || Boolean(material.sources && material.sources.length > 0);
  const enProse = resolveMaterialProseText(material, "en");
  const hasValidEnglishText = isEnglishMaterialProseValid(enProse);

  const meetsLocaleLanguage = locale === "en" ? hasValidEnglishText : true;
  const indexable =
    INDEXING_CONFIG.indexMaterialDetails &&
    populatedCoreFields >= MATERIAL_MIN_CORE_FIELDS &&
    uniqueWords >= MATERIAL_MIN_UNIQUE_WORDS &&
    meetsLocaleLanguage;

  return {
    indexable,
    populatedCoreFields,
    totalCoreFields,
    totalNonTableWords,
    proseTotalWords,
    uniqueWords,
    hasStandardOrSource,
    hasValidEnglishText,
  };
};

/**
 * Single shared indexability gate consumed by both material detail metadata
 * (`app/[locale]/materials/[id]/page.tsx`) and sitemap generation (`lib/sitemap-entries.ts`).
 */
export const isMaterialIndexable = (
  material: MaterialIndexCandidate,
  locale: Locale,
  corpus: readonly MaterialIndexCandidate[] = materials,
): boolean => evaluateMaterialIndexability(material, locale, corpus).indexable;
