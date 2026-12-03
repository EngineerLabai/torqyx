/**
 * AdSlot — CLS-safe placeholder for future Google AdSense ad units.
 *
 * Rules (Evre 3.7):
 *  - No ad code is inserted here yet.
 *  - Fixed-height container prevents Cumulative Layout Shift when ads load.
 *  - Only render when the user has consented to the "advertising" cookie category.
 *  - Do NOT add this component to any page until AdSense is approved.
 *
 * Usage (future):
 *   <AdSlot slotId="1234567890" format="horizontal" />
 */

"use client";

import React from "react";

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
}

/**
 * Renders a fixed-height CLS-safe container.
 * When `enabled` is false (default) renders an invisible spacer — no layout shift.
 */
export default function AdSlot({
  format = "horizontal",
  className = "",
  enabled = false,
}: AdSlotProps) {
  const height = FORMAT_HEIGHTS[format];

  // Spacer only — no ad code until AdSense approval and consent are confirmed.
  return (
    <div
      aria-hidden="true"
      style={{ minHeight: height, width: "100%" }}
      className={`ad-slot-placeholder overflow-hidden ${enabled ? "ad-slot--enabled" : "ad-slot--disabled"} ${className}`}
      data-ad-format={format}
    >
      {/* Ad content will be injected here after AdSense approval. */}
    </div>
  );
}
