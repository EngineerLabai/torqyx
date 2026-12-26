/**
 * Pages that were merged into a stronger page on the same topic.
 *
 * Key: old internal path. Value: internal path that covers the topic now (a `#fragment` is allowed).
 * proxy.ts answers the old address, in both languages, with a permanent redirect. Keep entries here
 * for as long as the old address may still be linked or indexed.
 */
export const MOVED_PATHS: Readonly<Record<string, string>> = {
  // Articles that covered the same question twice
  "/blog/hidrolik-silindir-boyutlandirma-itme-cekme-kuvveti": "/blog/hidrolik-silindir-kuvveti-nasil-hesaplanir",
  "/blog/disli-modulu-secimi-kucuk-buyuk-karsilastirma": "/blog/disli-modulu-nedir-nasil-secilir",
  "/blog/mil-burulma-gerilmesi-saft-capi-belirleme": "/blog/saft-boyutlandirma-tork-burulma-gerilmesi",

  // Second landing page for the same gear calculators
  "/tools/gear-design/calculators": "/tools/gear-design",

  // Standards summaries, now part of the reference tables
  "/standards": "/reference",
  "/standards/threads": "/reference/metrik-dis-olculeri-tablosu",
  "/standards/materials": "/reference/celik-mekanik-ozellikleri-tablosu",
  "/standards/fluids": "/tools/pipe-pressure-loss",
  "/standards/fits": "/tools/tolerance-lab",

  // Glossary terms that a calculator, table, guide or article explains in depth
  "/glossary/stress": "/tools/simple-stress",
  "/glossary/strain": "/tools/simple-stress",
  "/glossary/shear-stress": "/tools/shaft-torsion",
  "/glossary/youngs-modulus": "/tools/bending-stress",
  "/glossary/bending-moment": "/tools/bending-stress",
  "/glossary/buckling": "/tools/strength-statics",
  "/glossary/hardness": "/tools/heat-treatment",
  "/glossary/tolerance": "/tools/tolerance-lab",
  "/glossary/thermal-conductivity": "/tools/basic-engineering",
  "/glossary/torque": "/tools/torque-power",
  "/glossary/backlash": "/tools/gear-design/calculators/backlash-calculator",
  "/glossary/welding": "/tools/fillet-weld",
  "/glossary/yield-strength": "/reference/celik-mekanik-ozellikleri-tablosu",
  "/glossary/tensile-strength": "/reference/celik-mekanik-ozellikleri-tablosu",
  "/glossary/viscosity": "/reference/iso-vg-viskozite-siniflari-tablosu",
  "/glossary/ductility": "/guides/malzeme-secimi-rehberi",
  "/glossary/fatigue": "/guides/makine-ogesi-omru-yorulma-rehberi",
  "/glossary/corrosion-resistance": "/guides/korozyon-direnci-paslanmaz-celik-secimi",
  "/glossary/interference": "/guides/press-fit-baglantilari-tolerans-secimi",
  "/glossary/gdt": "/guides/tolerans-zinciri-ve-gdt-rehberi",
  "/glossary/datum": "/guides/tolerans-zinciri-ve-gdt-rehberi",
  "/glossary/concentricity": "/guides/tolerans-zinciri-ve-gdt-rehberi",
  "/glossary/parallelism": "/guides/tolerans-zinciri-ve-gdt-rehberi",
  "/glossary/runout": "/guides/tolerans-zinciri-ve-gdt-rehberi",
  "/glossary/surface-finishing": "/guides/yuzey-isleme-yontemleri-rehberi",
  "/glossary/grinding": "/guides/yuzey-isleme-yontemleri-rehberi",
  "/glossary/cavitation": "/guides/pompa-turleri-secim-rehberi",
  "/glossary/resonance": "/guides/doner-ekipman-dengeleme-titresim-kontrolu",
  "/glossary/machining": "/guides/cnc-makineleme-malzeme-secimi",
  "/glossary/cnc": "/guides/cnc-makineleme-malzeme-secimi",
  "/glossary/factor-of-safety": "/blog/muhendislik-hesaplarinda-guvenlik-katsayisi",
  "/glossary/coefficient-of-friction": "/blog/tork-katsayisi-k-faktoru-nedir",
  "/glossary/clearance": "/blog/h7-g6-gecme-toleransi-bosluk-hesabi",
  "/glossary/reynolds-number": "/blog/reynolds-sayisi-laminar-turbulansli-akis",
  "/glossary/laminar-flow": "/blog/reynolds-sayisi-laminar-turbulansli-akis",
  "/glossary/turbulent-flow": "/blog/reynolds-sayisi-laminar-turbulansli-akis",
  "/glossary/iso": "/blog/iso-din-vdi-standartlari-arasindaki-fark",
  "/glossary/din": "/blog/iso-din-vdi-standartlari-arasindaki-fark",
  "/glossary/ansi": "/blog/iso-din-vdi-standartlari-arasindaki-fark",
  "/glossary/asme": "/blog/iso-din-vdi-standartlari-arasindaki-fark",
  "/glossary/astm": "/blog/iso-din-vdi-standartlari-arasindaki-fark",

  // Terms whose whole entry is now the definition on the glossary page
  "/glossary/casting": "/glossary#casting",
  "/glossary/forging": "/glossary#forging",
  "/glossary/rolling": "/glossary#rolling",
  "/glossary/additive-manufacturing": "/glossary#additive-manufacturing",
  "/glossary/voltage": "/glossary#voltage",
  "/glossary/resistance": "/glossary#resistance",
  "/glossary/power-factor": "/glossary#power-factor",
};
