// Draws the figures of the articles: public/images/blog/<slug>.<tr|en>.svg
// Run: node scripts/generate-article-figures.mjs
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { number, svg } from "./article-figures/lib.mjs";
import * as a from "./article-figures/figures-a.mjs";
import * as b from "./article-figures/figures-b.mjs";
import * as c from "./article-figures/figures-c.mjs";

export const FIGURES = {
  "42crmo4-c45-mil-malzemesi-secimi": c.shaftSteels,
  "6205-rulman-l10-omru-hesaplama-ornegi": c.life6205,
  "bukme-gerilmesi-konsol-kiris-hesabi": c.cantilever,
  "dn50-boru-basinc-kaybi-ornegi": c.dn50,
  "h7-g6-gecme-toleransi-bosluk-hesabi": c.fitG6,
  "h7-p6-siki-gecme-cikartma-kuvveti": c.fitP6,
  "m12-10-9-civata-sikma-torku-hesaplama": c.m12Torque,
  "paslanmaz-celik-civata-a2-70-a4-80-secimi": c.stainlessClasses,
  "bilyali-rulman-mi-makarali-rulman-mi": a.bearingChoice,
  "boru-capi-seciminde-hiz-ve-basinc-dengesi": a.pipeSizing,
  "civata-gevsemesinin-5-ana-nedeni": a.boltLoosening,
  "civata-mukavemet-siniflari-8-8-10-9-12-9": a.boltClasses,
  "civata-on-yuku-vdi-2230": a.jointDiagram,
  "darcy-weisbach-boru-basinc-kaybi": a.darcy,
  "din-931-ve-din-933-farki": a.din931,
  "dinamik-ve-statik-yuk-kapasitesi-c-ve-c0": a.loadRatings,
  "disli-modulu-nedir-nasil-secilir": a.gearModule,
  "disli-omrunu-kisaltan-tasarim-hatalari": a.gearLife,
  "disli-orani-hesabi": a.gearRatio,
  "duz-disli-mi-helisel-disli-mi": a.spurHelical,
  "evolvent-dis-profili-nedir": a.involute,
  "excel-ile-muhendislik-hesabi-yapmanin-7-riski": a.spreadsheet,
  "hidrolik-silindir-kuvveti-nasil-hesaplanir": a.hydraulicCylinder,
  "iso-din-vdi-standartlari-arasindaki-fark": b.standardNames,
  "metrik-ve-inc-vida-adimi-farklari": b.threadPitch,
  "mil-gobek-baglantisi-kamali-flansli-gecme-cakma": b.shaftHub,
  "motor-seciminde-tork-egrisi-nasil-okunur": b.motorCurve,
  "muhendislik-hesaplarinda-guvenlik-katsayisi": b.safetyFactor,
  "paslanmaz-celik-civata-mi-galvanizli-mi": b.zincLife,
  "reduktor-seciminde-5-kriter": b.gearboxDrive,
  "reynolds-sayisi-laminar-turbulansli-akis": b.reynolds,
  "rulman-omru-l10-iso-281": b.bearingLife,
  "rulman-toleranslari-iso-286-sistemi": b.bearingFits,
  "saft-boyutlandirma-tork-burulma-gerilmesi": b.shaftTorsion,
  "tork-anahtari-nasil-dogru-kullanilir": b.crossPattern,
  "tork-katsayisi-k-faktoru-nedir": b.torqueShares,
  "tork-ve-guc-arasindaki-fark": b.torquePower,
  "zincir-kasnak-sistemi-mi-disli-kutusu-mu": b.chainBelt,
};

/** SVG source of one figure, with the labels in the given language. */
export function renderFigure(slug, locale) {
  return svg(
    FIGURES[slug]({
      s: (tr, en) => (locale === "tr" ? tr : en),
      n: (value, digits) => number(value, locale, digits),
    }),
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const out = path.join(process.cwd(), "public", "images", "blog");
  for (const slug of Object.keys(FIGURES)) {
    for (const locale of ["tr", "en"]) {
      await fs.writeFile(path.join(out, `${slug}.${locale}.svg`), renderFigure(slug, locale));
    }
  }
  console.log(`[article-figures] ${Object.keys(FIGURES).length * 2} files written`);
}
