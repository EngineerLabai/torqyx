"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import { CONSENT_MODE_DENIED_DEFAULTS, type ConsentModeDefaults } from "@/config/consent-regions";
import { useConsentRegion } from "@/components/consent/ConsentRegionProvider";
import { CONSENT_CHANGE_EVENT, isAnalyticsAllowed } from "@/utils/consent";

type GoogleAnalyticsTagProps = {
  measurementId: string;
  useGoogleCmp?: boolean;
  consentModeDefaults?: ConsentModeDefaults;
};

export const buildConsentDefaultsInitScript = (
  defaults: ConsentModeDefaults = CONSENT_MODE_DENIED_DEFAULTS,
) => `
window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function gtag(){window.dataLayer.push(arguments);};
window.gtag("consent", "default", ${JSON.stringify(defaults)});
`;

const buildGoogleTagInitScript = (
  measurementId: string,
  defaults: ConsentModeDefaults = CONSENT_MODE_DENIED_DEFAULTS,
) => `
${buildConsentDefaultsInitScript(defaults)}
window.gtag("js", new Date());
window.gtag("config", ${JSON.stringify(measurementId)}, { send_page_view: false });
`;

export default function GoogleAnalyticsTag({
  measurementId,
  useGoogleCmp: useGoogleCmpProp,
  consentModeDefaults: consentModeDefaultsProp,
}: GoogleAnalyticsTagProps) {
  const normalizedMeasurementId = measurementId.trim();
  const region = useConsentRegion();
  const useGoogleCmp = useGoogleCmpProp ?? region.useGoogleCmp;
  const defaults = consentModeDefaultsProp ?? region.consentModeDefaults;
  const analyticsAllowed = useSyncExternalStore(subscribeToConsent, getAnalyticsSnapshot, getServerSnapshot);

  if (!normalizedMeasurementId) return null;

  if (useGoogleCmp) {
    // In EEA/UK/CH with GOOGLE_CMP_REGIONS_ENABLED=true, emit Consent Mode v2 denied defaults
    // before Google CMP/AdSense executes and keep analytics_storage denied until explicitly granted.
    return (
      <script
        id="google-consent-default"
        dangerouslySetInnerHTML={{ __html: buildConsentDefaultsInitScript(defaults) }}
      />
    );
  }

  if (!analyticsAllowed) return null;

  return (
    <>
      <Script
        id="google-tag-loader"
        async
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(normalizedMeasurementId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-tag-init" strategy="afterInteractive">
        {buildGoogleTagInitScript(normalizedMeasurementId, defaults)}
      </Script>
    </>
  );
}

const getAnalyticsSnapshot = () => (typeof window === "undefined" ? false : isAnalyticsAllowed());
const getServerSnapshot = () => false;

const subscribeToConsent = (onStoreChange: () => void) => {
  if (typeof window === "undefined") return () => undefined;

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(CONSENT_CHANGE_EVENT, onStoreChange);
  };
};
