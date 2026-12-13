/**
 * AdSlot — CLS-safe placeholder for future Google AdSense ad units.
 *
 * Rules:
 *  - Do NOT add this component to any page until AdSense is approved.
 *  - Always enforces AdSlotWrapper placement policy, 24 px clearance, and "Reklam"/"Advertisement" label.
 */

"use client";

import React from "react";
import AdSlotWrapper from "@/components/ads/AdSlotWrapper";

export type AdFormat = "horizontal" | "rectangle" | "vertical";

const FORMAT_HEIGHTS: Record<AdFormat, number> = {
  horizontal: 90,   // leaderboard 728×90
  rectangle: 250,   // medium rectangle 300×250
  vertical: 600,    // half-page 300×600
};

export interface AdSlotProps {
  /** AdSense ad-slot id (`data-ad-slot`), supplied when an active ad unit is configured. */
  slotId?: string;
  format?: AdFormat;
  className?: string;
  /** Set true only after AdSense is approved and consent is confirmed. */
  enabled?: boolean;
  isNotFound?: boolean;
  hasEmptySearchResults?: boolean;
  isThankYouScreen?: boolean;
  insideInteractiveCard?: boolean;
}

/**
 * Renders a fixed-height CLS-safe container inside AdSlotWrapper.
 * When `enabled` is false (default) renders nothing (no ad space until approved).
 */
export default function AdSlot({
  format = "horizontal",
  className = "",
  enabled = false,
  isNotFound = false,
  hasEmptySearchResults = false,
  isThankYouScreen = false,
  insideInteractiveCard = false,
}: AdSlotProps) {
  const height = FORMAT_HEIGHTS[format];

  return (
    <AdSlotWrapper
      enabled={enabled}
      isNotFound={isNotFound}
      hasEmptySearchResults={hasEmptySearchResults}
      isThankYouScreen={isThankYouScreen}
      insideInteractiveCard={insideInteractiveCard}
      className={className}
    >
      <div
        style={{ minHeight: height, width: "100%" }}
        className="ad-slot-placeholder overflow-hidden"
        data-ad-format={format}
      >
        {/* Ad content will be injected here after AdSense approval. */}
      </div>
    </AdSlotWrapper>
  );
}
