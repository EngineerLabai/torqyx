import { PAID_PLANS_ENABLED } from "@/config/features";

/** /tr/materials and /en/materials list page indexing gate. */
export const MATERIALS_LIST_INDEXABLE = false;

/**
 * Central indexing configuration.
 *
 * Set a flag to `true` when the section's content is production-ready.
 * Until then the pages render `noindex, follow` and are excluded from sitemap.
 */
export const INDEXING_CONFIG = {
  /** quality-tools/* pages */
  indexQualityTools: false,
  /** fixture-tools/* pages */
  indexFixtureTools: false,
  /** project-hub/* pages */
  indexProjectHub: false,
  /** /materials list page (controlled by MATERIALS_LIST_INDEXABLE) */
  indexMaterialsList: MATERIALS_LIST_INDEXABLE,
  /** /materials/[id] detail pages quality gate */
  indexMaterialDetails: true,
  /** /community page */
  indexCommunity: false,
  /**
   * Glossary EN terms that use the boilerplate template:
   * "is a core engineering term. Definition, usage notes…"
   */
  indexGenericGlossaryTerms: false,
  /**
   * "Sales, Refunds & Delivery" policy link in nav/footer.
   * Controlled centrally by PAID_PLANS_ENABLED until a paid product is live.
   */
  showSalesPolicy: PAID_PLANS_ENABLED,
} as const;

export type IndexingConfigKey = keyof typeof INDEXING_CONFIG;

/** Boilerplate pattern used in auto-generated EN glossary files. */
export const GENERIC_GLOSSARY_PATTERN = "is a core engineering term";

/** Minimum populated core property fields (out of 8) required to index a material detail page. */
export const MATERIAL_MIN_CORE_FIELDS = 6;

/** Minimum unique non-boilerplate words outside tables required to index a material detail page. */
export const MATERIAL_MIN_UNIQUE_WORDS = 100;

/** Maximum share of material pages a sentence may repeat across before counting as boilerplate (10%). */
export const MATERIAL_BOILERPLATE_MAX_SHARE = 0.1;
