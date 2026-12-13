"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useConsentRegion } from "@/components/consent/ConsentRegionProvider";
import { CONSENT_CHANGE_EVENT, isAdvertisingAllowed } from "@/utils/consent";
import { isAdsAllowedPath } from "@/utils/ads";

type AdSenseProps = {
  publisherId: string;
  useGoogleCmp?: boolean;
};

export default function AdSense({ publisherId, useGoogleCmp: useGoogleCmpProp }: AdSenseProps) {
  const pathname = usePathname() ?? "/";
  const region = useConsentRegion();
  const useGoogleCmp = useGoogleCmpProp ?? region.useGoogleCmp;
  const consentGiven = useSyncExternalStore(subscribeToConsent, getAdvertisingSnapshot, getServerSnapshot);
  const shouldLoadAds =
    process.env.NODE_ENV === "production" &&
    process.env.NEXT_PUBLIC_ADSENSE_ENABLED === "true" &&
    process.env.NEXT_PUBLIC_ADSENSE_CMP_READY === "true" &&
    publisherId !== "ca-pub-0000000000000000";
  const allowedOnPath = isAdsAllowedPath(pathname);

  if (!shouldLoadAds || !allowedOnPath) return null;
  if (!useGoogleCmp && !consentGiven) return null;

  return (
    <Script
      id="adsense-init"
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
      crossOrigin="anonymous"
    />
  );
}

const getAdvertisingSnapshot = () => (typeof window === "undefined" ? false : isAdvertisingAllowed());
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
