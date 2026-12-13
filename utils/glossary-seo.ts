import type { Locale } from "@/utils/locale";
import { BRAND_TITLE_SUFFIX, SEO_TITLE_MAX_LENGTH } from "@/utils/metadata";

export type ExtractedGlossaryFormula = {
  label?: string;
  value: string;
};

/**
 * Extract `<Formula>` blocks from glossary MDX content using the same condition
 * that controls whether the formula section is displayed on glossary pages.
 */
export const extractGlossaryFormulas = (content: string): ExtractedGlossaryFormula[] => {
  const regex = /<Formula(?:[^>]*label=(?:"([^"]+)"|'([^']+)'))?[^>]*>([\s\S]*?)<\/Formula>/g;
  const formulas: ExtractedGlossaryFormula[] = [];
  let match = regex.exec(content);
  while (match) {
    const label = match[1] ?? match[2] ?? undefined;
    const value = match[3]?.trim();
    if (value) {
      formulas.push({ label, value });
    }
    match = regex.exec(content);
  }
  return formulas;
};

export const stripParentheticalQualifiers = (termTitle: string): string =>
  termTitle.replace(/\s*\([^)]*\)/g, "").replace(/\s+/g, " ").trim();

const formatGlossaryTitleTemplate = (termName: string, locale: Locale, hasFormula: boolean): string => {
  if (locale === "tr") {
    return hasFormula
      ? `${termName} nedir? Tanım ve Formül`
      : `${termName} nedir? Tanımı ve Kullanımı`;
  }
  return hasFormula
    ? `What is ${termName}? Definition and Formula`
    : `What is ${termName}? Definition and Uses`;
};

export const buildGlossarySeoTitle = ({
  title,
  seoTitle,
  content,
  locale,
}: {
  title: string;
  seoTitle?: string;
  content: string;
  locale: Locale;
}): string => {
  if (seoTitle?.trim()) {
    return seoTitle.trim();
  }

  const cleanTerm = title.trim();
  const hasFormula = extractGlossaryFormulas(content).length > 0;
  const fullCandidate = formatGlossaryTitleTemplate(cleanTerm, locale, hasFormula);

  // Drop parenthetical qualifier only when keeping it pushes the branded title past 60 chars.
  if (`${fullCandidate}${BRAND_TITLE_SUFFIX}`.length > SEO_TITLE_MAX_LENGTH && /\([^)]*\)/.test(cleanTerm)) {
    const bareTerm = stripParentheticalQualifiers(cleanTerm);
    if (bareTerm.length > 0) {
      return formatGlossaryTitleTemplate(bareTerm, locale, hasFormula);
    }
  }

  return fullCandidate;
};
