"use client";

import { useLocale } from "@/components/i18n/LocaleProvider";
import { formatNumberFixed } from "@/utils/number-format";

/** Writes results in the page language: 1,234.5 and 85.3% in English, 1.234,5 and %85,3 in Turkish. */
export function useNumberFormat() {
  const { locale } = useLocale();
  const num = (value: number | null | undefined, digits: number) => formatNumberFixed(value, locale, digits);
  const percent = (value: number, digits: number) =>
    locale === "tr" ? `%${num(value, digits)}` : `${num(value, digits)}%`;
  return { num, percent };
}
