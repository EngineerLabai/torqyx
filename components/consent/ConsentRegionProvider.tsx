"use client";

import { createContext, useContext, type ReactNode } from "react";
import { CONSENT_MODE_DENIED_DEFAULTS, type ConsentModeDefaults } from "@/config/consent-regions";

export type ConsentRegionContextValue = {
  useGoogleCmp: boolean;
  showSiteBanner: boolean;
  consentModeDefaults: ConsentModeDefaults;
};

const DEFAULT_VALUE: ConsentRegionContextValue = {
  useGoogleCmp: false,
  showSiteBanner: true,
  consentModeDefaults: CONSENT_MODE_DENIED_DEFAULTS,
};

const ConsentRegionContext = createContext<ConsentRegionContextValue>(DEFAULT_VALUE);

export function ConsentRegionProvider({
  value,
  children,
}: {
  value: ConsentRegionContextValue;
  children: ReactNode;
}) {
  return <ConsentRegionContext.Provider value={value}>{children}</ConsentRegionContext.Provider>;
}

export function useConsentRegion() {
  return useContext(ConsentRegionContext);
}
