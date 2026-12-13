import { GOOGLE_CMP_REGIONS_ENABLED } from "@/config/features";

/** 27 EU member states (ISO 3166-1 alpha-2). */
export const EU_COUNTRY_CODES = [
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
] as const;

/** Non-EU EEA (EFTA) states. */
export const EEA_EFTA_COUNTRY_CODES = ["IS", "LI", "NO"] as const;

/** Additional countries subject to Google-certified CMP requirements (UK and Switzerland). */
export const GOOGLE_CMP_EXTRA_COUNTRY_CODES = ["GB", "CH"] as const;

/** Complete set of EEA (30) + GB + CH countries requiring Google-certified CMP. */
export const GOOGLE_CMP_COUNTRY_CODES: ReadonlySet<string> = new Set([
  ...EU_COUNTRY_CODES,
  ...EEA_EFTA_COUNTRY_CODES,
  ...GOOGLE_CMP_EXTRA_COUNTRY_CODES,
]);

export type GoogleConsentState = "denied" | "granted";

export type ConsentModeDefaults = {
  analytics_storage: GoogleConsentState;
  ad_storage: GoogleConsentState;
  ad_user_data: GoogleConsentState;
  ad_personalization: GoogleConsentState;
};

export const CONSENT_MODE_DENIED_DEFAULTS: ConsentModeDefaults = {
  analytics_storage: "denied",
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
};

export type RegionalConsentConfig = {
  countryCode: string | null;
  isCmpRegion: boolean;
  useGoogleCmp: boolean;
  showSiteBanner: boolean;
  consentModeDefaults: ConsentModeDefaults;
};

/**
 * Resolves whether a request belongs to the EEA + GB + CH region list.
 * Missing/empty country headers fail closed into the CMP region list (safe default).
 */
export function isGoogleCmpCountry(countryHeader?: string | null): boolean {
  const normalized = countryHeader?.trim().toUpperCase();
  if (!normalized) return true;
  return GOOGLE_CMP_COUNTRY_CODES.has(normalized);
}

/**
 * Resolves regional consent banner visibility and Consent Mode v2 defaults.
 */
export function resolveRegionalConsentConfig(
  countryHeader?: string | null,
  flagEnabled: boolean = GOOGLE_CMP_REGIONS_ENABLED,
): RegionalConsentConfig {
  const normalized = countryHeader?.trim().toUpperCase() || null;
  const isCmpRegion = isGoogleCmpCountry(normalized);
  const useGoogleCmp = Boolean(flagEnabled && isCmpRegion);

  return {
    countryCode: normalized,
    isCmpRegion,
    useGoogleCmp,
    showSiteBanner: !useGoogleCmp,
    consentModeDefaults: { ...CONSENT_MODE_DENIED_DEFAULTS },
  };
}
