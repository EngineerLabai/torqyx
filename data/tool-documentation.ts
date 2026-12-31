import type { Locale } from "@/utils/locale";
import type { LocalizedValue } from "@/utils/locale-values";
import { resolveLocalizedValue } from "@/utils/locale-values";
import { BOLT_VALIDATION_EXAMPLE, getNutFactorPreset } from "@/data/bolt-torque-policy";

export const TOOL_RELEASE_VERSION = "1.0";
export const TOOL_VERIFIED_AT = "2026-12-06";

/**
 * Git-derived lastUpdated dates (YYYY-MM-DD) for each catalog tool based on the
 * most recent commit modifying the tool's calculation logic, UI, content, or docs
 * (excluding badge-only commits).
 */
export const TOOL_LAST_UPDATED_BY_ID: Record<string, string> = {
  "bolt-calculator": "2026-12-31",
  "unit-converter": "2026-12-31",
  "sanity-check": "2026-12-13",
  "basic-engineering": "2026-12-31",
  "tolerance-lab": "2026-12-31",
  "param-chart": "2026-12-31",
  "simple-stress": "2026-12-26",
  "bending-stress": "2026-12-31",
  "bolt-database": "2026-12-26",
  "compressor-cc": "2026-12-31",
  "belt-length": "2026-12-31",
  "torque-power": "2026-12-31",
  "bearing-life": "2026-12-31",
  "shaft-torsion": "2026-12-31",
  "parallel-key": "2026-12-31",
  "fillet-weld": "2026-12-31",
  "pipe-pressure-loss": "2026-12-31",
  "hydraulic-cylinder": "2026-12-31",
  "strength-statics": "2026-12-26",
  "machine-elements": "2026-12-31",
  "fluids-hvac": "2026-12-31",
  "heat-energy": "2026-12-26",
  "materials-manufacturing": "2026-12-26",
  "production-project": "2026-12-26",
  "gear-design": "2026-12-26",
  "gear-backlash": "2026-12-26",
  "gear-contact-ratio": "2026-12-26",
  "gear-force-torque": "2026-12-26",
  "gear-helix-axial": "2026-12-26",
  "gear-module": "2026-12-31",
  "gear-ratio": "2026-12-31",
  "gear-viscosity": "2026-12-26",
  "gear-weight": "2026-12-26",
  "gear-simulations": "2026-12-13",
  "sealing-guide": "2026-12-26",
  "coating-guide": "2026-12-26",
  "material-cards": "2026-12-26",
  reference: "2026-12-13",
  "heat-treatment": "2026-12-26",
};

export const getToolLastUpdated = (toolId?: string | null): string =>
  (toolId && TOOL_LAST_UPDATED_BY_ID[toolId]) || TOOL_VERIFIED_AT;

const TR_MONTHS = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
] as const;

const EN_SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const formatVerifiedDate = (dateIso: string, locale: Locale): string => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso.trim());
  if (!match) return dateIso;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12) return dateIso;
  const monthLabel = locale === "tr" ? TR_MONTHS[month - 1] : EN_SHORT_MONTHS[month - 1];
  return `${day} ${monthLabel} ${year}`;
};

export const formatToolVersionBadge = (
  locale: Locale,
  version: string = TOOL_RELEASE_VERSION,
  verifiedAt: string = TOOL_VERIFIED_AT,
  hasAutomatedTests: boolean = false,
): string => {
  const cleanVersion = version.replace(/^v/i, "");
  const formattedDate = formatVerifiedDate(verifiedAt, locale);
  if (hasAutomatedTests) {
    return locale === "tr"
      ? `v${cleanVersion} · Son doğrulama: ${formattedDate}`
      : `v${cleanVersion} · Last verified: ${formattedDate}`;
  }
  return locale === "tr"
    ? `v${cleanVersion} · Son güncelleme: ${formattedDate}`
    : `v${cleanVersion} · Last updated: ${formattedDate}`;
};

export type ToolDocumentationValidationRow = {
  input: string;
  expectedOutput: string;
};

export type ToolDocumentationExample = {
  title: string;
  rows: ToolDocumentationValidationRow[];
  note?: string;
};

export type ToolDocumentationEntry = {
  scope: LocalizedValue<string>;
  assumptionsAndUnits: LocalizedValue<string[]>;
  limits: LocalizedValue<string[]>;
  referenceStandards: LocalizedValue<string[]>;
  validationExamples: LocalizedValue<ToolDocumentationExample[]>;
  version: string;
  verifiedAt: string;
  lastUpdated: string;
};

export type ResolvedToolDocumentation = {
  isSpecific: boolean;
  scope: string;
  assumptionsAndUnits: string[];
  limits: string[];
  referenceStandards: string[];
  validationExamples: ToolDocumentationExample[];
  version: string;
  verifiedAt: string;
  lastUpdated: string;
};

export const TOOL_DOCUMENTATION_TEMPLATE: ToolDocumentationEntry = {
  scope: {
    tr: "Bu araç belirli bir mühendislik problemi için girdileri alır ve standart tabanlı hesap sonucu üretir.",
    en: "This tool accepts engineering inputs for a defined problem and returns a documented calculation result.",
  },
  assumptionsAndUnits: {
    tr: [
      "SI birimleri esas alınır; girişler arası birim uyumu kullanıcı tarafında doğrulanmalıdır.",
      "Hesap adımları deterministik formül akışı ile çalışır (aynı girdi = aynı çıktı).",
      "Malzeme ve çevre koşulları için varsayılan değerler kullanılıyorsa proje değerleri ile güncellenmelidir.",
    ],
    en: [
      "SI units are the baseline; input unit consistency must be verified by the user.",
      "The calculation path is deterministic (same inputs = same outputs).",
      "If default material/environment values are used, replace them with project-specific values.",
    ],
  },
  limits: {
    tr: [
      "Araç ön boyutlandırma ve teknik kontrol amaçlıdır; final tasarım onayı yerine geçmez.",
      "Değer aralığı dışına çıkan girdilerde sonuç yorumundan önce girdi kalitesi kontrol edilmelidir.",
    ],
    en: [
      "This tool is intended for preliminary sizing and technical checks, not final design approval.",
      "When inputs are outside expected ranges, validate input quality before interpreting outputs.",
    ],
  },
  referenceStandards: {
    tr: [],
    en: [],
  },
  validationExamples: {
    tr: [],
    en: [],
  },
  version: TOOL_RELEASE_VERSION,
  verifiedAt: TOOL_VERIFIED_AT,
  lastUpdated: "2026-03-04",
};

export const toolDocumentationById: Partial<Record<string, ToolDocumentationEntry>> = {
  "bolt-calculator": {
    scope: {
      tr: "Cıvata gerilme alanı, ön yük (preload) ve sıkma torku tahmini hesaplar.",
      en: "Calculates bolt stress area, preload estimate, and tightening torque estimate.",
    },
    assumptionsAndUnits: {
      tr: [
        "SI birimleri kullanılır (N, mm, MPa, Nm).",
        "Diş geometrisi ve sürtünme katsayısı için tipik değerler kullanılır; uygulamaya göre güncellenmelidir.",
        "Malzeme sınıfı mekanik özellikleri ISO 898-1 referansına göre yorumlanır.",
      ],
      en: [
        "SI units are used (N, mm, MPa, Nm).",
        "Thread geometry and friction values use typical defaults and must be adjusted per application.",
        "Material grade mechanical properties are interpreted against ISO 898-1 references.",
      ],
    },
    limits: {
      tr: [
        "Tork-preload ilişkisi sürtünmeye yüksek hassastır; gerçek montajda kalibrasyon gerekir.",
        "Dinamik yorulma, gevşeme ve servis sıcaklığı etkileri bu hızlı modelde sınırlıdır.",
      ],
      en: [
        "Torque-preload relation is highly friction-sensitive; real assembly requires calibration.",
        "Dynamic fatigue, relaxation, and service temperature effects are limited in this quick model.",
      ],
    },
    referenceStandards: {
      tr: ["ISO 898-1", "Shigley's Mechanical Engineering Design", "Machinery's Handbook", "ISO 68-1 / ISO 261 (metrik diş temel referansları)"],
      en: ["ISO 898-1", "Shigley's Mechanical Engineering Design", "Machinery's Handbook", "ISO 68-1 / ISO 261 (metric thread baseline references)"],
    },
    validationExamples: {
      tr: [
        {
          title: "M10 - 8.8 sınıfı cıvata kontrolü (c = 0,75, K = 0,20)",
          rows: [
            {
              input: `d=${BOLT_VALIDATION_EXAMPLE.d} mm, p=${BOLT_VALIDATION_EXAMPLE.P} mm, ${BOLT_VALIDATION_EXAMPLE.grade} (S_p=${BOLT_VALIDATION_EXAMPLE.Sp} MPa), c=${BOLT_VALIDATION_EXAMPLE.c}, K=${BOLT_VALIDATION_EXAMPLE.K} (${getNutFactorPreset(BOLT_VALIDATION_EXAMPLE.preset)?.label.tr ?? BOLT_VALIDATION_EXAMPLE.preset})`,
              expectedOutput: `As=${BOLT_VALIDATION_EXAMPLE.As} mm², Fi=${BOLT_VALIDATION_EXAMPLE.FiKn} kN, T=${BOLT_VALIDATION_EXAMPLE.torqueNm} N·m`,
            },
          ],
          note: "Kesin tork değeri için T = K·F_i·d bağıntısındaki K faktörünün saha dağılımını (±%25 ve üzeri) dikkate alın ve tork anahtarı kalibrasyonu yapın. Kritik bağlantılarda tam VDI 2230 hesabı veya üretici verisi kullanın.",
        },
      ],
      en: [
        {
          title: "M10 - Class 8.8 check (c = 0.75, K = 0.20)",
          rows: [
            {
              input: `d=${BOLT_VALIDATION_EXAMPLE.d} mm, p=${BOLT_VALIDATION_EXAMPLE.P} mm, ${BOLT_VALIDATION_EXAMPLE.grade} (S_p=${BOLT_VALIDATION_EXAMPLE.Sp} MPa), c=${BOLT_VALIDATION_EXAMPLE.c}, K=${BOLT_VALIDATION_EXAMPLE.K} (${getNutFactorPreset(BOLT_VALIDATION_EXAMPLE.preset)?.label.en ?? BOLT_VALIDATION_EXAMPLE.preset})`,
              expectedOutput: `As=${BOLT_VALIDATION_EXAMPLE.As} mm², Fi=${BOLT_VALIDATION_EXAMPLE.FiKn} kN, T=${BOLT_VALIDATION_EXAMPLE.torqueNm} N·m`,
            },
          ],
          note: "Account for ±25%+ field scatter in nut factor K and verify wrench calibration. For critical joints, perform a full VDI 2230 calculation or use manufacturer data.",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["bolt-calculator"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["bolt-calculator"],
  },
  "bearing-life": {
    scope: {
      tr: "Dinamik yük kapasitesi C, eşdeğer yük P, rulman tipi ve devirden temel L10/L10h ömrünü; a1 katsayısından ayarlanmış Lna tahminini üretir.",
      en: "Calculates basic L10/L10h life from dynamic capacity C, equivalent load P, bearing type, and speed, then applies the a1 factor for an adjusted Lna estimate.",
    },
    assumptionsAndUnits: {
      tr: [
        "C ve P değerleri aynı yük biriminde girilir; sonuç L10 için milyon devir, L10h için saat olarak gösterilir.",
        "Sabit yük ve sabit devir varsayılır; bilyalı rulman için p=3, makaralı rulman için p=10/3 kullanılır.",
        "a1 katsayısı, temel L10 değerine uygulanan kullanıcı girdisidir; gerçek güvenilirlik ve çalışma koşulları ayrıca doğrulanmalıdır.",
      ],
      en: [
        "Enter C and P in the same load unit; L10 is reported in million revolutions and L10h in hours.",
        "The model assumes constant load and speed; p=3 is used for ball bearings and p=10/3 for roller bearings.",
        "a1 is a user-supplied multiplier for the basic L10 value; actual reliability and operating conditions need separate verification.",
      ],
    },
    limits: {
      tr: [
        "Yağlama, kirlenme, hizasızlık, sıcaklık, montaj ve değişken yük etkileri bu hızlı modelde ayrıntılı olarak çözülmez.",
        "L10 sonucu rulman seçimi veya servis ömrü garantisi değildir; üretici kataloğu ve proje yük spektrumu ile kontrol edilmelidir.",
      ],
      en: [
        "Lubrication, contamination, misalignment, temperature, mounting, and variable-load effects are not resolved in this quick model.",
        "The L10 result is not a bearing-selection or service-life guarantee; verify it with the manufacturer catalog and project load spectrum.",
      ],
    },
    referenceStandards: {
      tr: ["ISO 281 (rulman ömrü hesapları)", "Rulman üreticisinin katalog verileri ve proje şartnamesiyle doğrulama"],
      en: ["ISO 281 (rolling bearing life calculations)", "Verification against manufacturer catalog data and the project specification"],
    },
    validationExamples: {
      tr: [
        {
          title: "Temel L10 kontrolü",
          rows: [
            { input: "C=25 kN, P=10 kN, bilyalı, n=1500 rpm, a1=1", expectedOutput: "L10=15,625 milyon devir; L10h≈173,6 saat" },
          ],
          note: "Sonucu gerçek yük spektrumu, üretici verileri ve uygulanabilir proje koşullarıyla ayrıca kontrol edin.",
        },
      ],
      en: [
        {
          title: "Basic L10 check",
          rows: [
            { input: "C=25 kN, P=10 kN, ball bearing, n=1500 rpm, a1=1", expectedOutput: "L10=15.625 million revolutions; L10h≈173.6 hours" },
          ],
          note: "Cross-check the result against the actual load spectrum, manufacturer data, and project conditions.",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["bearing-life"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["bearing-life"],
  },
  "hydraulic-cylinder": {
    scope: {
      tr: "Basınç, piston/mil çapı ve debiden ileri-geri kuvveti, hızı ve ideal hidrolik gücü hesaplar.",
      en: "Calculates extend/retract force, speed, and ideal hydraulic power from pressure, bore/rod diameters, and flow.",
    },
    assumptionsAndUnits: {
      tr: [
        "Basınç bar, çaplar mm ve debi L/dk girilir; kuvvet kN, hız mm/s ve güç kW olarak gösterilir.",
        "İleri kuvvet piston alanı, geri kuvvet halka alanı ile; hızlar debinin ilgili alana bölünmesiyle hesaplanır.",
        "İdeal modelde basınç sabit ve akışkan sıkıştırılamaz kabul edilir; silindir verimi hesaba katılmadıysa gerçek kayıplar ayrıca eklenmelidir.",
      ],
      en: [
        "Enter pressure in bar, diameters in mm, and flow in L/min; results are shown in kN, mm/s, and kW.",
        "Extend force uses the bore area, retract force uses the annulus area, and speed is flow divided by the relevant area.",
        "The ideal model assumes constant pressure and incompressible flow; account for real efficiency losses separately when required.",
      ],
    },
    limits: {
      tr: [
        "Valf, hat, kaçak, sürtünme, sıkışabilirlik ve dinamik basınç değişimleri temel hesapta modellenmez.",
        "Mil çapı piston çapından küçük olmalı; nihai komponent seçimi üretici datası, devre şeması ve güvenlik gerekleriyle doğrulanmalıdır.",
      ],
      en: [
        "Valve, line, leakage, friction, compressibility, and transient pressure effects are outside this baseline calculation.",
        "The rod diameter must be smaller than the bore; verify final component selection against supplier data, the circuit, and safety requirements.",
      ],
    },
    referenceStandards: {
      tr: ["ISO 6020 (hidrolik silindir boyutlandırma referansı)", "Üretici katalog verileri ve devre tasarım şartlarıyla doğrulama"],
      en: ["ISO 6020 (hydraulic cylinder sizing reference)", "Verification against manufacturer data and circuit design requirements"],
    },
    validationExamples: {
      tr: [
        {
          title: "İleri-geri alan kontrolü",
          rows: [
            { input: "p=160 bar, D=80 mm, d=45 mm, Q=25 L/dk", expectedOutput: "İleri kuvvet≈80,4 kN; geri kuvvet≈55,0 kN" },
          ],
          note: "Gerçek kuvvet için verim, sürtünme ve devre basınç kayıplarını ayrıca değerlendirin.",
        },
      ],
      en: [
        {
          title: "Extend/retract area check",
          rows: [
            { input: "p=160 bar, D=80 mm, d=45 mm, Q=25 L/min", expectedOutput: "Extend force≈80.4 kN; retract force≈55.0 kN" },
          ],
          note: "For real force, account separately for efficiency, friction, and circuit pressure losses.",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["hydraulic-cylinder"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["hydraulic-cylinder"],
  },
  "shaft-torsion": {
    scope: {
      tr: "Dairesel ve homojen bir mil için tork, çap, uzunluk ve kayma modülünden burulma gerilmesi, kutupsal atalet ve dönme açısını hesaplar.",
      en: "Calculates torsional shear stress, polar moment, and twist angle for a circular homogeneous shaft from torque, diameter, length, and shear modulus.",
    },
    assumptionsAndUnits: {
      tr: [
        "Tork N·m, çap ve uzunluk mm, kayma modülü GPa ve isteğe bağlı izin verilen gerilme MPa girilir.",
        "Katı dairesel kesit ve elastik davranış varsayılır; τ=16T/(πd³), θ=TL/(JG) kullanılır.",
        "Dönme açısı dereceye çevrilir; izin verilen gerilme verilirse basit bir gerilme oranı gösterilir.",
      ],
      en: [
        "Enter torque in N·m, diameter and length in mm, shear modulus in GPa, and optional allowable shear stress in MPa.",
        "The model assumes a solid circular section and elastic behavior; it uses τ=16T/(πd³) and θ=TL/(JG).",
        "Twist is converted to degrees; when an allowable stress is supplied, a simple stress ratio is shown.",
      ],
    },
    limits: {
      tr: [
        "Çentik, kama kanalı, eğilme, birleşik yük, plastik davranış ve yorulma etkileri bu temel burulma modelinde yoktur.",
        "Mil çapı ve malzeme seçimi, gerçek yük spektrumu, bağlantı detayları ve proje güvenlik kriterleriyle doğrulanmalıdır.",
      ],
      en: [
        "Notches, keyways, bending, combined loading, plastic behavior, and fatigue are outside this baseline torsion model.",
        "Verify shaft sizing against the real load spectrum, connection details, material data, and project safety criteria.",
      ],
    },
    referenceStandards: {
      tr: ["Shigley, Mechanical Engineering Design (burulma ve mil tasarımı için mühendislik referansı)", "Proje malzeme verileri ve ilgili tasarım şartlarıyla doğrulama"],
      en: ["Shigley, Mechanical Engineering Design (engineering reference for torsion and shaft design)", "Verification against project material data and applicable design requirements"],
    },
    validationExamples: {
      tr: [
        {
          title: "Katı dairesel mil kontrolü",
          rows: [
            { input: "T=250 N·m, d=30 mm, L=800 mm, G=80 GPa", expectedOutput: "τ≈47,16 MPa; θ≈1,801°" },
          ],
          note: "Şaftın gerçek geometrisi, bağlantı zayıflıkları ve birleşik yükleri ayrıca değerlendirin.",
        },
      ],
      en: [
        {
          title: "Solid circular shaft check",
          rows: [
            { input: "T=250 N·m, d=30 mm, L=800 mm, G=80 GPa", expectedOutput: "τ≈47.16 MPa; θ≈1.801°" },
          ],
          note: "Evaluate the actual geometry, connection discontinuities, and combined loads separately.",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["shaft-torsion"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["shaft-torsion"],
  },
  "parallel-key": {
    scope: {
      tr: "Mil çapı, tork ve kama boyundan göbekteki yüzey basıncını, kamadaki kesme gerilmesini, gereken en kısa standart boyu ve taşınabilen torku hesaplar.",
      en: "Calculates the pressure on the hub, the shear stress in the key, the shortest standard length that works, and the torque capacity from shaft diameter, torque, and key length.",
    },
    assumptionsAndUnits: {
      tr: [
        "Uzunluklar mm, tork N·m, gerilme MPa girilir.",
        "Basınç, kamanın göbekte kalan yüksekliği (h − t₁) ve taşıyan boyu üzerinde eşit dağılır.",
        "Taşıyan boy en çok 1,3 · d alınır. İki kama, tek kamanın 1,5 katını taşır.",
      ],
      en: [
        "Lengths are in mm, torque in N·m, and stress in MPa.",
        "The pressure is even over the key height in the hub (h − t₁) and the loaded length.",
        "At most 1.3 · d counts as loaded length. Two keys carry 1.5 times as much as one.",
      ],
    },
    limits: {
      tr: [
        "Yönü sürekli değişen tork, sürtünme korozyonu ve göbeğin et kalınlığı hesaba girmez.",
        "Milin kama kanalındaki yorulma dayanımı ayrıca kontrol edilmelidir (DIN 743).",
      ],
      en: [
        "Constantly reversing torque, fretting, and the wall thickness of the hub are not covered.",
        "Check the fatigue strength of the shaft at the keyway separately (DIN 743).",
      ],
    },
    referenceStandards: {
      tr: ["DIN 6892:2025-10, C yöntemi", "DIN 6885-1:2021-11", "ISO 773"],
      en: ["DIN 6892:2025-10, method C", "DIN 6885-1:2021-11", "ISO 773"],
    },
    validationExamples: {
      tr: [
        {
          title: "40 mm mil, 12 × 8 × 56 mm A tipi kama",
          rows: [{ input: "T = 200 N·m, K_A = 1,25, çelik göbek 100 MPa", expectedOutput: "p = 94,7 MPa; τ = 23,7 MPa; taşınabilen tork 211 N·m" }],
          note: "Elle: 12.500 N / (3 mm · 44 mm) = 94,7 MPa.",
        },
      ],
      en: [
        {
          title: "40 mm shaft, 12 × 8 × 56 mm form A key",
          rows: [{ input: "T = 200 N·m, K_A = 1.25, steel hub 100 MPa", expectedOutput: "p = 94.7 MPa; τ = 23.7 MPa; torque capacity 211 N·m" }],
          note: "By hand: 12,500 N / (3 mm · 44 mm) = 94.7 MPa.",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["parallel-key"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["parallel-key"],
  },
  "unit-converter": {
    scope: {
      tr: "Uzunluk, kuvvet, basınç, enerji, tork ve güç değerlerini sabit katsayılarla çevirir.",
      en: "Converts length, force, pressure, energy, torque, and power with fixed factors.",
    },
    assumptionsAndUnits: {
      tr: [
        "Dönüşümler SI tabanlı referans birim üzerinden yapılır.",
        "Girdiler sayısal kabul edilir; birim sembol tutarlılığı kullanıcı tarafından sağlanır.",
        "Yuvarlama yalnızca gösterim içindir; hesaplama içeride tam hassasiyete yakın yapılır.",
      ],
      en: [
        "Conversions run through SI-base reference units.",
        "Inputs are numeric; unit-symbol consistency is provided by the user.",
        "Rounding is display-only; internal conversion keeps practical numeric precision.",
      ],
    },
    limits: {
      tr: [
        "Sıcaklık birimleri yoktur: °C, °F ve K arasında yalnız çarpan değil, kayma da vardır.",
        "Standart dışı birimler veya proje için özel katsayılar bu araç kapsamında değildir.",
      ],
      en: [
        "There are no temperature units: °C, °F, and K differ by an offset, not only by a factor.",
        "Non-standard or project-specific conversion factors are out of scope for this tool.",
      ],
    },
    referenceStandards: {
      tr: ["SI Brochure (BIPM)", "ISO 80000"],
      en: ["SI Brochure (BIPM)", "ISO 80000"],
    },
    validationExamples: {
      tr: [
        {
          title: "Birim dönüşüm kontrolü",
          rows: [
            { input: "1000 mm", expectedOutput: "1 m" },
            { input: "1 bar", expectedOutput: "100000 Pa" },
          ],
        },
      ],
      en: [
        {
          title: "Unit conversion check",
          rows: [
            { input: "1000 mm", expectedOutput: "1 m" },
            { input: "1 bar", expectedOutput: "100000 Pa" },
          ],
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["unit-converter"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["unit-converter"],
  },
  "pipe-pressure-loss": {
    scope: {
      tr: "Boru içindeki akış için Reynolds sayısı, sürtünme katsayısı ve basınç kaybını hesaplar.",
      en: "Calculates Reynolds number, friction factor, and pressure loss for internal pipe flow.",
    },
    assumptionsAndUnits: {
      tr: [
        "Model Darcy-Weisbach yaklaşımına dayanır; SI birimleri kullanılır (m, kg/s, Pa).",
        "Akışkan özellikleri seçilen sıcaklıkta sabit kabul edilir (hızlı hesap varsayımı).",
        "Pürüzlülük, çap ve uzunluk girdileri düz boru segmenti mantığıyla yorumlanır.",
      ],
      en: [
        "The model is based on Darcy-Weisbach; SI units are used (m, kg/s, Pa).",
        "Fluid properties are treated as constant at selected conditions (quick-check assumption).",
        "Roughness, diameter, and length inputs follow straight-pipe segment logic.",
      ],
    },
    limits: {
      tr: [
        "Çok fazlı akış, ani genişleme/daralma ve lokal kayıplar bu temel modelde sınırlıdır.",
        "Yüksek sıcaklıkta viskozite değişimi ve kompresibilite etkileri ayrı doğrulama gerektirir.",
      ],
      en: [
        "Multiphase flow, abrupt expansion/contraction, and local losses are limited in this baseline model.",
        "High-temperature viscosity shifts and compressibility effects require additional verification.",
      ],
    },
    referenceStandards: {
      tr: ["Darcy-Weisbach yaklaşımı", "EN ISO 5167 (ölçüm/akış referansı)", "VDI 2048 (uygulama notları)"],
      en: ["Darcy-Weisbach approach", "EN ISO 5167 (flow/measurement reference)", "VDI 2048 (application notes)"],
    },
    validationExamples: {
      tr: [
        {
          title: "Su hattı hızlı kontrolü",
          rows: [
            {
              input: "Q=2,0 L/s, D=50 mm, L=20 m, pürüzlülük=0,045 mm",
              expectedOutput: "Re > 4000, basınç kaybı yaklaşık 8-15 kPa aralığı",
            },
          ],
          note: "Gerçek sistemde lokal kayıp katsayıları (dirsek, vana) eklenmelidir.",
        },
      ],
      en: [
        {
          title: "Water line quick check",
          rows: [
            {
              input: "Q=2.0 L/s, D=50 mm, L=20 m, roughness=0.045 mm",
              expectedOutput: "Re > 4000, pressure drop around 8-15 kPa",
            },
          ],
          note: "For real systems, include local loss coefficients (elbows, valves).",
        },
      ],
    },
    version: TOOL_RELEASE_VERSION,
    verifiedAt: TOOL_LAST_UPDATED_BY_ID["pipe-pressure-loss"],
    lastUpdated: TOOL_LAST_UPDATED_BY_ID["pipe-pressure-loss"],
  },
};

const buildFallbackDocumentation = (toolTitle: string, toolId: string): ToolDocumentationEntry => {
  const unifiedDate = getToolLastUpdated(toolId);
  return {
    ...TOOL_DOCUMENTATION_TEMPLATE,
    verifiedAt: unifiedDate,
    lastUpdated: unifiedDate,
    scope: {
      tr: `${toolTitle} aracı bu araç tipine ait temel mühendislik hesabını yapar ve sonucu izlenebilir formatta sunar.`,
      en: `${toolTitle} performs the core engineering calculation for this tool type and presents results in a traceable format.`,
    },
  };
};

export const getToolDocumentation = ({
  toolId,
  locale,
  toolTitle,
}: {
  toolId: string;
  locale: Locale;
  toolTitle: string;
}): ResolvedToolDocumentation => {
  const entry = toolDocumentationById[toolId] ?? buildFallbackDocumentation(toolTitle, toolId);
  const unifiedDate = getToolLastUpdated(toolId);
  return {
    isSpecific: Boolean(toolDocumentationById[toolId]),
    scope: resolveLocalizedValue(entry.scope, locale) ?? "",
    assumptionsAndUnits: resolveLocalizedValue(entry.assumptionsAndUnits, locale) ?? [],
    limits: resolveLocalizedValue(entry.limits, locale) ?? [],
    referenceStandards: resolveLocalizedValue(entry.referenceStandards, locale) ?? [],
    validationExamples: resolveLocalizedValue(entry.validationExamples, locale) ?? [],
    version: entry.version,
    verifiedAt: unifiedDate,
    lastUpdated: unifiedDate,
  };
};

export const DETAILED_TOOL_DOCUMENTATION_COUNT = Object.keys(toolDocumentationById).length;

export const getToolVersionInfo = (toolId?: string): { version: string; verifiedAt: string; lastUpdated: string } => {
  const entry = toolId ? toolDocumentationById[toolId] : undefined;
  const unifiedDate = getToolLastUpdated(toolId);
  return {
    version: entry?.version ?? TOOL_DOCUMENTATION_TEMPLATE.version,
    verifiedAt: unifiedDate,
    lastUpdated: unifiedDate,
  };
};
