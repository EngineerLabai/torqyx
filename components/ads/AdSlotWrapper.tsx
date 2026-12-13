"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { useConsentRegion } from "@/components/consent/ConsentRegionProvider";
import { canRenderAdUnit } from "@/utils/ads";
import { CONSENT_CHANGE_EVENT, isAdvertisingAllowed } from "@/utils/consent";

export type AdSlotWrapperProps = {
  children?: ReactNode;
  enabled?: boolean;
  isNotFound?: boolean;
  hasEmptySearchResults?: boolean;
  isThankYouScreen?: boolean;
  insideInteractiveCard?: boolean;
  className?: string;
  useGoogleCmp?: boolean;
};

/**
 * Shared placement wrapper for future ad units:
 * - Never renders on 404, auth/account, empty search, paid-plan, contact, or thank-you pages
 * - Never renders inside calculator input/result cards
 * - Keeps at least 24 px vertical separation (my-6) from interactive buttons and inputs
 * - Displays an explicit "Reklam" / "Advertisement" label above every ad slot
 */
export default function AdSlotWrapper({
  children,
  enabled = false,
  isNotFound = false,
  hasEmptySearchResults = false,
  isThankYouScreen = false,
  insideInteractiveCard = false,
  className = "",
  useGoogleCmp: useGoogleCmpProp,
}: AdSlotWrapperProps) {
  const pathname = usePathname() ?? "/";
  const { locale } = useLocale();
  const region = useConsentRegion();
  const useGoogleCmp = useGoogleCmpProp ?? region.useGoogleCmp;
  const advertisingAllowed = useSyncExternalStore(
    subscribeToConsent,
    getAdvertisingSnapshot,
    getServerSnapshot,
  );

  if (!enabled) return null;
  if (!useGoogleCmp && !advertisingAllowed) return null;
  if (
    !canRenderAdUnit({
      pathname,
      isNotFound,
      hasEmptySearchResults,
      isThankYouScreen,
      insideInteractiveCard,
    })
  ) {
    return null;
  }

  const disclosureLabel = locale === "en" ? "Advertisement" : "Reklam";

  return (
    <aside
      aria-label={disclosureLabel}
      data-testid="ad-slot-wrapper"
      className={`my-6 flex flex-col items-center ${className}`.trim()}
    >
      <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-slate-500">
        {disclosureLabel}
      </span>
      <div className="w-full">{children}</div>
    </aside>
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
