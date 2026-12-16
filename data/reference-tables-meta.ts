export type ReferenceTableMeta = {
  path:
    | "/reference/civata-sikma-torku-tablosu"
    | "/reference/kama-olculeri-ve-tolerans-tablosu"
    | "/reference/celik-mekanik-ozellikleri-tablosu"
    | "/reference/metrik-dis-olculeri-tablosu"
    | "/reference/iso-vg-viskozite-siniflari-tablosu";
  datePublished: string;
  dateModified: string;
  title: { tr: string; en: string };
  description: { tr: string; en: string };
};

export const REFERENCE_TABLE_METADATA: readonly ReferenceTableMeta[] = [
  {
    path: "/reference/civata-sikma-torku-tablosu",
    datePublished: "2026-04-15",
    dateModified: "2026-12-13",
    title: {
      tr: "Cıvata Sıkma Torku Tablosu (M3–M36)",
      en: "Metric Bolt Tightening Torque Table (M3–M36)",
    },
    description: {
      tr: "M3–M36 metrik cıvatalar için 8.8, 10.9 ve 12.9 kalitede ISO 898-1 proof yükü (c=0,75) ve T = K·F·d ile sıkma torku tablosu.",
      en: "Metric bolt tightening torque table for M3–M36 threads in classes 8.8, 10.9, and 12.9 using ISO 898-1 proof load (c=0.75) and T = K·F·d.",
    },
  },
  {
    path: "/reference/kama-olculeri-ve-tolerans-tablosu",
    datePublished: "2026-05-15",
    dateModified: "2026-12-13",
    title: {
      tr: "Paralel Kama Ölçüleri ve Tolerans Tablosu (DIN 6885-1)",
      en: "Parallel Key Size & Tolerance Table (DIN 6885-1)",
    },
    description: {
      tr: "6–500 mm mil çapları için DIN 6885-1 / ISO 773 kama b×h ölçüleri, t1/t2 kanal derinlikleri, P9/JS9 toleransları ve tork kapasitesi.",
      en: "DIN 6885-1 and ISO 773 parallel key table for 6–500 mm shafts: b×h sections, t1/t2 keyway depths, P9/JS9 tolerances, and torque capacity.",
    },
  },
  {
    path: "/reference/celik-mekanik-ozellikleri-tablosu",
    datePublished: "2026-12-01",
    dateModified: "2026-12-13",
    title: {
      tr: "Yapı ve Makine Çelikleri Mekanik Özellikler Tablosu",
      en: "Structural & Engineering Steels Mechanical Properties Table",
    },
    description: {
      tr: "S235, S355, C45, 42CrMo4, 304, 316L ve alüminyum alaşımları için akma (Re), çekme (Rm), elastisite modülü (E) ve yoğunluk tablosu.",
      en: "Mechanical properties table for S235, S355, C45, 42CrMo4, AISI 304/316L, and aluminum alloys: yield Re, UTS Rm, modulus E, and density.",
    },
  },
  {
    path: "/reference/metrik-dis-olculeri-tablosu",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    title: {
      tr: "ISO Metrik Vida Diş Ölçüleri Tablosu (M3–M24)",
      en: "ISO Metric Screw Thread Dimensions Table (M3–M24)",
    },
    description: {
      tr: "ISO 261 ve ISO 724 metrik kaba diş serisi (M3–M24) için hatve, gerilme alanı (As), kılavuz matkap çapı ve ISO 273 boşluk deliği ölçüleri.",
      en: "ISO 261 and ISO 724 metric coarse thread table (M3–M24): pitch, tensile stress area (As), tap drill diameter, and ISO 273 clearance holes.",
    },
  },
  {
    path: "/reference/iso-vg-viskozite-siniflari-tablosu",
    datePublished: "2026-12-01",
    dateModified: "2026-12-13",
    title: {
      tr: "ISO VG Viskozite Sınıfları Tablosu (ISO 3448)",
      en: "ISO VG Viscosity Grades Table (ISO 3448)",
    },
    description: {
      tr: "ISO 3448'e göre ISO VG 2–1500 için 40 °C kinematik viskozite değerleri, ±%10 sınırları (cSt / mm²/s) ve hidrolik-dişli kullanım alanları.",
      en: "ISO 3448 kinematic viscosity table from ISO VG 2 to ISO VG 1500 at 40 °C with ±10% limits (cSt / mm²/s) and gear/hydraulic uses.",
    },
  },
] as const;

export const getReferenceTableDates = (path: ReferenceTableMeta["path"]) => {
  const entry = REFERENCE_TABLE_METADATA.find((item) => item.path === path);
  if (!entry) return null;
  return {
    datePublished: entry.datePublished,
    dateModified: entry.dateModified,
    schemaPublished: `${entry.datePublished}T00:00:00Z`,
    schemaModified: `${entry.dateModified}T00:00:00Z`,
  };
};
