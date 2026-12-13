import type { Locale } from "@/utils/locale";
import rawMaterials from "./materials.json";
import type { MaterialEntry } from "./types";

export const materials = rawMaterials as MaterialEntry[];

const STANDARD_TR_LABELS: Record<string, string> = {
  "Tool steel": "Takım çeliği",
};

const SOURCE_TR_LABELS: Record<string, string> = {
  "Material datasheets": "Malzeme veri sayfaları",
  "Composite datasheets": "Kompozit veri sayfaları",
};

export const resolveMaterialNotes = (
  notes: MaterialEntry["notes"],
  locale: Locale,
): string => {
  if (!notes) return "";
  if (typeof notes === "string") return notes;
  return notes[locale] ?? notes.en ?? notes.tr ?? "";
};

export const localizeMaterialStandard = (standard: string, locale: Locale): string => {
  if (locale !== "tr") return standard;
  return STANDARD_TR_LABELS[standard] ?? standard;
};

export const localizeMaterialSource = (source: string, locale: Locale): string => {
  if (locale !== "tr") return source;
  return SOURCE_TR_LABELS[source] ?? source;
};
