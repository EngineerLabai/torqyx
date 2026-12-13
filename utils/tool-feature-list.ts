import fs from "node:fs";
import path from "node:path";
import { toolDocumentationById } from "@/data/tool-documentation";
import type { ToolCatalogItem } from "@/tools/_shared/catalog";
import type { Locale } from "@/utils/locale";
import { resolveLocalizedValue } from "@/utils/locale-values";

const CONTENT_TOOLS_ROOT = path.join(process.cwd(), "content", "tools");
const MAX_FEATURE_ITEMS = 5;

type ToolDocJsonShape = {
  formula?: string;
  examples?: Array<{
    inputs?: Record<string, string>;
    outputs?: Record<string, string>;
  }>;
  references?: Array<{
    title?: string;
  }>;
};

type ExtractedToolSpecs = {
  inputs: string[];
  outputs: string[];
  standards: string[];
  formula?: string;
};

const cleanText = (value: string) => value.replace(/\s+/g, " ").trim();

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const containsWholeReference = (container: string, candidate: string): boolean => {
  const escaped = escapeRegExp(candidate);
  return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, "i").test(container);
};

const pushUnique = (target: string[], candidate: string | undefined) => {
  if (!candidate) return;
  const trimmed = cleanText(candidate).replace(/\$([^$]+)\$/g, "$1");
  if (!trimmed) return;
  const lower = trimmed.toLowerCase();
  const alreadyCovered = target.some((item) => {
    const existing = item.toLowerCase();
    return (
      existing === lower ||
      existing.startsWith(`${lower} (`) ||
      existing.startsWith(`${lower} —`) ||
      containsWholeReference(existing, lower)
    );
  });
  if (!alreadyCovered) {
    target.push(trimmed);
  }
};

const readJsonDocSync = (toolId: string, locale: Locale): ToolDocJsonShape | null => {
  const filePath = path.join(/*turbopackIgnore: true*/ CONTENT_TOOLS_ROOT, `${toolId}.${locale}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as ToolDocJsonShape;
  } catch {
    return null;
  }
};

const extractSectionBullets = (mdx: string, headings: readonly string[]): string[] => {
  for (const heading of headings) {
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\*\\*${escaped}\\*\\*\\s*\\n([\\s\\S]*?)(?:\\n\\s*\\n|\\n\\*\\*|\\n#|$)`);
    const match = regex.exec(mdx);
    if (!match) continue;
    const lines = match[1]
      .split(/\r?\n/)
      .map((line) => line.replace(/^\s*[-*]\s+/, "").trim())
      .filter(Boolean);
    if (lines.length > 0) return lines;
  }
  return [];
};

const cleanMdxParamLabel = (rawBullet: string): string => {
  const withoutExampleValue = rawBullet.split(/\s*(?:=|:)\s*/)[0] ?? rawBullet;
  return cleanText(withoutExampleValue.replace(/\$([^$]+)\$/g, "$1"));
};

const extractConfidenceReferences = (mdx: string): string[] => {
  const match = /<Confidence[\s\S]*?references=\{\[([^\]]+)\]\}/m.exec(mdx);
  if (!match) return [];
  const items: string[] = [];
  const strRegex = /"([^"]+)"|'([^']+)'/g;
  let strMatch = strRegex.exec(match[1]);
  while (strMatch) {
    pushUnique(items, strMatch[1] ?? strMatch[2]);
    strMatch = strRegex.exec(match[1]);
  }
  return items;
};

const extractFormulaFromMdx = (mdx: string): string | undefined => {
  const match = /<Formula[^>]*>([\s\S]*?)<\/Formula>/m.exec(mdx);
  if (!match) return undefined;
  const lines = match[1]
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return undefined;
  const joined = lines.slice(0, 2).join(" | ");
  return joined.length <= 120 ? joined : lines[0].slice(0, 120);
};

const readMdxSpecsSync = (tool: ToolCatalogItem, locale: Locale): ExtractedToolSpecs => {
  const slug = tool.href.replace(/^\/+/, "").replace(/^tools\//, "").replace(/\/$/, "");
  const candidates = [
    path.join(/*turbopackIgnore: true*/ CONTENT_TOOLS_ROOT, `${slug}.${locale}.mdx`),
    path.join(/*turbopackIgnore: true*/ CONTENT_TOOLS_ROOT, slug, `${locale}.mdx`),
  ];

  let mdx: string | null = null;
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      mdx = fs.readFileSync(filePath, "utf8");
      break;
    }
  }

  if (!mdx) {
    return { inputs: [], outputs: [], standards: [] };
  }

  const inputBullets = extractSectionBullets(
    mdx,
    locale === "tr" ? ["Girdiler", "Birimler"] : ["Inputs", "Units"],
  );
  const outputBullets = extractSectionBullets(
    mdx,
    locale === "tr" ? ["Çıktılar"] : ["Outputs"],
  );
  const refBullets = extractSectionBullets(
    mdx,
    locale === "tr"
      ? ["Kaynak/Referans", "Standartlar", "Referanslar"]
      : ["Engineering Standards", "Standards", "References"],
  );

  const inputs: string[] = [];
  for (const line of inputBullets) {
    for (const part of line.split(/,\s*(?=[A-Za-zα-ωΑ-Ω])/)) {
      pushUnique(inputs, cleanMdxParamLabel(part));
    }
  }

  const outputs: string[] = [];
  for (const line of outputBullets) {
    pushUnique(outputs, cleanMdxParamLabel(line));
  }

  const standards = [...extractConfidenceReferences(mdx)];
  for (const line of refBullets) {
    const titlePart = line.split(/\s+\(/)[0] ?? line;
    pushUnique(standards, cleanText(titlePart));
  }

  return {
    inputs,
    outputs,
    standards,
    formula: extractFormulaFromMdx(mdx),
  };
};

/**
 * Build up to 5 localized, tool-specific `WebApplication.featureList` entries strictly
 * from catalog metadata and tool documentation (inputs, outputs, formula, standards).
 * Returns `undefined` when no tool-specific data exists (never emits generic boilerplate).
 */
export function buildLocalizedToolFeatureList(
  tool: ToolCatalogItem | null,
  locale: Locale,
): string[] | undefined {
  if (!tool) return undefined;

  const inputs: string[] = [];
  const outputs: string[] = [];
  const standards: string[] = [];
  let formula: string | undefined;

  const jsonDoc = readJsonDocSync(tool.id, locale);
  if (jsonDoc) {
    const firstExample = jsonDoc.examples?.[0];
    if (firstExample?.inputs) {
      for (const key of Object.keys(firstExample.inputs)) {
        pushUnique(inputs, key);
      }
    }
    if (firstExample?.outputs) {
      for (const key of Object.keys(firstExample.outputs)) {
        pushUnique(outputs, key);
      }
    }
    if (jsonDoc.references) {
      for (const ref of jsonDoc.references) {
        pushUnique(standards, ref.title);
      }
    }
    if (jsonDoc.formula) {
      const normalizedFormula = cleanText(jsonDoc.formula);
      formula = normalizedFormula.length <= 120 ? normalizedFormula : `${normalizedFormula.slice(0, 117)}...`;
    }
  }

  const docEntry = toolDocumentationById[tool.id];
  if (docEntry) {
    const docStandards = resolveLocalizedValue(docEntry.referenceStandards, locale) ?? [];
    for (const std of docStandards) {
      pushUnique(standards, std);
    }
  }

  if (inputs.length === 0 || outputs.length === 0 || standards.length === 0) {
    const mdxSpecs = readMdxSpecsSync(tool, locale);
    if (inputs.length === 0) {
      for (const item of mdxSpecs.inputs) pushUnique(inputs, item);
    }
    if (outputs.length === 0) {
      for (const item of mdxSpecs.outputs) pushUnique(outputs, item);
    }
    for (const std of mdxSpecs.standards) pushUnique(standards, std);
    if (!formula && mdxSpecs.formula) {
      formula = mdxSpecs.formula;
    }
  }

  if (tool.validationStandard) {
    pushUnique(standards, tool.validationStandard);
  }

  const features: string[] = [];
  if (inputs.length > 0) {
    features.push(
      locale === "tr"
        ? `Girdiler: ${inputs.slice(0, 4).join("; ")}`
        : `Inputs: ${inputs.slice(0, 4).join("; ")}`,
    );
  }
  if (outputs.length > 0) {
    features.push(
      locale === "tr"
        ? `Çıktılar: ${outputs.slice(0, 4).join("; ")}`
        : `Outputs: ${outputs.slice(0, 4).join("; ")}`,
    );
  }
  if (standards.length > 0) {
    features.push(
      locale === "tr"
        ? `Standartlar ve referanslar: ${standards.slice(0, 3).join("; ")}`
        : `Standards & references: ${standards.slice(0, 3).join("; ")}`,
    );
  }
  if (formula && features.length < MAX_FEATURE_ITEMS) {
    features.push(locale === "tr" ? `Temel formül: ${formula}` : `Core formula: ${formula}`);
  }

  return features.length > 0 ? features.slice(0, MAX_FEATURE_ITEMS) : undefined;
}
