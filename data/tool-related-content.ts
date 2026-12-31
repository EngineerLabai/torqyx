export type ToolRelatedMapping = {
  guideSlugs?: string[];
  glossarySlugs?: string[];
};

/**
 * Explicit mapping between tools and related guides / glossary terms.
 * If a tool has no mapping or empty arrays, related blocks will NOT be rendered.
 */
export const TOOL_RELATED_CONTENT: Record<string, ToolRelatedMapping> = {
  "bolt-calculator": {
    guideSlugs: ["civata-basi-sekilleri-ve-turleri", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "unit-converter": {
    guideSlugs: ["standart-birim-sistemi-rehberi"],
    glossarySlugs: ["density"],
  },
  "sanity-check": {
    guideSlugs: ["standart-birim-sistemi-rehberi", "tolerans-zinciri-analizi-kotu-durum-ve-rss"],
    glossarySlugs: ["density"],
  },
  "basic-engineering": {
    guideSlugs: ["isi-yalitimi-termal-genlesme-rehberi"],
    glossarySlugs: ["density"],
  },
  "tolerance-lab": {
    guideSlugs: [
      "tolerans-zinciri-analizi-kotu-durum-ve-rss",
      "tolerans-zinciri-ve-gdt-rehberi",
      "press-fit-baglantilari-tolerans-secimi",
    ],
  },
  "param-chart": {
    guideSlugs: ["helisel-yay-tasarimi-ve-kuvvet-grafigi-en-13906"],
  },
  "simple-stress": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi", "kiris-egilme-ve-sehim-hesabi-euler-bernoulli"],
  },
  "bending-stress": {
    guideSlugs: ["kiris-egilme-ve-sehim-hesabi-euler-bernoulli", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "bolt-database": {
    guideSlugs: ["civata-basi-sekilleri-ve-turleri", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "compressor-cc": {
    guideSlugs: ["akiskan-dinamigi-temelleri-boru-kanal-akisi", "pompa-turleri-secim-rehberi"],
    glossarySlugs: ["density"],
  },
  "belt-length": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi", "doner-ekipman-dengeleme-titresim-kontrolu"],
  },
  "torque-power": {
    guideSlugs: ["kama-tasarimi-101", "doner-ekipman-dengeleme-titresim-kontrolu", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "bearing-life": {
    guideSlugs: ["rulman-secimi-icin-hizli-rehber", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "shaft-torsion": {
    guideSlugs: ["kama-tasarimi-101", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "parallel-key": {
    guideSlugs: ["kama-tasarimi-101", "press-fit-baglantilari-tolerans-secimi", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "fillet-weld": {
    guideSlugs: ["kaynakli-tasarim-guvenlik-maliyet"],
  },
  "pipe-pressure-loss": {
    guideSlugs: ["akiskan-dinamigi-temelleri-boru-kanal-akisi", "pompa-turleri-secim-rehberi"],
    glossarySlugs: ["head-loss", "hydraulic-diameter"],
  },
  "hydraulic-cylinder": {
    guideSlugs: ["akiskan-dinamigi-temelleri-boru-kanal-akisi", "pompa-turleri-secim-rehberi"],
    glossarySlugs: ["head-loss"],
  },
  "strength-statics": {
    guideSlugs: ["kiris-egilme-ve-sehim-hesabi-euler-bernoulli", "makine-ogesi-omru-yorulma-rehberi"],
  },
  "machine-elements": {
    guideSlugs: [
      "kama-tasarimi-101",
      "rulman-secimi-icin-hizli-rehber",
      "makine-ogesi-omru-yorulma-rehberi",
    ],
  },
  "fluids-hvac": {
    guideSlugs: ["akiskan-dinamigi-temelleri-boru-kanal-akisi", "pompa-turleri-secim-rehberi"],
    glossarySlugs: ["head-loss"],
  },
  "heat-energy": {
    guideSlugs: ["isi-yalitimi-termal-genlesme-rehberi"],
    glossarySlugs: ["density"],
  },
  "materials-manufacturing": {
    guideSlugs: [
      "malzeme-secimi-rehberi",
      "cnc-makineleme-malzeme-secimi",
      "yuzey-isleme-yontemleri-rehberi",
    ],
  },
  "production-project": {
    guideSlugs: ["cnc-makineleme-malzeme-secimi"],
  },
  "gear-design": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi", "viskozite-siniflandirmasi-rehberi"],
  },
  "gear-backlash": {
    guideSlugs: ["press-fit-baglantilari-tolerans-secimi", "tolerans-zinciri-ve-gdt-rehberi"],
  },
  "gear-contact-ratio": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi"],
  },
  "gear-force-torque": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi"],
  },
  "gear-helix-axial": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi", "rulman-secimi-icin-hizli-rehber"],
  },
  "gear-module": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi"],
  },
  "gear-ratio": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi", "doner-ekipman-dengeleme-titresim-kontrolu"],
  },
  "gear-viscosity": {
    guideSlugs: ["viskozite-siniflandirmasi-rehberi"],
  },
  "gear-weight": {
    guideSlugs: ["malzeme-secimi-rehberi"],
    glossarySlugs: ["density"],
  },
  "gear-simulations": {
    guideSlugs: ["makine-ogesi-omru-yorulma-rehberi"],
  },
  "sealing-guide": {
    guideSlugs: ["press-fit-baglantilari-tolerans-secimi"],
  },
  "coating-guide": {
    guideSlugs: ["korozyon-direnci-paslanmaz-celik-secimi", "yuzey-isleme-yontemleri-rehberi"],
  },
  "material-cards": {
    guideSlugs: [
      "malzeme-secimi-rehberi",
      "titanyum-alasimlari-rehberi",
      "korozyon-direnci-paslanmaz-celik-secimi",
    ],
  },
  "reference": {
    guideSlugs: ["standart-birim-sistemi-rehberi", "malzeme-secimi-rehberi"],
    glossarySlugs: ["density"],
  },
  "heat-treatment": {
    guideSlugs: ["malzeme-secimi-rehberi", "yuzey-isleme-yontemleri-rehberi"],
  },
};
