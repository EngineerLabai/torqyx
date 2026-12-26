import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";

export const ROUTES = {
  home: "/",
  tools: "/tools",
  guides: "/guides",
  glossary: "/glossary",
  powerDrives: "/tools/power-drives",
  fastenersStrength: "/tools/fasteners-strength",
  fluidsHeat: "/tools/fluids-heat",
  manufacturingTolerance: "/tools/manufacturing-tolerance",
  utilities: "/tools/utilities",
  torquePower: "/tools/torque-power",
  boltCalculator: "/tools/bolt-calculator",
  boltSizeTorque: "/tools/bolt-size-torque",
  unitConverter: "/tools/unit-converter",
  sanityCheck: "/tools/sanity-check",
  reference: "/reference",
  boltTorqueTable: "/reference/civata-sikma-torku-tablosu",
  threadTable: "/reference/metrik-dis-olculeri-tablosu",
  keyTable: "/reference/kama-olculeri-ve-tolerans-tablosu",
  steelTable: "/reference/celik-mekanik-ozellikleri-tablosu",
  viscosityTable: "/reference/iso-vg-viskozite-siniflari-tablosu",
  projectHub: "/project-hub",
  qualityTools: "/quality-tools",
  fixtureTools: "/fixture-tools",
  community: "/faq",
  qa: "/faq",
  faq: "/faq",
  support: "/iletisim",
  contact: "/iletisim",
  privacy: "/gizlilik",
  cookies: "/cerez-politikasi",
  terms: "/kullanim-sartlari",
  salesPolicy: "/satis-iade-teslimat",
  about: "/hakkinda",
  methodology: "/metodoloji",
  editorialPolicy: "/editoryal-politika",
  disclaimer: "/sorumluluk-reddi",
  sitemap: "/sitemap.xml",
  blog: "/blog",
} as const;

export type RouteKey = keyof typeof ROUTES;

/** Routes that must never receive a locale prefix (served from root). */
const ROOT_ONLY_ROUTES: ReadonlySet<RouteKey> = new Set(["sitemap"] as RouteKey[]);

export const getRoute = (key: RouteKey, locale?: Locale) =>
  ROOT_ONLY_ROUTES.has(key) ? ROUTES[key] : withLocalePrefix(ROUTES[key], locale);
