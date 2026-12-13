import { resolveInternalPath, stripLocaleFromPath } from "@/utils/locale-path";
import { DEEP_CONTENT_TOOL_IDS } from "@/utils/tool-ad-eligibility";

export const normalizeAdPath = (pathname: string) => resolveInternalPath(stripLocaleFromPath(pathname || "/"));

const DISALLOWED_AD_PREFIXES = [
  "/login",
  "/dashboard",
  "/saved-calculations",
  "/projects",
  "/project-hub",
  "/iletisim",
  "/contact",
  "/support",
  "/pricing",
  "/premium",
  "/satis-iade-teslimat",
  "/404",
  "/_not-found",
] as const;

export type AdPlacementContext = {
  pathname: string;
  isNotFound?: boolean;
  hasEmptySearchResults?: boolean;
  isThankYouScreen?: boolean;
  insideInteractiveCard?: boolean;
};

export const isAdsAllowedPath = (pathname: string) => {
  const path = normalizeAdPath(pathname);

  if (DISALLOWED_AD_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`))) {
    return false;
  }

  // Article / blog pages (single-segment slug only)
  if (path.startsWith("/blog/")) {
    const slug = path.replace(/^\/blog\//, "");
    return Boolean(slug && !slug.includes("/"));
  }

  // Deep engineering calculator pages (only the 9 priority tools with 600+ word guides)
  if (path.startsWith("/tools/")) {
    const segments = path.replace(/^\/tools\//, "").split("/").filter(Boolean);
    // Block reports (/tools/.../report), guides subpaths, or generic /tools library
    if (segments.length !== 1) return false;
    const toolId = segments[0];
    return DEEP_CONTENT_TOOL_IDS.has(toolId);
  }

  return false;
};

/**
 * Verifies page-level and container-level ad placement policy:
 * blocks 404/notFound, login/account pages, empty search results,
 * paid-plan gated routes, contact/thank-you screens, and internal form/result cards.
 */
export const canRenderAdUnit = ({
  pathname,
  isNotFound = false,
  hasEmptySearchResults = false,
  isThankYouScreen = false,
  insideInteractiveCard = false,
}: AdPlacementContext): boolean => {
  if (isNotFound || hasEmptySearchResults || isThankYouScreen || insideInteractiveCard) {
    return false;
  }
  return isAdsAllowedPath(pathname);
};
