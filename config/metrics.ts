import testStats from "@/data/generated/test-stats.json";
import { DETAILED_TOOL_DOCUMENTATION_COUNT } from "@/data/tool-documentation";
import { FORMULA_DISPLAY_TOOL_COUNT } from "@/tools/_shared/catalog";

/**
 * Single source of truth for verified automated test counts displayed across
 * informational pages. Generated automatically by `scripts/gen-test-stats.mjs`.
 */
export const VERIFIED_TEST_COUNT = testStats.verifiedTestCount;

export { DETAILED_TOOL_DOCUMENTATION_COUNT, FORMULA_DISPLAY_TOOL_COUNT };
