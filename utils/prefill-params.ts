/**
 * Reads calculator prefill values from the URL fragment, e.g. `#d=12&P=1.75`.
 *
 * Reference tables link every row to a calculator with that row's values. With a query string each
 * row was its own crawlable URL (276 copies of two calculators); a fragment keeps one URL per page.
 * Plain anchors such as `#support-form` give an empty set.
 */
export const readHashParams = (hash: string): URLSearchParams => {
  const value = hash.replace(/^#/, "");
  return new URLSearchParams(value.includes("=") ? value : "");
};
