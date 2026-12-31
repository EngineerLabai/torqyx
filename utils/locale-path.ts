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
    "/faq": "/sss",
    "/reference": "/referans",
    "/reference/civata-sikma-torku-tablosu": "/referans/civata-sikma-torku-tablosu",
    "/reference/kama-olculeri-ve-tolerans-tablosu": "/referans/kama-olculeri-ve-tolerans-tablosu",
    "/reference/celik-mekanik-ozellikleri-tablosu": "/referans/celik-mekanik-ozellikleri-tablosu",
    "/reference/metrik-dis-olculeri-tablosu": "/referans/metrik-dis-olculeri-tablosu",
    "/reference/iso-vg-viskozite-siniflari-tablosu": "/referans/iso-vg-viskozite-siniflari-tablosu",
    "/tools/parallel-key": "/tools/kama-hesabi",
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
    "/faq": "/faq",
    "/reference": "/reference",
    "/reference/civata-sikma-torku-tablosu": "/reference/bolt-tightening-torque-table",
    "/reference/kama-olculeri-ve-tolerans-tablosu": "/reference/parallel-key-size-and-tolerance-table",
    "/reference/celik-mekanik-ozellikleri-tablosu": "/reference/steel-mechanical-properties-table",
    "/reference/metrik-dis-olculeri-tablosu": "/reference/metric-thread-dimensions-table",
    "/reference/iso-vg-viskozite-siniflari-tablosu": "/reference/iso-vg-viscosity-grades-table",
    "/tools/parallel-key": "/tools/parallel-key-calculator",
    "/guides/akiskan-dinamigi-temelleri-boru-kanal-akisi": "/guides/fluid-dynamics-pipe-duct-flow",
    "/guides/civata-basi-sekilleri-ve-turleri": "/guides/bolt-head-styles-and-types",
    "/guides/cnc-makineleme-malzeme-secimi": "/guides/cnc-machining-material-selection",
    "/guides/doner-ekipman-dengeleme-titresim-kontrolu": "/guides/rotating-equipment-balancing-vibration-control",
    "/guides/helisel-yay-tasarimi-ve-kuvvet-grafigi-en-13906": "/guides/helical-spring-design-en-13906",
    "/guides/isi-yalitimi-termal-genlesme-rehberi": "/guides/thermal-insulation-expansion-guide",
    "/guides/kama-tasarimi-101": "/guides/parallel-key-design-101",
    "/guides/kaynakli-tasarim-guvenlik-maliyet": "/guides/welded-design-safety-and-cost",
    "/guides/kiris-egilme-ve-sehim-hesabi-euler-bernoulli": "/guides/beam-bending-deflection-euler-bernoulli",
    "/guides/korozyon-direnci-paslanmaz-celik-secimi": "/guides/corrosion-resistance-stainless-steel-selection",
    "/guides/makine-ogesi-omru-yorulma-rehberi": "/guides/machine-element-life-fatigue-guide",
    "/guides/malzeme-secimi-rehberi": "/guides/material-selection-guide",
    "/guides/pompa-turleri-secim-rehberi": "/guides/pump-types-selection-guide",
    "/guides/press-fit-baglantilari-tolerans-secimi": "/guides/press-fit-joints-tolerance-selection",
    "/guides/rulman-secimi-icin-hizli-rehber": "/guides/quick-bearing-selection-guide",
    "/guides/standart-birim-sistemi-rehberi": "/guides/standard-unit-systems-guide",
    "/guides/titanyum-alasimlari-rehberi": "/guides/titanium-alloys-selection-guide",
    "/guides/tolerans-zinciri-analizi-kotu-durum-ve-rss": "/guides/tolerance-stack-analysis-worst-case-rss",
    "/guides/tolerans-zinciri-ve-gdt-rehberi": "/guides/tolerance-stack-and-gdt-guide",
    "/guides/viskozite-siniflandirmasi-rehberi": "/guides/viscosity-classification-guide",
    "/guides/yuzey-isleme-yontemleri-rehberi": "/guides/surface-treatment-methods-guide",
    "/blog/bilyali-rulman-mi-makarali-rulman-mi": "/blog/ball-bearing-vs-roller-bearing",
    "/blog/boru-capi-seciminde-hiz-ve-basinc-dengesi": "/blog/pipe-sizing-velocity-pressure-balance",
    "/blog/civata-gevsemesinin-5-ana-nedeni": "/blog/5-main-causes-bolt-loosening",
    "/blog/civata-mukavemet-siniflari-8-8-10-9-12-9": "/blog/bolt-property-classes-8-8-10-9-12-9",
    "/blog/civata-on-yuku-vdi-2230": "/blog/bolt-preload-vdi-2230",
    "/blog/darcy-weisbach-boru-basinc-kaybi": "/blog/darcy-weisbach-pipe-pressure-loss",
    "/blog/din-931-ve-din-933-farki": "/blog/din-931-vs-din-933-difference",
    "/blog/dinamik-ve-statik-yuk-kapasitesi-c-ve-c0": "/blog/dynamic-static-load-rating-c-c0",
    "/blog/disli-modulu-nedir-nasil-secilir": "/blog/what-is-gear-module-how-to-select",
    "/blog/disli-omrunu-kisaltan-tasarim-hatalari": "/blog/gear-life-design-mistakes",
    "/blog/disli-orani-hesabi": "/blog/gear-ratio-calculation",
    "/blog/duz-disli-mi-helisel-disli-mi": "/blog/spur-gear-vs-helical-gear",
    "/blog/evolvent-dis-profili-nedir": "/blog/what-is-involute-gear-profile",
    "/blog/excel-ile-muhendislik-hesabi-yapmanin-7-riski": "/blog/7-risks-engineering-calculations-excel",
    "/blog/hidrolik-silindir-kuvveti-nasil-hesaplanir": "/blog/how-to-calculate-hydraulic-cylinder-force",
    "/blog/iso-din-vdi-standartlari-arasindaki-fark": "/blog/difference-iso-din-vdi-standards",
    "/blog/metrik-ve-inc-vida-adimi-farklari": "/blog/metric-vs-inch-thread-pitch-differences",
    "/blog/mil-gobek-baglantisi-kamali-flansli-gecme-cakma": "/blog/shaft-hub-connections-keyed-flanged-shrink",
    "/blog/motor-seciminde-tork-egrisi-nasil-okunur": "/blog/how-to-read-motor-torque-curve",
    "/blog/muhendislik-hesaplarinda-guvenlik-katsayisi": "/blog/factor-of-safety-engineering-calculations",
    "/blog/paslanmaz-celik-civata-mi-galvanizli-mi": "/blog/stainless-steel-vs-galvanized-bolts",
    "/blog/reduktor-seciminde-5-kriter": "/blog/5-criteria-gearbox-selection",
    "/blog/reynolds-sayisi-laminar-turbulansli-akis": "/blog/reynolds-number-laminar-turbulent-flow",
    "/blog/rulman-omru-l10-iso-281": "/blog/bearing-life-l10-iso-281",
    "/blog/rulman-toleranslari-iso-286-sistemi": "/blog/bearing-tolerances-iso-286-system",
    "/blog/saft-boyutlandirma-tork-burulma-gerilmesi": "/blog/shaft-sizing-torque-torsional-stress",
    "/blog/tork-anahtari-nasil-dogru-kullanilir": "/blog/how-to-use-torque-wrench-correctly",
    "/blog/tork-katsayisi-k-faktoru-nedir": "/blog/what-is-nut-factor-k-factor",
    "/blog/tork-ve-guc-arasindaki-fark": "/blog/difference-between-torque-and-power",
    "/blog/zincir-kasnak-sistemi-mi-disli-kutusu-mu": "/blog/chain-belt-drive-vs-gearbox",
    "/blog/m12-10-9-civata-sikma-torku-hesaplama": "/blog/m12-10-9-bolt-tightening-torque-calculation",
    "/blog/6205-rulman-l10-omru-hesaplama-ornegi": "/blog/6205-bearing-l10-life-calculation-example",
    "/blog/dn50-boru-basinc-kaybi-ornegi": "/blog/dn50-pipe-pressure-loss-calculation-example",
    "/blog/h7-g6-gecme-toleransi-bosluk-hesabi": "/blog/h7-g6-clearance-fit-tolerance-calculation",
    "/blog/42crmo4-c45-mil-malzemesi-secimi": "/blog/42crmo4-vs-c45-shaft-material-selection",
    "/blog/mil-burulma-gerilmesi-saft-capi-belirleme": "/blog/shaft-torsional-stress-diameter-sizing",
    "/blog/h7-p6-siki-gecme-cikartma-kuvveti": "/blog/h7-p6-interference-fit-removal-force",
    "/blog/paslanmaz-celik-civata-a2-70-a4-80-secimi": "/blog/stainless-steel-bolts-a2-70-vs-a4-80",
    "/blog/disli-modulu-secimi-kucuk-buyuk-karsilastirma": "/blog/gear-module-selection-small-vs-large",
    "/blog/hidrolik-silindir-boyutlandirma-itme-cekme-kuvveti": "/blog/hydraulic-cylinder-sizing-push-pull-force",
    "/blog/bukme-gerilmesi-konsol-kiris-hesabi": "/blog/cantilever-beam-bending-stress-deflection",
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

  const hashIndex = trimmed.indexOf("#");
  const hashSuffix = hashIndex >= 0 ? trimmed.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? trimmed.slice(0, hashIndex) : trimmed;

  const queryIndex = withoutHash.indexOf("?");
  const querySuffix = queryIndex >= 0 ? withoutHash.slice(queryIndex) : "";
  const rawPath = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;

  const normalized = normalizePath(rawPath || "/");
  const prefixedLocale = getLocaleFromPathname(normalized);
  const targetLocale = prefixedLocale ?? locale;
  const localizedBasePath = resolveLocalePublicPath(targetLocale, normalized);
  const resolved = localizedBasePath === "/" ? `/${targetLocale}` : `/${targetLocale}${localizedBasePath}`;
  return `${resolved}${querySuffix}${hashSuffix}`;
};

export const withLocalePrefix = (pathname: string, locale: Locale = DEFAULT_LOCALE) => {
  const base = stripLocaleFromPath(pathname);
  return localePath(locale, base);
};
