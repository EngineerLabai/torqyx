import type { Locale } from "@/utils/locale";
import { getToolVersionInfo } from "@/data/tool-documentation";

export const toolCategories = ["Mechanical", "Automotive", "General Engineering"] as const;
export type ToolCategory = (typeof toolCategories)[number];

export const toolTags = [
  "pressure",
  "torque",
  "flow",
  "thermal",
  "units",
  "validation",
  "sensitivity",
  "montecarlo",
  "engineering",
] as const;
export type ToolTag = (typeof toolTags)[number];

export const toolTypes = ["calculator", "bundle", "guide"] as const;
export type ToolType = (typeof toolTypes)[number];

export type ToolAccess = "free" | "beta";
export const toolStatuses = ["verified", "experimental"] as const;
export type ToolStatus = (typeof toolStatuses)[number];

export type ToolCatalogItem = {
  id: string;
  type: ToolType;
  access: ToolAccess;
  status: ToolStatus;
  validationStandard?: string;
  featured?: boolean;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  description: string;
  titleEn?: string;
  seoTitleEn?: string;
  seoDescriptionEn?: string;
  descriptionEn?: string;
  href: string;
  category?: ToolCategory;
  tags?: ToolTag[];
  version?: string;
  verifiedAt?: string;
  lastUpdated?: string;
  hasAutomatedTests?: boolean;
  showsFormula?: boolean;
};

type ToolCatalogBaseItem = Omit<
  ToolCatalogItem,
  "access" | "status" | "validationStandard" | "hasAutomatedTests" | "showsFormula"
>;

const TOOLS_WITH_AUTOMATED_TESTS = new Set<string>([
  "bolt-calculator",
  "unit-converter",
  "sanity-check",
  "basic-engineering",
  "tolerance-lab",
  "param-chart",
  "compressor-cc",
  "belt-length",
  "torque-power",
  "bearing-life",
  "shaft-torsion",
  "parallel-key",
  "fillet-weld",
  "pipe-pressure-loss",
  "hydraulic-cylinder",
  "gear-module",
  "gear-backlash",
  "gear-contact-ratio",
  "gear-force-torque",
  "gear-helix-axial",
  "gear-ratio",
  "gear-viscosity",
  "gear-weight",
]);

const TOOLS_WITHOUT_FORMULAS = new Set<string>([
  "coating-guide",
  "heat-treatment",
  "material-cards",
  "reference",
]);

const toolAccessById: Partial<Record<string, ToolAccess>> = {};

const toolStatusById: Partial<Record<string, ToolStatus>> = {
  "sanity-check": "verified",
  "gear-simulations": "experimental",
  "gear-weight": "experimental",
  "production-project": "verified",
  "coating-guide": "verified",
};

const toolValidationStandardById: Partial<Record<string, string>> = {
  "gear-simulations": "DIN / AGMA",
  "production-project": "VDI 3423",
  "coating-guide": "ISO 12944",
};

const toolCatalogBase: ToolCatalogBaseItem[] = [
  {
    id: "bolt-calculator",
    type: "calculator",
    featured: true,
    title: "Cıvata Ön Yük ve Sıkma Torku Hesaplayıcı",
    description: "ISO 898-1 değerleriyle gerilme alanı, montaj ön yükü ve T = K·F·d ile sıkma torku. K, yağlama ve kaplamayı kapsayan ampirik tork faktörüdür.",
    titleEn: "Bolt Preload and Tightening Torque Calculator",
    descriptionEn: "Tensile stress area from ISO 898-1, assembly preload, and tightening torque via T = K·F·d, where K is an empirical nut factor covering lubrication and coating.",
    href: "/tools/bolt-calculator",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "unit-converter",
    type: "calculator",
    featured: true,
    title: "Mühendislik Birim Dönüştürücü",
    description: "Uzunluk, kuvvet, basınç, tork, güç ve enerji birimleri arasında hassas SI ve emperyal mühendislik birim dönüşümleri yapın.",
    titleEn: "Engineering Unit Converter",
    descriptionEn: "Convert engineering units accurately across length, force, pressure, torque, power, and energy in SI and imperial systems.",
    href: "/tools/unit-converter",
    category: "General Engineering",
  },
  {
    id: "sanity-check",
    type: "calculator",
    featured: true,
    title: "Mühendislik Kontrol ve Doğrulama Laboratuvarı",
    description: "Mekanik formül değişkenlerini, boyutsal birim tutarlılığını ve büyüklük mertebelerini tek arayüzde doğrulayıp kontrol edin.",
    titleEn: "Engineering Sanity Check Lab",
    descriptionEn: "Verify engineering formulas, dimensional unit consistency, and order-of-magnitude results in a single validation workspace.",
    href: "/tools/sanity-check",
    category: "General Engineering",
    tags: ["units", "validation", "sensitivity", "montecarlo", "engineering"],
  },
  {
    id: "basic-engineering",
    type: "calculator",
    title: "Basit Isı İletimi ve Isı Akışı Hesabı",
    description: "Fourier ısı iletim yasası ile düzlemsel katmanlarda termal iletkenlik, sıcaklık farkı ve iletimle ısı transferi akısını hesaplayın.",
    titleEn: "Basic Heat Conduction Calculator",
    descriptionEn: "Calculate conductive heat transfer rate and heat flux across planar walls using Fourier law and material thermal conductivity.",
    href: "/tools/basic-engineering",
    category: "General Engineering",
    tags: ["thermal"],
  },
  {
    id: "tolerance-lab",
    type: "calculator",
    featured: true,
    title: "Tolerans Yığını ve Zincir Analizi (Tolerance Lab)",
    description: "Doğrusal montaj zincirlerinde en kötü durum (Worst-Case) ve istatistiksel RSS yöntemleriyle toplam boşluk ve tolerans analizi yapın.",
    titleEn: "Tolerance Stack-up Analysis Lab",
    descriptionEn: "Analyze 1D linear tolerance stacks using Worst-Case and statistical RSS methods to predict assembly gaps and dimensional variations.",
    href: "/tools/tolerance-lab",
    category: "Mechanical",
    tags: ["validation", "sensitivity", "engineering"],
  },
  {
    id: "param-chart",
    type: "calculator",
    title: "Yay Sabiti ve Kuvvet-Deplasman Grafiği",
    description: "Hooke yasasına göre helisel yay sabiti, sıkışma miktarı ve yay kuvveti ilişkisini interaktif F-x eğrisi üzerinde görselleştirin.",
    titleEn: "Spring Rate & Force-Deflection Calculator",
    descriptionEn: "Enter spring rate and displacement to get the spring force and the force-deflection curve from Hooke's law.",
    seoTitle: "Yay Kuvveti Hesaplama: F = k · x ve Kuvvet Grafiği",
    seoDescription: "Yay sabitini ve yer değiştirmeyi girin, yay kuvvetini ve kuvvet-yol grafiğini görün. Formül, çözümlü örnekler ve sık yapılan hatalar.",
    href: "/tools/param-chart",
    category: "Mechanical",
  },
  {
    id: "simple-stress",
    type: "calculator",
    title: "Çekme ve Basma Gerilmesi Hesabı",
    description: "Eksenel yük altındaki çubukta gerilme, uzama ve akmaya karşı emniyet katsayısı hesabı. S235, S355, C45, 42CrMo4, 304 ve 6082-T6 değerleriyle.",
    titleEn: "Tensile & Compressive Stress Calculator",
    descriptionEn: "Calculate axial normal stress, elastic deformation, and factor of safety for bars under tensile or compressive mechanical loads.",
    href: "/tools/simple-stress",
    category: "Mechanical",
    tags: ["pressure"],
  },
  {
    id: "bending-stress",
    type: "calculator",
    title: "Kiriş Eğilme Gerilmesi ve Sehim Hesabı",
    description: "Basit mesnetli veya ankastre kirişlerde eğilme momenti, atalet momenti, maksimum normal gerilme ve elastik sehim miktarını hesaplayın.",
    titleEn: "Beam Bending Stress & Deflection Calculator",
    descriptionEn: "Calculate maximum bending stress, section modulus, and deflection for simply supported and cantilever beams under transverse loads.",
    href: "/tools/bending-stress",
    category: "Mechanical",
    tags: ["pressure"],
  },
  {
    id: "bolt-database",
    type: "guide",
    title: "Metrik ve İnç Cıvata Standartları Veri Merkezi",
    description: "ISO, DIN ve ANSI standartlarında M1.6-M64 metrik ve UNC/UNF inç cıvata adımları, gerilme alanları ve anahtar ağzı ölçü tabloları.",
    titleEn: "Metric & Imperial Bolt Standards Data Center",
    descriptionEn: "Access thread pitch, stress area, clearance hole, and hex head dimensions for ISO, DIN, and ANSI metric and imperial fasteners.",
    href: "/tools/bolt-database",
    category: "Mechanical",
  },
  {
    id: "compressor-cc",
    type: "calculator",
    title: "Kompresör Silindir Hacmi ve CC Hesabı",
    description: "Piston çapı, strok uzunluğu ve silindir adedine göre deplasman hacmini (cc) ve çalışma devrine bağlı teorik debiyi hesaplayın.",
    titleEn: "Compressor Displacement & CC Calculator",
    descriptionEn: "Calculate reciprocating compressor cylinder displacement (cc), swept volume, and theoretical volumetric flow rate from bore and stroke.",
    href: "/tools/compressor-cc",
    category: "Automotive",
    tags: ["flow"],
  },
  {
    id: "belt-length",
    type: "calculator",
    title: "Kasnak Kayışı Uzunluğu ve Sarma Açısı",
    description: "Açık kayış düzeninde iki kasnak çapı ve eksenler arası mesafeye göre kayış hatve uzunluğunu, sarma açısını ve germe payını hesaplayın.",
    titleEn: "Pulley Belt Length and Wrap Angle Calculator",
    descriptionEn: "Calculate open belt pitch length, small pulley wrap angle, and center distance installation allowances for two-pulley belt drives.",
    href: "/tools/belt-length",
    category: "Mechanical",
    tags: ["engineering"],
  },
  {
    id: "torque-power",
    type: "calculator",
    featured: true,
    title: "Güç, Tork ve Devir Hesabı (kW, Nm, RPM)",
    description: "Döner millerde mil gücü (kW/HP), tork (Nm) ve dönme devri (RPM) arasındaki mekanik ilişkiyi hesaplayıp birimler arası çevrim yapın.",
    titleEn: "Power, Torque & RPM Calculator",
    descriptionEn: "Calculate rotational power (kW/HP), torque (Nm), and angular speed (RPM) for rotating shafts with instant mechanical unit conversions.",
    seoTitle: "Tork Hesaplama: Güç ve Devirden Nm (T = 9550·P/n)",
    seoDescription: "kW ve d/dak girin, torku N·m olarak bulun. Tork ve devirden motor gücü, HP çevrimi, verim payı ve çözümlü örnekler.",
    href: "/tools/torque-power",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "bearing-life",
    type: "calculator",
    title: "Rulman Ömrü Hesabı (ISO 281 L10 / L10h)",
    description: "ISO 281 standardına göre dinamik yük kapasitesi (C), eşdeğer radyal yük (P) ve devir ile rulman temel anma ömrünü ve saat cinsinden ömrünü hesaplayın.",
    titleEn: "Bearing Life Calculator (ISO 281 L10 / L10h)",
    descriptionEn: "Calculate bearing rating life in million revolutions (L10) and operating hours (L10h) from dynamic capacity and load using ISO 281.",
    href: "/tools/bearing-life",
    category: "Mechanical",
    tags: ["engineering"],
  },
  {
    id: "shaft-torsion",
    type: "calculator",
    title: "Mil Burulma Gerilmesi ve Burulma Açısı Hesabı",
    description: "Dairesel dolu veya delikli millerde uygulanan tork, kutupsal atalet momenti ve kayma modülüne göre kayma gerilmesi ve burulma açısını hesaplayın.",
    titleEn: "Shaft Torsional Stress & Twist Angle Calculator",
    descriptionEn: "Calculate shear stress, polar moment of inertia, and angle of twist for solid and hollow shafts subjected to torsional torque loads.",
    href: "/tools/shaft-torsion",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "parallel-key",
    type: "calculator",
    title: "Kama Hesabı: Ezilme, Kesme ve Kama Boyu",
    description: "Mil çapını ve torku girin. DIN 6885-1'e uyan kamayı, göbekteki basıncı, kesme gerilmesini, gereken en kısa boyu ve taşınabilen torku görün.",
    seoDescription: "Paralel kama (feder) için ezilme ve kesme hesabı: mil çapından kama ölçüsü, gereken boy ve taşınabilen tork. DIN 6892 yöntemi, çözümlü örnek ve tablo.",
    titleEn: "Parallel Key Calculator: Bearing and Shear Stress",
    descriptionEn: "Enter the shaft diameter and torque. See the matching DIN 6885-1 key, the pressure on the hub, the shear stress, the shortest key that works, and the torque it can carry.",
    seoDescriptionEn: "Check a parallel key for bearing pressure and shear stress. Get the DIN 6885-1 key size, the length you need, and the torque it carries, with a worked example.",
    href: "/tools/parallel-key",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "fillet-weld",
    type: "calculator",
    title: "Köşe Kaynak Boyutlandırma ve Gerilme Hesabı",
    description: "Yük, kaynak boyu ve izin verilen gerilmeden köşe kaynağın kenar boyunu (z) ve boğaz kalınlığını (a) bulun ya da mevcut kaynağı kontrol edin.",
    titleEn: "Fillet Weld Sizing & Stress Calculator",
    descriptionEn: "Find the leg size (z) and throat (a) of a fillet weld from the load, weld length, and allowable stress, or check an existing weld.",
    href: "/tools/fillet-weld",
    category: "Mechanical",
    tags: ["engineering"],
  },
  {
    id: "pipe-pressure-loss",
    type: "calculator",
    featured: true,
    title: "Boru Basınç Kaybı Hesabı (Darcy-Weisbach)",
    description: "Dairesel boruda akış hızını, Reynolds sayısını, sürtünme katsayısını (Swamee-Jain) ve basınç kaybını Darcy-Weisbach formülüyle hesaplayın.",
    titleEn: "Pipe Pressure Drop Calculator (Darcy-Weisbach)",
    descriptionEn: "Calculate flow velocity, Reynolds number, friction factor, and major pressure drop in pipes using the Darcy-Weisbach equation.",
    href: "/tools/pipe-pressure-loss",
    category: "General Engineering",
    tags: ["flow", "pressure"],
  },
  {
    id: "hydraulic-cylinder",
    type: "calculator",
    title: "Hidrolik Silindir Kuvvet, Hız ve Debi Hesabı",
    description: "Piston ve mil çapı, çalışma basıncı ve giriş debisine göre silindir ileri/geri itme-çekme kuvvetlerini ve çevrim hızlarını hesaplayın.",
    titleEn: "Hydraulic Cylinder Force, Speed & Flow Calculator",
    descriptionEn: "Calculate extension and retraction forces, operating speeds, and required flow rates from hydraulic pressure and cylinder bore/rod dimensions.",
    href: "/tools/hydraulic-cylinder",
    category: "Mechanical",
    tags: ["pressure", "flow"],
  },
  {
    id: "strength-statics",
    type: "bundle",
    title: "Mukavemet ve Statik Hesaplama Araçları",
    description: "Çekme gerilmesi, kiriş eğilmesi, burulma ve Euler burkulma analizleri için mekanik mukavemet hesaplayıcıları koleksiyonu.",
    titleEn: "Strength & Statics Engineering Tools",
    descriptionEn: "Engineering calculation tools for axial stress, beam bending, shaft torsion, and column buckling based on standard mechanics principles.",
    href: "/tools/strength-statics",
    category: "Mechanical",
    tags: ["pressure"],
  },
  {
    id: "machine-elements",
    type: "bundle",
    title: "Makine Elemanları Hesaplama Paketi",
    description: "Cıvata bağlantıları, rulman ömrü, mil burulması, kaynak dikişleri ve kayış kasnak sistemleri için temel makine elemanı hesaplayıcıları.",
    titleEn: "Machine Elements Calculation Suite",
    descriptionEn: "Standard design calculators for bolted joints, bearing life, shaft stress, welded connections, and belt-pulley power transmission systems.",
    href: "/tools/machine-elements",
    category: "Mechanical",
  },
  {
    id: "fluids-hvac",
    type: "bundle",
    title: "Akışkanlar Mekaniği ve HVAC Hesaplayıcıları",
    description: "Boru içi hidrolik basınç kayıpları, Reynolds sayısı, laminer-türbülanslı akış rejimi ve havalandırma kanalı hız hesaplama araçları.",
    titleEn: "Fluid Dynamics & HVAC Calculators",
    descriptionEn: "Practical fluid mechanics calculators for pipe pressure drop, Reynolds number flow regimes, friction factors, and duct velocity sizing.",
    href: "/tools/fluids-hvac",
    category: "General Engineering",
    tags: ["flow", "pressure"],
  },
  {
    id: "heat-energy",
    type: "bundle",
    title: "Isı Transferi ve Termodinamik Hesaplayıcıları",
    description: "Tek katmanlı katı iletim ısı akısı, logaritmik ortalama sıcaklık farkı (LMTD) ve temel termal enerji denge hesaplayıcıları.",
    titleEn: "Heat Transfer & Energy Calculators",
    descriptionEn: "Thermal calculation suite for conductive heat flux, logarithmic mean temperature difference (LMTD), and thermal energy exchange rates.",
    href: "/tools/heat-energy",
    category: "General Engineering",
    tags: ["thermal"],
  },
  {
    id: "materials-manufacturing",
    type: "bundle",
    title: "Malzeme ve İmalat Mühendisliği Araçları",
    description: "ISO 286 tolerans geçmeleri, metal talaş kaldırma kesme parametreleri, sertlik dönüşümleri ve mekanik malzeme seçim referansları.",
    titleEn: "Materials & Manufacturing Engineering Tools",
    descriptionEn: "Engineering tools for ISO 286 fits and tolerances, machining speeds and feeds, material hardness scales, and mechanical properties.",
    href: "/tools/materials-manufacturing",
    category: "General Engineering",
  },
  {
    id: "production-project",
    type: "bundle",
    title: "Üretim ve Proje Planlama Araçları",
    description: "İmalat hatları için Takt süresi, OEE (Toplam Ekipman Etkinliği), çevrim süresi ve parti üretim kapasitesi planlama hesaplayıcıları.",
    titleEn: "Production & Project Planning Tools",
    descriptionEn: "Manufacturing calculators for Takt time, Overall Equipment Effectiveness (OEE), cycle time, and production line capacity planning.",
    href: "/tools/production-project",
    category: "General Engineering",
  },
  {
    id: "gear-design",
    type: "guide",
    title: "Kapsamlı Dişli Tasarımı ve Mukavemet Rehberi",
    description: "Düz ve helis dişliler için modül seçimi, evolvent diş profili geometrisi, temas oranı ve ISO 6336 diş dibi eğilme mukavemeti rehberi.",
    titleEn: "Comprehensive Gear Design & Strength Guide",
    descriptionEn: "Engineering reference for spur and helical gear geometry, module sizing, involute tooth profiles, contact ratio, and ISO 6336 rating.",
    href: "/tools/gear-design",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "gear-backlash",
    type: "calculator",
    title: "Dişli Boşluğu (Backlash) Hesabı",
    description: "Eksenler arası mesafe sapmaları ve diş kalınlığı toleranslarına göre düz dişlilerde radyal ve teğetsel diş boşluğunu (backlash) hesaplayın.",
    titleEn: "Gear Backlash Calculation",
    descriptionEn: "Calculate normal and circumferential backlash in spur and helical gears based on center distance tolerance and tooth thickness variation.",
    href: "/tools/gear-design/calculators/backlash-calculator",
    category: "Mechanical",
  },
  {
    id: "gear-contact-ratio",
    type: "calculator",
    title: "Dişli Kavrama Oranı Hesabı",
    description: "Düz ve helis dişlilerde ortalama kaç diş çiftinin aynı anda yük taşıdığını bulun: profil kavrama oranı, örtme oranı ve toplamı.",
    titleEn: "Gear Contact Ratio Calculator",
    descriptionEn: "Find how many tooth pairs carry the load at the same time in spur and helical gears: profile contact ratio, overlap ratio, and total.",
    href: "/tools/gear-design/calculators/contact-ratio-calculator",
    category: "Mechanical",
  },
  {
    id: "gear-force-torque",
    type: "calculator",
    title: "Dişli Kuvvet ve Tork Analizi",
    description: "Aktarılan mil gücü ve devir üzerinden dişli teğetsel, radyal ve normal kavrama kuvvetleri ile mil tork değerlerini hesaplayın.",
    titleEn: "Gear Tooth Force & Torque Analysis",
    descriptionEn: "Calculate tangential, radial, and normal gear mesh forces along with transmitted shaft torque from mechanical power and rotational speed.",
    href: "/tools/gear-design/calculators/force-torque-calculator",
    category: "Mechanical",
    tags: ["torque"],
  },
  {
    id: "gear-helix-axial",
    type: "calculator",
    title: "Helis Dişli Eksenel Kuvvet Hesabı",
    description: "Helis dişlilerde teğetsel kuvvet ve helis açısına (β) bağlı eksenel itme kuvvetini hesaplayıp rulman yataklama yüklerini belirleyin.",
    titleEn: "Helical Gear Axial Force Calculator",
    descriptionEn: "Calculate thrust load, normal force, and transmitted torque in helical gear pairs from tangential mesh force and helix angle.",
    href: "/tools/gear-design/calculators/helix-axial-calculator",
    category: "Mechanical",
  },
  {
    id: "gear-module",
    type: "calculator",
    title: "Dişli Modül ve Geometri Hesabı",
    description: "Standart ISO modül (m) ve diş sayısına göre bölüm dairesi, diş üstü, diş dibi çapları ve temel dişli geometrisi boyutlarını hesaplayın.",
    titleEn: "Gear Module & Geometry Calculator",
    descriptionEn: "Compute pitch diameter, addendum, dedendum, and full gear tooth geometry dimensions from standard ISO module and tooth count.",
    href: "/tools/gear-design/calculators/module-calculator",
    category: "Mechanical",
  },
  {
    id: "gear-ratio",
    type: "calculator",
    title: "Dişli Oranı ve Çıkış Devri Hesabı",
    description: "Pinyon ve dişli çark diş sayıları veya kademeli dişli kutusu oranları ile toplam redüksiyon oranını ve çıkış mil devrini hesaplayın.",
    titleEn: "Gear Ratio & Output Speed Calculator",
    descriptionEn: "Calculate exact gear reduction ratios, stage speeds, and output shaft RPM from driver and driven tooth numbers in single and compound stages.",
    href: "/tools/gear-design/calculators/ratio-calculator",
    category: "Mechanical",
  },
  {
    id: "gear-viscosity",
    type: "calculator",
    title: "Dişli Kutusu Yağ Viskozitesi Seçimi",
    description: "Çevre sıcaklığı, dişli hatve dairesi teğetsel hızı ve yük seviyesine göre endüstriyel kapalı dişli kutuları için ISO VG yağ vizkozitesini belirleyin.",
    titleEn: "Gearbox Oil Viscosity Selection",
    descriptionEn: "Determine recommended ISO VG lubricant viscosity grade for industrial gearboxes based on pitch-line velocity, load, and ambient temperature.",
    href: "/tools/gear-design/calculators/viscosity-selector",
    category: "Mechanical",
  },
  {
    id: "gear-weight",
    type: "calculator",
    title: "Dişli Gövdesi Ağırlık Optimizasyonu",
    description: "Dolu silindirik gövde, web flanşı ve hafifletme delikleri parametreleriyle dişli çark kütlesini ve atalet momentini hesaplayıp optimize edin.",
    titleEn: "Gear Body Weight Optimization",
    descriptionEn: "Estimate mass reduction, web dimensions, and polar moment of inertia for lightened gear wheels using hub, web, and lightening hole parameters.",
    href: "/tools/gear-design/calculators/weight-optimization",
    category: "Mechanical",
  },
  {
    id: "gear-simulations",
    type: "bundle",
    title: "Dişli İmalatı ve Profil Simülasyonları",
    description: "Azdırma, FELLOW planyalama ve taşlama imalat yöntemlerinde evolvent diş formu oluşumunu ve alt kesme (undercutting) sınırlarını inceleyin.",
    titleEn: "Gear Manufacturing & Profile Simulations",
    descriptionEn: "Interactive simulations for involute tooth generation, hobbing, Fellows shaping kinematics, and undercutting limit verification.",
    href: "/tools/gear-design/simulations",
    category: "Mechanical",
  },
  {
    id: "sealing-guide",
    type: "guide",
    title: "Endüstriyel Sızdırmazlık ve O-Ring Seçim Rehberi",
    description: "Statik ve dinamik sızdırmazlık uygulamalarında O-Ring kanal boyutları, sıkışma yüzdeleri, NBR-FKM malzeme uyumluluğu ve basınç sınırları.",
    titleEn: "Industrial Sealing & O-Ring Selection Guide",
    descriptionEn: "Design guide for O-ring groove dimensions, compression ratios, gland tolerances, fluid compatibility, and pressure ratings in static and dynamic seals.",
    href: "/tools/sealing-guide",
    category: "General Engineering",
  },
  {
    id: "coating-guide",
    type: "guide",
    title: "Yüzey İşlem ve Korozyon Koruma Kaplama Rehberi",
    description: "Çinko kaplama, nikel, eloksal, fosfat ve sert krom yüzey işlemlerinde korozyon direnci, kaplama kalınlıkları ve ISO tuz testi standartları.",
    titleEn: "Surface Treatment & Corrosion Coating Guide",
    descriptionEn: "Selection guide for zinc plating, anodizing, nickel, and phosphate coatings detailing corrosion resistance, layer thickness, and salt spray hours.",
    href: "/tools/coating-guide",
    category: "General Engineering",
  },
  {
    id: "material-cards",
    type: "guide",
    title: "Mühendislik Malzemeleri Mekanik Özellik Kartları",
    description: "İmalat çelikleri, paslanmaz çelikler, alüminyum ve bronz alaşımları için akma, çekme mukavemeti, sertlik ve elastisite modülü referans kartları.",
    titleEn: "Engineering Materials Mechanical Properties Cards",
    descriptionEn: "Quick property reference cards for carbon steels, stainless steels, and aluminum alloys covering yield strength, tensile limits, and hardness.",
    href: "/tools/material-cards",
    category: "General Engineering",
  },
  {
    id: "reference",
    type: "guide",
    title: "Mekanik Mühendislik Hızlı Referans Merkezi",
    description: "Makine tasarımında sık kullanılan vida adımları, sürtünme katsayıları, malzeme yoğunlukları ve temel mühendislik formül tabloları.",
    titleEn: "Mechanical Engineering Quick Reference Center",
    descriptionEn: "Consolidated reference sheets for thread pitches, friction coefficients, material density tables, and fundamental mechanical formulas.",
    href: "/reference",
    category: "General Engineering",
    tags: ["engineering", "units"],
  },
  {
    id: "heat-treatment",
    type: "guide",
    title: "Çelik Isıl İşlem ve Sertleştirme Rehberi",
    description: "Islah, sementasyon, nitrasyon ve indüksiyonla sertleştirme süreçlerinde östenitleme sıcaklıkları, menevişleme eğrileri ve elde edilen sertlikler.",
    titleEn: "Steel Heat Treatment & Hardening Processes Guide",
    descriptionEn: "Reference guide for steel hardening, tempering curves, case hardening, and nitriding temperatures, hardness ranges, and microstructure changes.",
    href: "/tools/heat-treatment",
    category: "General Engineering",
  },
];

export const toolCatalog: ToolCatalogItem[] = toolCatalogBase.map((tool) => {
  const versionInfo = getToolVersionInfo(tool.id);
  return {
    ...tool,
    access: toolAccessById[tool.id] ?? "free",
    status: toolStatusById[tool.id] ?? "verified",
    version: versionInfo.version,
    verifiedAt: versionInfo.verifiedAt,
    lastUpdated: versionInfo.lastUpdated,
    validationStandard: toolValidationStandardById[tool.id],
    hasAutomatedTests: TOOLS_WITH_AUTOMATED_TESTS.has(tool.id),
    showsFormula: !TOOLS_WITHOUT_FORMULAS.has(tool.id),
  };
});

/** Reachable by address only: unfinished, so it is not listed, recommended or searchable. */
const UNLISTED_TOOL_IDS = new Set<string>(["gear-simulations"]);

export const listedTools = toolCatalog.filter((tool) => !UNLISTED_TOOL_IDS.has(tool.id));

export const isToolAutomatedTested = (toolId?: string | null): boolean =>
  Boolean(toolId && TOOLS_WITH_AUTOMATED_TESTS.has(toolId));

export const FORMULA_DISPLAY_TOOL_COUNT = listedTools.filter((tool) => tool.showsFormula).length;

export const getToolCopy = (tool: ToolCatalogItem, locale: Locale) => {
  if (locale === "en") {
    return {
      title: tool.titleEn ?? tool.title,
      seoTitle: tool.seoTitleEn,
      description: tool.descriptionEn ?? tool.description,
      seoDescription: tool.seoDescriptionEn,
    };
  }
  return { title: tool.title, seoTitle: tool.seoTitle, description: tool.description, seoDescription: tool.seoDescription };
};

