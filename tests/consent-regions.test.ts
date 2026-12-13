import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GOOGLE_CMP_REGIONS_ENABLED } from "@/config/features";
import {
  CONSENT_MODE_DENIED_DEFAULTS,
  EEA_EFTA_COUNTRY_CODES,
  EU_COUNTRY_CODES,
  GOOGLE_CMP_COUNTRY_CODES,
  GOOGLE_CMP_EXTRA_COUNTRY_CODES,
  isGoogleCmpCountry,
  resolveRegionalConsentConfig,
} from "@/config/consent-regions";
import GoogleAnalyticsTag, { buildConsentDefaultsInitScript } from "@/components/analytics/GoogleAnalyticsTag";
import ConsentBanner from "@/components/consent/ConsentBanner";
import { getMessages } from "@/utils/messages";

describe("Regional CMP and Consent Mode v2 policy", () => {
  it("defines all 30 EEA countries + GB + CH cleanly in one module with flag disabled by default", () => {
    expect(GOOGLE_CMP_REGIONS_ENABLED).toBe(false);
    expect(EU_COUNTRY_CODES).toHaveLength(27);
    expect(EEA_EFTA_COUNTRY_CODES).toEqual(["IS", "LI", "NO"]);
    expect(GOOGLE_CMP_EXTRA_COUNTRY_CODES).toEqual(["GB", "CH"]);
    expect(GOOGLE_CMP_COUNTRY_CODES.size).toBe(32);

    expect(isGoogleCmpCountry("DE")).toBe(true);
    expect(isGoogleCmpCountry("GB")).toBe(true);
    expect(isGoogleCmpCountry("CH")).toBe(true);
    expect(isGoogleCmpCountry("IS")).toBe(true);
    expect(isGoogleCmpCountry("LI")).toBe(true);
    expect(isGoogleCmpCountry("NO")).toBe(true);
    expect(isGoogleCmpCountry("TR")).toBe(false);
    expect(isGoogleCmpCountry("US")).toBe(false);
    // Missing header fails closed to CMP region (safe default)
    expect(isGoogleCmpCountry(undefined)).toBe(true);
    expect(isGoogleCmpCountry(null)).toBe(true);
    expect(isGoogleCmpCountry("")).toBe(true);
  });

  it("evaluates banner visibility and denied Consent Mode defaults for DE, GB, CH, TR, and missing header", () => {
    const cases: Array<{ header: string | undefined; expectedCmpRegion: boolean }> = [
      { header: "DE", expectedCmpRegion: true },
      { header: "GB", expectedCmpRegion: true },
      { header: "CH", expectedCmpRegion: true },
      { header: "TR", expectedCmpRegion: false },
      { header: undefined, expectedCmpRegion: true },
    ];

    // When GOOGLE_CMP_REGIONS_ENABLED = false: banner shows everywhere, defaults stay denied
    for (const c of cases) {
      const config = resolveRegionalConsentConfig(c.header, false);
      expect(config.isCmpRegion).toBe(c.expectedCmpRegion);
      expect(config.useGoogleCmp).toBe(false);
      expect(config.showSiteBanner).toBe(true);
      expect(config.consentModeDefaults).toEqual(CONSENT_MODE_DENIED_DEFAULTS);
    }

    // When GOOGLE_CMP_REGIONS_ENABLED = true: EEA/GB/CH/missing hide site banner, TR keeps site banner
    for (const c of cases) {
      const config = resolveRegionalConsentConfig(c.header, true);
      expect(config.isCmpRegion).toBe(c.expectedCmpRegion);
      expect(config.useGoogleCmp).toBe(c.expectedCmpRegion);
      expect(config.showSiteBanner).toBe(!c.expectedCmpRegion);
      expect(config.consentModeDefaults).toEqual({
        analytics_storage: "denied",
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
      });
    }
  });

  it("initializes Consent Mode v2 denied defaults when useGoogleCmp is enabled", () => {
    const scriptBody = buildConsentDefaultsInitScript(CONSENT_MODE_DENIED_DEFAULTS);
    expect(scriptBody).toContain('"analytics_storage":"denied"');
    expect(scriptBody).toContain('"ad_storage":"denied"');
    expect(scriptBody).toContain('"ad_user_data":"denied"');
    expect(scriptBody).toContain('"ad_personalization":"denied"');

    // Without consent and useGoogleCmp=false, GoogleAnalyticsTag returns null
    const disabledHtml = renderToStaticMarkup(
      createElement(GoogleAnalyticsTag, { measurementId: "G-TEST123", useGoogleCmp: false }),
    );
    expect(disabledHtml).toBe("");

    // With useGoogleCmp=true, GoogleAnalyticsTag emits Consent Mode defaults without loading full GA4 tag
    const cmpHtml = renderToStaticMarkup(
      createElement(GoogleAnalyticsTag, { measurementId: "G-TEST123", useGoogleCmp: true }),
    );
    expect(cmpHtml).toContain("google-consent-default");
    expect(cmpHtml).toContain('"analytics_storage":"denied"');
    expect(cmpHtml).not.toContain("googletagmanager.com/gtag/js");
  });

  it("keeps ConsentBanner suppressed when showBanner=false", () => {
    const copy = getMessages("tr").components.consent;
    const suppressed = renderToStaticMarkup(createElement(ConsentBanner, { copy, showBanner: false }));
    expect(suppressed).toBe("");
  });

  it("does not mention deleted contact form attachments in Privacy Policy", () => {
    const privacySource = fs.readFileSync(
      path.join(process.cwd(), "app", "gizlilik", "page.tsx"),
      "utf8",
    );
    expect(privacySource.toLowerCase()).not.toContain("ek dosya");
    expect(privacySource.toLowerCase()).not.toContain("attachment");
  });
});
