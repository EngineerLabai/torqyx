import { DEFAULT_LOCALE, isLocale, type Locale } from "@/utils/locale";

const normalizePath = (value: string) => {
  if (!value) return "/";
  const next = value.startsWith("/") ? value : `/${value}`;
  if (next.length > 1 && next.endsWith("/")) {
    return next.replace(/\/+$/g, "");
  }
  return next === "" ? "/" : next;
};

const isExternalPath = (value: string) => {
  const trimmed = value.trim();
  return (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("mailto:") ||
    trimmed.startsWith("tel:") ||
    trimmed.startsWith("#")
  );
};

const LOCALE_PUBLIC_ALIASES = {
  tr: {
    "/hakkinda": "/hakkinda",
    "/metodoloji": "/metodoloji",
    "/sorumluluk-reddi": "/sorumluluk-reddi",
    "/gizlilik": "/gizlilik",
    "/cerez-politikasi": "/cerez-politikasi",
    "/kullanim-sartlari": "/kullanim-sartlari",
    "/satis-iade-teslimat": "/satis-iade-teslimat",
    "/iletisim": "/iletisim",
    "/editoryal-politika": "/editoryal-politika",
    "/reference/civata-sikma-torku-tablosu": "/referans/civata-sikma-torku-tablosu",
    "/reference/kama-olculeri-ve-tolerans-tablosu": "/referans/kama-olculeri-ve-tolerans-tablosu",
    "/reference/celik-mekanik-ozellikleri-tablosu": "/referans/celik-mekanik-ozellikleri-tablosu",
    "/reference/metrik-dis-olculeri-tablosu": "/referans/metrik-dis-olculeri-tablosu",
    "/reference/iso-vg-viskozite-siniflari-tablosu": "/referans/iso-vg-viskozite-siniflari-tablosu",
  },
  en: {
    "/hakkinda": "/about",
    "/metodoloji": "/methodology",
    "/sorumluluk-reddi": "/disclaimer",
    "/gizlilik": "/privacy",
    "/cerez-politikasi": "/cookies",
    "/kullanim-sartlari": "/terms",
    "/satis-iade-teslimat": "/sales-refunds-delivery",
    "/iletisim": "/contact",
    "/editoryal-politika": "/editorial-policy",
    "/reference/civata-sikma-torku-tablosu": "/reference/bolt-tightening-torque-table",
    "/reference/kama-olculeri-ve-tolerans-tablosu": "/reference/parallel-key-size-and-tolerance-table",
    "/reference/celik-mekanik-ozellikleri-tablosu": "/reference/steel-mechanical-properties-table",
    "/reference/metrik-dis-olculeri-tablosu": "/reference/metric-thread-dimensions-table",
    "/reference/iso-vg-viskozite-siniflari-tablosu": "/reference/iso-vg-viscosity-grades-table",
  },
} as const satisfies Record<Locale, Record<string, string>>;

const INTERNAL_ALIAS_LOOKUP: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const locale of Object.keys(LOCALE_PUBLIC_ALIASES) as Locale[]) {
    const localeAliases = LOCALE_PUBLIC_ALIASES[locale];
    for (const [internalPath, publicPath] of Object.entries(localeAliases)) {
      const normalizedInternalPath = normalizePath(internalPath);
      const normalizedPublicPath = normalizePath(publicPath);
      map[normalizedInternalPath] = normalizedInternalPath;
      map[normalizedPublicPath] = normalizedInternalPath;
    }
  }
  return map;
})();

export const getLocaleFromPathname = (pathname: string): Locale | null => {
  const normalized = normalizePath(pathname);
  const segment = normalized.split("/")[1];
  return isLocale(segment) ? segment : null;
};

export const stripLocaleFromPath = (pathname: string) => {
  const normalized = normalizePath(pathname);
  const parts = normalized.split("/").filter(Boolean);
  if (parts.length === 0) return "/";
  if (isLocale(parts[0])) {
    const rest = parts.slice(1).join("/");
    return rest ? `/${rest}` : "/";
  }
  return normalized;
};

export const resolveInternalPath = (pathname: string) => {
  const normalized = stripLocaleFromPath(pathname);
  if (normalized === "/author") return "/yazar";
  if (normalized.startsWith("/author/")) {
    return `/yazar/${normalized.slice("/author/".length)}`;
  }
  return INTERNAL_ALIAS_LOOKUP[normalized] ?? normalized;
};

export const resolveLocalePublicPath = (locale: Locale, pathname: string) => {
  const internalPath = resolveInternalPath(pathname);
  if (locale === "en") {
    if (internalPath === "/yazar") return "/author";
    if (internalPath.startsWith("/yazar/")) {
      return `/author/${internalPath.slice("/yazar/".length)}`;
    }
  }
  const localeAliases = LOCALE_PUBLIC_ALIASES[locale] as Record<string, string>;
  return localeAliases[internalPath] ?? internalPath;
};

export const localePath = (locale: Locale, pathname: string) => {
  if (!pathname) return `/${locale}`;
  const trimmed = pathname.trim();
  if (!trimmed) return `/${locale}`;
  if (isExternalPath(trimmed)) return trimmed;
  const normalized = normalizePath(trimmed);
  const prefixedLocale = getLocaleFromPathname(normalized);
  const targetLocale = prefixedLocale ?? locale;
  const localizedBasePath = resolveLocalePublicPath(targetLocale, normalized);
  if (localizedBasePath === "/") return `/${targetLocale}`;
  return `/${targetLocale}${localizedBasePath}`;
};

export const withLocalePrefix = (pathname: string, locale: Locale = DEFAULT_LOCALE) => {
  const base = stripLocaleFromPath(pathname);
  return localePath(locale, base);
};
