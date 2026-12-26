import type { Locale } from "@/utils/locale";

export type GlossaryGroupId =
  | "strength"
  | "tolerance"
  | "fluids"
  | "drives"
  | "manufacturing"
  | "standards"
  | "electrical";

type LocalizedTerm = { term: string; definition: string };

export type GlossaryTerm = {
  id: string;
  group: GlossaryGroupId;
  /** Internal path of the page that treats the topic in depth. */
  href?: string;
  /** The term keeps its own page at /glossary/<id>. */
  standalone?: true;
  tr: LocalizedTerm;
  en: LocalizedTerm;
};

export const GLOSSARY_GROUPS: ReadonlyArray<{ id: GlossaryGroupId; title: Record<Locale, string> }> = [
  { id: "strength", title: { tr: "Mukavemet ve malzeme", en: "Strength and materials" } },
  { id: "tolerance", title: { tr: "Tolerans ve geometri", en: "Tolerances and geometry" } },
  { id: "fluids", title: { tr: "Akışkanlar ve ısı", en: "Fluids and heat" } },
  { id: "drives", title: { tr: "Güç aktarma ve titreşim", en: "Power transmission and vibration" } },
  { id: "manufacturing", title: { tr: "İmalat", en: "Manufacturing" } },
  { id: "standards", title: { tr: "Standart kuruluşları", en: "Standards bodies" } },
  { id: "electrical", title: { tr: "Motor etiketindeki elektrik terimleri", en: "Electrical terms on motor nameplates" } },
];

/** Link text for the page a term points to. */
export const GLOSSARY_LINK_LABELS: Record<string, Record<Locale, string>> = {
  "/tools/simple-stress": { tr: "Çekme ve basma gerilmesi hesabı", en: "Axial stress calculator" },
  "/tools/shaft-torsion": { tr: "Mil burulma hesabı", en: "Shaft torsion calculator" },
  "/tools/bending-stress": { tr: "Kiriş eğilme ve sehim hesabı", en: "Beam bending and deflection calculator" },
  "/tools/strength-statics": { tr: "Euler burkulma hesabı", en: "Euler buckling calculator" },
  "/tools/heat-treatment": { tr: "Isıl işlem ve sertlik rehberi", en: "Heat treatment and hardness guide" },
  "/tools/tolerance-lab": { tr: "Tolerans zinciri hesabı", en: "Tolerance stack calculator" },
  "/tools/basic-engineering": { tr: "Isı iletimi hesabı", en: "Heat conduction calculator" },
  "/tools/torque-power": { tr: "Güç, tork ve devir hesabı", en: "Power, torque, and speed calculator" },
  "/tools/fillet-weld": { tr: "Köşe kaynak hesabı", en: "Fillet weld calculator" },
  "/tools/gear-design/calculators/backlash-calculator": { tr: "Dişli boşluğu hesabı", en: "Gear backlash calculator" },
  "/reference/celik-mekanik-ozellikleri-tablosu": {
    tr: "Çeliklerin mekanik özellikleri tablosu",
    en: "Steel mechanical properties table",
  },
  "/reference/iso-vg-viskozite-siniflari-tablosu": {
    tr: "ISO VG viskozite sınıfları tablosu",
    en: "ISO VG viscosity grades table",
  },
  "/guides/malzeme-secimi-rehberi": { tr: "Malzeme seçimi rehberi", en: "Material selection guide" },
  "/guides/makine-ogesi-omru-yorulma-rehberi": { tr: "Yorulma ve ömür rehberi", en: "Fatigue and service life guide" },
  "/guides/korozyon-direnci-paslanmaz-celik-secimi": {
    tr: "Korozyon ve paslanmaz çelik seçimi",
    en: "Corrosion and stainless steel selection",
  },
  "/guides/press-fit-baglantilari-tolerans-secimi": { tr: "Sıkı geçme hesabı rehberi", en: "Press-fit design guide" },
  "/guides/tolerans-zinciri-ve-gdt-rehberi": { tr: "Geometrik tolerans rehberi", en: "GD&T guide" },
  "/guides/yuzey-isleme-yontemleri-rehberi": {
    tr: "Yüzey işleme ve kaplama rehberi",
    en: "Surface treatment guide",
  },
  "/guides/pompa-turleri-secim-rehberi": { tr: "Pompa seçimi ve NPSH rehberi", en: "Pump selection and NPSH guide" },
  "/guides/doner-ekipman-dengeleme-titresim-kontrolu": {
    tr: "Dengeleme ve titreşim rehberi",
    en: "Balancing and vibration guide",
  },
  "/guides/cnc-makineleme-malzeme-secimi": {
    tr: "Kesme hızı ve ilerleme rehberi",
    en: "Cutting speed and feed guide",
  },
  "/blog/muhendislik-hesaplarinda-guvenlik-katsayisi": {
    tr: "Güvenlik katsayısı nasıl seçilir?",
    en: "How to choose a factor of safety",
  },
  "/blog/tork-katsayisi-k-faktoru-nedir": { tr: "Tork katsayısı (K faktörü)", en: "Nut factor (K factor)" },
  "/blog/h7-g6-gecme-toleransi-bosluk-hesabi": { tr: "H7/g6 boşluk hesabı", en: "H7/g6 clearance calculation" },
  "/blog/reynolds-sayisi-laminar-turbulansli-akis": {
    tr: "Reynolds sayısı ve akış rejimleri",
    en: "Reynolds number and flow regimes",
  },
  "/blog/iso-din-vdi-standartlari-arasindaki-fark": {
    tr: "ISO, DIN, ANSI, ASME ve ASTM farkı",
    en: "ISO, DIN, ANSI, ASME, and ASTM compared",
  },
};

export const GLOSSARY_TERMS: readonly GlossaryTerm[] = [
  // Strength and materials
  {
    id: "stress",
    group: "strength",
    href: "/tools/simple-stress",
    tr: {
      term: "Mekanik gerilme (σ, τ)",
      definition:
        "Birim alana düşen iç kuvvettir. Eksenel yükte σ = F/A, eğilmede σ = M/W ile bulunur; birimi MPa, yani N/mm²'dir. Birkaç gerilme bir aradaysa sünek malzemede von Mises eşdeğer gerilmesi akma dayanımıyla karşılaştırılır.",
    },
    en: {
      term: "Stress (σ, τ)",
      definition:
        "Internal force per unit area. Axial load gives σ = F/A and bending gives σ = M/W, in MPa (N/mm²). When several stresses act together in a ductile material, the von Mises equivalent stress is compared with the yield strength.",
    },
  },
  {
    id: "shear-stress",
    group: "strength",
    href: "/tools/shaft-torsion",
    tr: {
      term: "Kayma gerilmesi (τ)",
      definition:
        "Kesite paralel etkiyen gerilmedir. Pim ve cıvatada ortalama değer τ = F/A, dolu milde burulmadan doğan en büyük değer τ = 16·T/(π·d³) olur. Çelik kaymada, von Mises ölçütüne göre akma dayanımının yaklaşık 0,58 katında akar.",
    },
    en: {
      term: "Shear stress (τ)",
      definition:
        "Stress acting parallel to the section. A pin or bolt sees an average of τ = F/A; a solid shaft in torsion sees a maximum of τ = 16·T/(π·d³). By the von Mises criterion, steel yields in shear at about 0.58 times its yield strength.",
    },
  },
  {
    id: "strain",
    group: "strength",
    href: "/tools/simple-stress",
    tr: {
      term: "Birim şekil değiştirme (ε)",
      definition:
        "Boydaki değişimin ilk boya oranıdır: ε = ΔL/L₀. Birimsizdir. Elastik bölgede ε = σ/E olduğundan 210 MPa gerilme çelikte 0,001, yani metrede 1 mm uzama üretir.",
    },
    en: {
      term: "Strain (ε)",
      definition:
        "Change in length divided by the original length: ε = ΔL/L₀. It has no unit. In the elastic range ε = σ/E, so 210 MPa stretches steel by 0.001, or 1 mm per metre.",
    },
  },
  {
    id: "youngs-modulus",
    group: "strength",
    href: "/tools/bending-stress",
    tr: {
      term: "Elastisite modülü (E)",
      definition:
        "Malzemenin elastik bölgedeki rijitliğidir: E = σ/ε. Çelikte yaklaşık 210 GPa, alüminyumda 70 GPa, titanyumda 110 GPa'dır. Sehimi ve burkulmayı dayanım sınıfı değil E belirler; daha dayanımlı çelik kullanmak sehimi azaltmaz.",
    },
    en: {
      term: "Young's modulus (E)",
      definition:
        "Stiffness in the elastic range: E = σ/ε. About 210 GPa for steel, 70 GPa for aluminium, and 110 GPa for titanium. Deflection and buckling depend on E, not on the strength grade, so a stronger steel does not deflect less.",
    },
  },
  {
    id: "yield-strength",
    group: "strength",
    href: "/reference/celik-mekanik-ozellikleri-tablosu",
    tr: {
      term: "Akma dayanımı (R_e, R_p0,2)",
      definition:
        "Kalıcı şekil değiştirmenin başladığı gerilmedir. Belirgin akma göstermeyen malzemede %0,2 kalıcı uzama veren R_p0,2 kullanılır. S235 çeliğinde 16 mm kalınlığa kadar en az 235 MPa, 8.8 sınıfı M16 cıvataya kadar 640 MPa'dır.",
    },
    en: {
      term: "Yield strength (R_e, R_p0.2)",
      definition:
        "The stress at which permanent deformation begins. Materials without a distinct yield point use R_p0.2, the stress that leaves 0.2% permanent strain. S235 steel has at least 235 MPa up to 16 mm thickness; class 8.8 bolts up to M16 have 640 MPa.",
    },
  },
  {
    id: "tensile-strength",
    group: "strength",
    href: "/reference/celik-mekanik-ozellikleri-tablosu",
    tr: {
      term: "Çekme dayanımı (R_m)",
      definition:
        "Çekme deneyinde ulaşılan en büyük nominal gerilmedir. Cıvata sınıfındaki ilk rakamın 100 katı anma değerini verir: 10.9 için 1000 MPa. Statik tasarımda sınır çoğunlukla R_m değil akma dayanımıdır.",
    },
    en: {
      term: "Tensile strength (R_m)",
      definition:
        "The highest nominal stress reached in a tensile test. The first number of a bolt class times 100 gives its nominal value: 1000 MPa for 10.9. Static designs are usually limited by yield strength rather than R_m.",
    },
  },
  {
    id: "hardness",
    group: "strength",
    href: "/tools/heat-treatment",
    tr: {
      term: "Sertlik (HB, HRC, HV)",
      definition:
        "Yüzeyin batmaya karşı direncidir. Brinell bilya, Vickers elmas piramit, Rockwell C elmas koni kullanır. Alaşımsız çelikte çekme dayanımı kabaca 3,5·HB (MPa) alınabilir; kesin dönüşüm ISO 18265 tablosundan okunur.",
    },
    en: {
      term: "Hardness (HB, HRC, HV)",
      definition:
        "Resistance of a surface to indentation. Brinell uses a ball, Vickers a diamond pyramid, and Rockwell C a diamond cone. For plain carbon steel, tensile strength is roughly 3.5·HB in MPa; take exact conversions from ISO 18265.",
    },
  },
  {
    id: "ductility",
    group: "strength",
    href: "/guides/malzeme-secimi-rehberi",
    tr: {
      term: "Süneklik",
      definition:
        "Malzemenin kopmadan önce kalıcı şekil değiştirebilmesidir. Kopma uzaması A (%) ve kesit daralması Z (%) ile ölçülür. Sünek parça aşırı yükte uzayarak uyarır, gevrek parça uyarı vermeden kırılır.",
    },
    en: {
      term: "Ductility",
      definition:
        "Ability to deform permanently before fracture, measured by elongation A (%) and reduction of area Z (%). A ductile part stretches and gives warning under overload; a brittle part breaks without one.",
    },
  },
  {
    id: "fatigue",
    group: "strength",
    href: "/guides/makine-ogesi-omru-yorulma-rehberi",
    tr: {
      term: "Yorulma",
      definition:
        "Tekrarlı yük altında, akma sınırının altındaki gerilmelerde bile çatlağın oluşup ilerlemesidir. Ömür Wöhler (S-N) eğrisinden okunur. Çentik, pürüzlü yüzey ve çekme yönündeki ortalama gerilme dayanımı belirgin biçimde düşürür.",
    },
    en: {
      term: "Fatigue",
      definition:
        "Crack initiation and growth under repeated load, even at stresses below yield. Life is read from the Wöhler (S-N) curve. Notches, rough surfaces, and tensile mean stress lower the limit considerably.",
    },
  },
  {
    id: "factor-of-safety",
    group: "strength",
    href: "/blog/muhendislik-hesaplarinda-guvenlik-katsayisi",
    tr: {
      term: "Güvenlik katsayısı (S)",
      definition:
        "Sınır dayanımın hesaplanan gerilmeye oranıdır: S = R_e/σ. Yükü ve malzemesi iyi bilinen statik çelik parçada 1,5–2, belirsiz veya darbeli yükte 3 ve üzeri yaygın başlangıç değerleridir. Bağlayıcı değeri uygulamanın standardı verir.",
    },
    en: {
      term: "Factor of safety (S)",
      definition:
        "Limit strength divided by calculated stress: S = R_e/σ. Common starting values are 1.5–2 for static steel parts with well-known loads and 3 or more for uncertain or shock loads. The applicable standard sets the binding value.",
    },
  },
  {
    id: "bending-moment",
    group: "strength",
    href: "/tools/bending-stress",
    tr: {
      term: "Eğilme momenti (M)",
      definition:
        "Enine yükün kirişte oluşturduğu iç momenttir. Ucundan yüklü konsolda en büyük değer M = F·L, ortasından yüklü iki mesnetli kirişte M = F·L/4 olur. Gerilme σ = M/W ile bulunur.",
    },
    en: {
      term: "Bending moment (M)",
      definition:
        "Internal moment caused by transverse load. Its maximum is M = F·L for a cantilever loaded at the tip and M = F·L/4 for a simply supported beam loaded at mid-span. Stress follows from σ = M/W.",
    },
  },
  {
    id: "buckling",
    group: "strength",
    href: "/tools/strength-statics",
    tr: {
      term: "Burkulma",
      definition:
        "İnce uzun çubuğun basınç altında, malzeme akmadan yana kaçmasıdır. Euler kritik yükü F_cr = π²·E·I/(K·L)² ile hesaplanır. Serbest boy iki katına çıkarsa taşınabilecek yük dörtte bire iner.",
    },
    en: {
      term: "Buckling",
      definition:
        "Sideways collapse of a slender member in compression before the material yields. Euler's critical load is F_cr = π²·E·I/(K·L)². Doubling the free length cuts the load capacity to a quarter.",
    },
  },
  {
    id: "density",
    group: "strength",
    standalone: true,
    tr: {
      term: "Yoğunluk, özkütle (ρ)",
      definition:
        "Birim hacmin kütlesidir: ρ = m/V. Çelikte 7850, alüminyumda 2700, suda 1000 kg/m³'tür. Parça kütlesi hacim ile yoğunluğun çarpımından bulunur.",
    },
    en: {
      term: "Density (ρ)",
      definition:
        "Mass per unit volume: ρ = m/V. Steel is about 7850, aluminium 2700, and water 1000 kg/m³. Multiply volume by density to get the mass of a part.",
    },
  },
  {
    id: "corrosion-resistance",
    group: "strength",
    href: "/guides/korozyon-direnci-paslanmaz-celik-secimi",
    tr: {
      term: "Korozyon direnci",
      definition:
        "Malzemenin ortamla elektrokimyasal tepkimeye dayanmasıdır. Paslanmaz çelikler PREN = %Cr + 3,3·%Mo + 16·%N değeriyle karşılaştırılır: 304 için yaklaşık 18–20, 316 için 23–28. Yüksek değer klorüre daha iyi dayanır.",
    },
    en: {
      term: "Corrosion resistance",
      definition:
        "Ability to withstand electrochemical attack. Stainless steels are compared by PREN = %Cr + 3.3·%Mo + 16·%N: about 18–20 for 304 and 23–28 for 316. A higher value resists chlorides better.",
    },
  },
  {
    id: "coefficient-of-friction",
    group: "strength",
    href: "/blog/tork-katsayisi-k-faktoru-nedir",
    tr: {
      term: "Sürtünme katsayısı (μ)",
      definition:
        "Sürtünme kuvvetinin normal kuvvete oranıdır. Yağlı cıvata dişinde çoğunlukla 0,08–0,16 arasındadır. Cıvatayı sıkarken uygulanan torkun yaklaşık %90'ı sürtünmeyi yenmeye gider; ön yüke kalan pay bu yüzden μ'ye çok duyarlıdır.",
    },
    en: {
      term: "Coefficient of friction (μ)",
      definition:
        "Friction force divided by normal force. Lubricated bolt threads usually fall between 0.08 and 0.16. Roughly 90% of tightening torque goes into friction, which is why preload reacts so strongly to μ.",
    },
  },

  // Tolerances and geometry
  {
    id: "tolerance",
    group: "tolerance",
    href: "/tools/tolerance-lab",
    tr: {
      term: "Tolerans",
      definition:
        "Bir ölçünün alabileceği en büyük ve en küçük değer arasındaki farktır. ISO 286 bunu IT sınıfıyla verir: 50 mm çapta IT7 = 25 µm, IT6 = 16 µm. Gereksiz dar tolerans taşlama ve ölçüm maliyeti getirir.",
    },
    en: {
      term: "Tolerance",
      definition:
        "Difference between the largest and smallest permitted size. ISO 286 states it as an IT grade: IT7 = 25 µm and IT6 = 16 µm at 50 mm. A tolerance tighter than the function needs adds grinding and inspection cost.",
    },
  },
  {
    id: "clearance",
    group: "tolerance",
    href: "/blog/h7-g6-gecme-toleransi-bosluk-hesabi",
    tr: {
      term: "Boşluk",
      definition:
        "Delik milden büyük olduğunda aradaki ölçü farkıdır. Ø50 H7/g6 geçmesinde 9 ile 50 µm arasında kalır; mil elle döner, yağ filmi için yer vardır.",
    },
    en: {
      term: "Clearance",
      definition:
        "Size difference when the hole is larger than the shaft. An Ø50 H7/g6 fit leaves 9 to 50 µm, enough for free rotation and an oil film.",
    },
  },
  {
    id: "interference",
    group: "tolerance",
    href: "/guides/press-fit-baglantilari-tolerans-secimi",
    tr: {
      term: "Sıkılık (girişim)",
      definition:
        "Milin delikten büyük olduğu ölçü farkıdır. Sıkı geçmede yüzey basıncını ve taşınabilen torku bu fark üretir. Ø50 H7/p6 geçmesinde 1 ile 42 µm arasındadır.",
    },
    en: {
      term: "Interference",
      definition:
        "Amount by which the shaft is larger than the hole. It creates the contact pressure and torque capacity of a press fit. An Ø50 H7/p6 fit has 1 to 42 µm.",
    },
  },
  {
    id: "gdt",
    group: "tolerance",
    href: "/guides/tolerans-zinciri-ve-gdt-rehberi",
    tr: {
      term: "GD&T (geometrik toleranslandırma)",
      definition:
        "Ölçüye ek olarak biçim, yön, konum ve salgıyı sembolle sınırlayan çizim dilidir. ISO 1101 ile ASME Y14.5 benzer ama aynı değildir; hangisinin geçerli olduğu resimde yazmalıdır.",
    },
    en: {
      term: "GD&T (geometric dimensioning and tolerancing)",
      definition:
        "Drawing language that limits form, orientation, location, and runout with symbols. ISO 1101 and ASME Y14.5 are similar but not identical, so the drawing must state which one applies.",
    },
  },
  {
    id: "datum",
    group: "tolerance",
    href: "/guides/tolerans-zinciri-ve-gdt-rehberi",
    tr: {
      term: "Referans (datum)",
      definition:
        "Ölçümün başladığı yüzey, eksen veya düzlemdir. Üç referans, parçanın altı serbestlik derecesini 3-2-1 sırasıyla bağlar. Referans olarak montajda parçayı gerçekten konumlandıran yüzey seçilir.",
    },
    en: {
      term: "Datum",
      definition:
        "Surface, axis, or plane from which measurement starts. Three datums fix the six degrees of freedom in a 3-2-1 sequence. Choose the surfaces that actually locate the part in assembly.",
    },
  },
  {
    id: "concentricity",
    group: "tolerance",
    href: "/guides/tolerans-zinciri-ve-gdt-rehberi",
    tr: {
      term: "Eşmerkezlilik",
      definition:
        "Bir silindirin ekseninin referans eksenden ne kadar kayabileceğini sınırlar. Ölçmesi zordur; dönen parçada salgı toleransı çoğu zaman daha kullanışlıdır. ASME Y14.5-2018 bu sembolü kaldırmıştır.",
    },
    en: {
      term: "Concentricity",
      definition:
        "Limits how far the axis of a cylinder may shift from the datum axis. It is hard to measure, and runout is usually more practical for rotating parts. ASME Y14.5-2018 removed the symbol.",
    },
  },
  {
    id: "parallelism",
    group: "tolerance",
    href: "/guides/tolerans-zinciri-ve-gdt-rehberi",
    tr: {
      term: "Paralellik",
      definition:
        "Bir yüzeyin, referansa paralel iki düzlem arasında kalmasını ister. 0,02 mm paralellik, yüzeydeki her noktanın 0,02 mm aralıklı iki düzlemin içinde olması demektir.",
    },
    en: {
      term: "Parallelism",
      definition:
        "Requires a surface to lie between two planes parallel to the datum. A value of 0.02 mm means every point must sit between two planes 0.02 mm apart.",
    },
  },
  {
    id: "runout",
    group: "tolerance",
    href: "/guides/tolerans-zinciri-ve-gdt-rehberi",
    tr: {
      term: "Salgı",
      definition:
        "Parça referans ekseni etrafında bir tur dönerken komparatörün gösterdiği en büyük farktır. Dairesel salgı tek bir kesiti, toplam salgı bütün yüzeyi denetler.",
    },
    en: {
      term: "Runout",
      definition:
        "Largest indicator reading while the part turns once about the datum axis. Circular runout checks one section; total runout checks the whole surface.",
    },
  },
  {
    id: "surface-finishing",
    group: "tolerance",
    href: "/guides/yuzey-isleme-yontemleri-rehberi",
    tr: {
      term: "Yüzey pürüzlülüğü (Ra, Rz)",
      definition:
        "Ra profil sapmalarının ortalaması, Rz tepe ile çukur arasındaki yüksekliktir. Tornalama tipik olarak Ra 0,4–6,3 µm, taşlama Ra 0,1–1,6 µm verir. Keçe temas eden ve yorulmaya çalışan yüzeylerde değer resimde belirtilmelidir.",
    },
    en: {
      term: "Surface roughness (Ra, Rz)",
      definition:
        "Ra is the average deviation of the profile and Rz its peak-to-valley height. Turning typically gives Ra 0.4–6.3 µm and grinding Ra 0.1–1.6 µm. State the value on the drawing for sealing and fatigue-loaded surfaces.",
    },
  },

  // Fluids and heat
  {
    id: "reynolds-number",
    group: "fluids",
    href: "/blog/reynolds-sayisi-laminar-turbulansli-akis",
    tr: {
      term: "Reynolds sayısı (Re)",
      definition:
        "Atalet kuvvetlerinin viskoz kuvvetlere oranıdır: Re = ρ·v·D/μ. Boru akışında 2300'ün altı laminer, 4000'in üstü türbülanslı kabul edilir; arası geçiş bölgesidir.",
    },
    en: {
      term: "Reynolds number (Re)",
      definition:
        "Ratio of inertial to viscous forces: Re = ρ·v·D/μ. Pipe flow is taken as laminar below 2300 and turbulent above 4000, with a transition range between them.",
    },
  },
  {
    id: "laminar-flow",
    group: "fluids",
    href: "/blog/reynolds-sayisi-laminar-turbulansli-akis",
    tr: {
      term: "Laminer akış",
      definition:
        "Akışkanın karışmadan katmanlar halinde aktığı rejimdir. Boruda hız profili paraboliktir. Sürtünme katsayısı f = 64/Re olduğundan boru pürüzlülüğü basınç kaybını etkilemez.",
    },
    en: {
      term: "Laminar flow",
      definition:
        "Flow in layers that do not mix. The velocity profile in a pipe is parabolic. Because the friction factor is f = 64/Re, pipe roughness does not affect pressure loss.",
    },
  },
  {
    id: "turbulent-flow",
    group: "fluids",
    href: "/blog/reynolds-sayisi-laminar-turbulansli-akis",
    tr: {
      term: "Türbülanslı akış",
      definition:
        "Girdapların akışkanı sürekli karıştırdığı rejimdir. Basınç kaybı yaklaşık hızın karesiyle artar ve boru pürüzlülüğü hesaba girer. Isı geçişi laminer akışa göre çok daha iyidir.",
    },
    en: {
      term: "Turbulent flow",
      definition:
        "Flow continuously mixed by eddies. Pressure loss grows roughly with the square of velocity and pipe roughness matters. Heat transfer is far better than in laminar flow.",
    },
  },
  {
    id: "head-loss",
    group: "fluids",
    standalone: true,
    tr: {
      term: "Yük kaybı (h_f)",
      definition:
        "Boru sürtünmesi ve bağlantılar yüzünden kaybedilen basınç yüksekliğidir: h_f = f·(L/D)·v²/(2g). Metre cinsinden verilir ve pompanın basma yüksekliğine eklenir.",
    },
    en: {
      term: "Head loss (h_f)",
      definition:
        "Pressure head lost to pipe friction and fittings: h_f = f·(L/D)·v²/(2g). It is given in metres and added to the head the pump must deliver.",
    },
  },
  {
    id: "hydraulic-diameter",
    group: "fluids",
    standalone: true,
    tr: {
      term: "Hidrolik çap (D_h)",
      definition:
        "Dairesel olmayan kesiti boru gibi hesaplamayı sağlar: D_h = 4A/P. Kenarları a ve b olan dikdörtgen kanalda D_h = 2ab/(a + b) olur.",
    },
    en: {
      term: "Hydraulic diameter (D_h)",
      definition:
        "Lets a non-circular section be treated like a pipe: D_h = 4A/P. For a rectangular duct with sides a and b, D_h = 2ab/(a + b).",
    },
  },
  {
    id: "viscosity",
    group: "fluids",
    href: "/reference/iso-vg-viskozite-siniflari-tablosu",
    tr: {
      term: "Viskozite (μ, ν)",
      definition:
        "Akışkanın kaymaya karşı direncidir. Kinematik viskozite ν = μ/ρ, birimi cSt = mm²/s'dir. Su 20 °C'de yaklaşık 1 cSt, ISO VG 46 yağ 40 °C'de 46 cSt'dir. Sıcaklık düştükçe yağın viskozitesi hızla yükselir.",
    },
    en: {
      term: "Viscosity (μ, ν)",
      definition:
        "Resistance of a fluid to shearing. Kinematic viscosity is ν = μ/ρ, in cSt = mm²/s. Water is about 1 cSt at 20 °C; ISO VG 46 oil is 46 cSt at 40 °C. Oil thickens rapidly as it cools.",
    },
  },
  {
    id: "cavitation",
    group: "fluids",
    href: "/guides/pompa-turleri-secim-rehberi",
    tr: {
      term: "Kavitasyon",
      definition:
        "Basınç buhar basıncının altına düştüğünde oluşan kabarcıkların yeniden çökmesidir. Çakıl sesi çıkarır ve pompa çarkını oyar. Önlemek için tesisin sağladığı NPSH, pompanın istediğinden en az 0,5–1 m büyük tutulur.",
    },
    en: {
      term: "Cavitation",
      definition:
        "Collapse of vapour bubbles that form where pressure drops below vapour pressure. It sounds like gravel and erodes the impeller. Keep the available NPSH at least 0.5–1 m above the value the pump requires.",
    },
  },
  {
    id: "thermal-conductivity",
    group: "fluids",
    href: "/tools/basic-engineering",
    tr: {
      term: "Isı iletkenliği (k, λ)",
      definition:
        "Malzemenin ısıyı iletme yeteneğidir. Düz duvarda ısı akışı Q = k·A·ΔT/s ile bulunur. Değer bakırda yaklaşık 390, karbon çeliğinde 50, taş yününde 0,04 W/(m·K)'dir.",
    },
    en: {
      term: "Thermal conductivity (k, λ)",
      definition:
        "Ability to conduct heat. Flow through a flat wall is Q = k·A·ΔT/s. Typical values are 390 for copper, 50 for carbon steel, and 0.04 W/(m·K) for stone wool.",
    },
  },

  // Power transmission and vibration
  {
    id: "torque",
    group: "drives",
    href: "/tools/torque-power",
    tr: {
      term: "Tork, döndürme momenti (T)",
      definition:
        "Kuvvetin dönme etkisidir: T = F·r. Dönen milde güçle ilişkisi T = 9550·P/n olur (P kW, n d/dak, T N·m). 5,5 kW ve 1500 d/dak için 35 N·m bulunur.",
    },
    en: {
      term: "Torque (T)",
      definition:
        "Turning effect of a force: T = F·r. For a rotating shaft it relates to power by T = 9550·P/n (P in kW, n in rpm, T in N·m). A 5.5 kW drive at 1500 rpm gives 35 N·m.",
    },
  },
  {
    id: "backlash",
    group: "drives",
    href: "/tools/gear-design/calculators/backlash-calculator",
    tr: {
      term: "Dişli boşluğu (backlash)",
      definition:
        "Eşleşen iki dişin çalışmayan yüzleri arasındaki boşluktur. Yağ filmi ve ısıl genleşme için gereklidir. Fazlası, yön değiştirirken konum hatası ve vuruntu yapar.",
    },
    en: {
      term: "Backlash",
      definition:
        "Gap between the non-working flanks of meshing teeth. It is needed for the oil film and thermal growth. Too much causes position error and impact when direction changes.",
    },
  },
  {
    id: "resonance",
    group: "drives",
    href: "/guides/doner-ekipman-dengeleme-titresim-kontrolu",
    tr: {
      term: "Rezonans",
      definition:
        "Uyarı frekansının doğal frekansla çakışmasıdır: f_n = √(k/m)/(2π). Genliği yalnız sönüm sınırlar. Dönen makinelerde çalışma devri kritik devirden genellikle en az %15–20 uzak tutulur.",
    },
    en: {
      term: "Resonance",
      definition:
        "Excitation at the natural frequency: f_n = √(k/m)/(2π). Only damping limits the amplitude. Rotating machines are usually kept at least 15–20% away from a critical speed.",
    },
  },

  // Manufacturing
  {
    id: "machining",
    group: "manufacturing",
    href: "/guides/cnc-makineleme-malzeme-secimi",
    tr: {
      term: "Talaşlı imalat",
      definition:
        "Kesici takımla malzeme kaldırarak şekil vermektir. Devir n = 1000·v_c/(π·d) ile bulunur: 150 m/dak kesme hızı ve 50 mm çap için yaklaşık 955 d/dak.",
    },
    en: {
      term: "Machining",
      definition:
        "Shaping by removing material with a cutting tool. Spindle speed is n = 1000·v_c/(π·d): about 955 rpm for a cutting speed of 150 m/min on a 50 mm diameter.",
    },
  },
  {
    id: "cnc",
    group: "manufacturing",
    href: "/guides/cnc-makineleme-malzeme-secimi",
    tr: {
      term: "CNC",
      definition:
        "Takım tezgâhı eksenlerinin sayısal programla (G kodu) yönetilmesidir. Genel işlerde IT7–IT8 tolerans ekonomik olarak tutulabilir. Daha dar tolerans ek ölçüm, özel takım veya taşlama ister.",
    },
    en: {
      term: "CNC",
      definition:
        "Control of machine-tool axes by a numerical program (G-code). IT7–IT8 is economical for general work; tighter grades need extra inspection, special tooling, or grinding.",
    },
  },
  {
    id: "grinding",
    group: "manufacturing",
    href: "/guides/yuzey-isleme-yontemleri-rehberi",
    tr: {
      term: "Taşlama",
      definition:
        "Aşındırıcı taşla çok ince talaş kaldırmadır. Sertleştirilmiş çelikte IT5–IT6 tolerans ve Ra 0,8 µm altı yüzey verir. Aşırı ısı, yüzeyi yumuşatan veya çatlatan taşlama yanığına yol açar.",
    },
    en: {
      term: "Grinding",
      definition:
        "Fine material removal with an abrasive wheel. It reaches IT5–IT6 and below Ra 0.8 µm on hardened steel. Excess heat causes grinding burn, which softens or cracks the surface.",
    },
  },
  {
    id: "welding",
    group: "manufacturing",
    href: "/tools/fillet-weld",
    tr: {
      term: "Kaynak",
      definition:
        "Parçaların eritilerek kalıcı birleştirilmesidir. Köşe kaynakta hesap ölçüsü boğaz kalınlığıdır: a ≈ 0,7·z. Eurocode 3 taşıyıcı köşe kaynakta en az a = 3 mm ister.",
    },
    en: {
      term: "Welding",
      definition:
        "Permanent joining by fusion. Fillet welds are designed by throat thickness, a ≈ 0.7·z. Eurocode 3 requires at least a = 3 mm for load-bearing fillet welds.",
    },
  },
  {
    id: "casting",
    group: "manufacturing",
    tr: {
      term: "Döküm",
      definition:
        "Erimiş metalin kalıpta katılaştırılmasıdır. Kum döküm büyük ve tek parçaya, basınçlı döküm ince cidarlı seri parçaya uygundur. Model ölçüsüne çekme payı eklenir: çelikte yaklaşık %2, dökme demirde %1.",
    },
    en: {
      term: "Casting",
      definition:
        "Solidifying molten metal in a mould. Sand casting suits large or single parts, die casting thin-walled series parts. Patterns are made oversize for shrinkage: about 2% for steel and 1% for cast iron.",
    },
  },
  {
    id: "forging",
    group: "manufacturing",
    tr: {
      term: "Dövme",
      definition:
        "Metalin basınçla şekillendirilmesidir. Tane yapısı parçanın biçimini izlediği için krank mili, biyel ve kanca gibi darbeli yük taşıyan parçalarda döküme tercih edilir.",
    },
    en: {
      term: "Forging",
      definition:
        "Shaping metal by compression. The grain flow follows the shape of the part, so forging is preferred to casting for shock-loaded parts such as crankshafts, connecting rods, and hooks.",
    },
  },
  {
    id: "rolling",
    group: "manufacturing",
    tr: {
      term: "Haddeleme",
      definition:
        "Metalin dönen merdaneler arasında inceltilmesidir. Sıcak hadde büyük kesit değişimi sağlar ama yüzey tufallidir. Soğuk haddede tolerans ve yüzey iyileşir, akma dayanımı artar, süneklik azalır.",
    },
    en: {
      term: "Rolling",
      definition:
        "Thinning metal between rotating rolls. Hot rolling allows large reductions but leaves scale. Cold rolling improves tolerance and surface, raises yield strength, and lowers ductility.",
    },
  },
  {
    id: "additive-manufacturing",
    group: "manufacturing",
    tr: {
      term: "Eklemeli imalat (3B baskı)",
      definition:
        "Parçayı katman katman üretmektir. Metalde lazerle toz yatağı ergitme, plastikte FDM yaygındır. Katmanlara dik yöndeki dayanım daha düşüktür; baskı yönü yüke göre seçilmelidir.",
    },
    en: {
      term: "Additive manufacturing (3D printing)",
      definition:
        "Building a part layer by layer. Laser powder-bed fusion is common for metals and FDM for plastics. Strength across the layers is lower, so choose the build direction to suit the load.",
    },
  },

  // Standards bodies
  {
    id: "iso",
    group: "standards",
    href: "/blog/iso-din-vdi-standartlari-arasindaki-fark",
    tr: {
      term: "ISO",
      definition:
        "Uluslararası Standardizasyon Örgütü. Makine mühendisliğinde en çok ISO 286 (geçmeler), ISO 898-1 (cıvata dayanımı) ve ISO 281 (rulman ömrü) kullanılır.",
    },
    en: {
      term: "ISO",
      definition:
        "International Organization for Standardization. Mechanical engineers meet ISO 286 (fits), ISO 898-1 (bolt strength), and ISO 281 (bearing life) most often.",
    },
  },
  {
    id: "din",
    group: "standards",
    href: "/blog/iso-din-vdi-standartlari-arasindaki-fark",
    tr: {
      term: "DIN",
      definition:
        "Almanya'nın standart kuruluşudur (Deutsches Institut für Normung). DIN 931 ve DIN 933 numaraları piyasada sürse de yerlerini DIN EN ISO 4014 ve 4017 almıştır. Kama standardı DIN 6885 yürürlüktedir.",
    },
    en: {
      term: "DIN",
      definition:
        "German standards body (Deutsches Institut für Normung). DIN 931 and DIN 933 are still traded under their old numbers but were replaced by DIN EN ISO 4014 and 4017. The parallel key standard DIN 6885 remains in force.",
    },
  },
  {
    id: "ansi",
    group: "standards",
    href: "/blog/iso-din-vdi-standartlari-arasindaki-fark",
    tr: {
      term: "ANSI",
      definition:
        "ABD'nin standart koordinasyon kuruluşudur. Standardı çoğunlukla kendisi yazmaz; ASME gibi kuruluşların hazırladığı belgeyi ulusal standart olarak onaylar.",
    },
    en: {
      term: "ANSI",
      definition:
        "Coordinating body for US standards. It rarely writes them itself; it approves documents prepared by organizations such as ASME as national standards.",
    },
  },
  {
    id: "asme",
    group: "standards",
    href: "/blog/iso-din-vdi-standartlari-arasindaki-fark",
    tr: {
      term: "ASME",
      definition:
        "Amerikan Makine Mühendisleri Derneği. Basınçlı kap (BPVC), borulama (B31), inç vida (B1.1) ve geometrik tolerans (Y14.5) standartlarını yayımlar.",
    },
    en: {
      term: "ASME",
      definition:
        "American Society of Mechanical Engineers. It publishes the pressure vessel code (BPVC), piping codes (B31), unified inch threads (B1.1), and geometric tolerancing (Y14.5).",
    },
  },
  {
    id: "astm",
    group: "standards",
    href: "/blog/iso-din-vdi-standartlari-arasindaki-fark",
    tr: {
      term: "ASTM",
      definition:
        "Malzeme ve deney standartları yayımlayan ABD merkezli kuruluştur. A36 yapı çeliği, A193 B7 saplama malzemesi ve E8 çekme deneyi en sık karşılaşılanlardır.",
    },
    en: {
      term: "ASTM",
      definition:
        "US-based publisher of material and test standards. A36 structural steel, A193 B7 studs, and the E8 tensile test are the ones met most often.",
    },
  },

  // Electrical terms on motor nameplates
  {
    id: "voltage",
    group: "electrical",
    tr: {
      term: "Gerilim (U, V)",
      definition:
        "İki nokta arasındaki elektrik potansiyeli farkıdır. Türkiye ve Avrupa'da sanayi şebekesi fazlar arası 400 V, faz-nötr 230 V'tur. Asenkron motorun torku gerilimin karesiyle değişir; %10 düşüş torku yaklaşık %19 azaltır.",
    },
    en: {
      term: "Voltage (U, V)",
      definition:
        "Difference in electrical potential. European industrial networks supply 400 V between phases and 230 V to neutral. Induction motor torque follows the square of voltage, so a 10% drop costs about 19% of the torque.",
    },
  },
  {
    id: "resistance",
    group: "electrical",
    tr: {
      term: "Elektrik direnci (R)",
      definition:
        "İletkenin akıma gösterdiği zorluktur: U = I·R ve R = ρ·L/A. Kablo kesiti iki katına çıkınca direnç ve gerilim düşümü yarıya iner. Birimi ohm'dur (Ω).",
    },
    en: {
      term: "Electrical resistance (R)",
      definition:
        "Opposition of a conductor to current: U = I·R and R = ρ·L/A. Doubling the cable cross-section halves resistance and voltage drop. The unit is the ohm (Ω).",
    },
  },
  {
    id: "power-factor",
    group: "electrical",
    href: "/tools/torque-power",
    tr: {
      term: "Güç faktörü (cos φ)",
      definition:
        "Aktif gücün görünür güce oranıdır. Üç fazlı motorda mil gücü P = √3·U·I·cos φ·η ile bulunur. Etikette yazan değer tam yük içindir, düşük yükte belirgin biçimde azalır.",
    },
    en: {
      term: "Power factor (cos φ)",
      definition:
        "Active power divided by apparent power. Shaft power of a three-phase motor is P = √3·U·I·cos φ·η. The nameplate value applies at full load and falls noticeably at light load.",
    },
  },
];

export const isStandaloneGlossaryTerm = (id: string) =>
  GLOSSARY_TERMS.some((term) => term.id === id && term.standalone);

/** Address of a term: its own page when it has one, otherwise its entry on the glossary page. */
export const getGlossaryTermPath = (id: string) =>
  isStandaloneGlossaryTerm(id) ? `/glossary/${id}` : `/glossary#${id}`;
