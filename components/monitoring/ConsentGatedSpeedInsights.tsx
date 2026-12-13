"use client";

import { useSyncExternalStore } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { CONSENT_CHANGE_EVENT, isAnalyticsAllowed } from "@/utils/consent";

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

export default function ConsentGatedSpeedInsights() {
  const analyticsAllowed = useSyncExternalStore(subscribeToConsent, getAnalyticsSnapshot, getServerSnapshot);

  if (!analyticsAllowed) return null;

  return <SpeedInsights />;
}
