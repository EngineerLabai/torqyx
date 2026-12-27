import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function KeywayShearBearingDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "DIN 6885 kamada kesme ve ezilme yüzeyleri" : "Shear and bearing faces of a DIN 6885 key"}
      ariaLabel={
        isTr
          ? "Mil ve göbek arasındaki kamanın kesiti: yatay kesme düzlemi ve yan yüzeylerdeki ezilme bölgeleri"
          : "Section of a key between shaft and hub: the horizontal shear plane and the bearing zones on the flanks"
      }
      caption={
        isTr
          ? "Göbek tarafında taşıyan yükseklik h − t₁'dir ve mil tarafındakinden küçüktür. Bu yüzden sınırı çoğunlukla göbek yüzeyindeki ezilme belirler."
          : "On the hub side the loaded height is h − t₁, less than on the shaft side. This is why bearing pressure on the hub flank usually sets the limit."
      }
    >
      <g transform="translate(155, 146)">
        <circle cx="0" cy="0" r="88" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" />
        <circle cx="0" cy="0" r="56" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
        <rect x="-15" y="-73" width="30" height="32" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
        <line x1="15" y1="-73" x2="15" y2="-56" stroke="#dc2626" strokeWidth="4" />
        <line x1="-15" y1="-56" x2="-15" y2="-41" stroke="#dc2626" strokeWidth="4" />
        <line x1="-15" y1="-56" x2="15" y2="-56" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />
        <text x="0" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
          {isTr ? "Mil, d" : "Shaft, d"}
        </text>
        <text x="0" y="76" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">
          {isTr ? "Göbek" : "Hub"}
        </text>
        <line x1="17" y1="-66" x2="62" y2="-96" stroke="#dc2626" strokeWidth="1.2" />
        <text x="66" y="-98" fontSize="11" fontWeight="700" fill="#dc2626">
          {isTr ? "Ezilme: h − t₁" : "Bearing: h − t₁"}
        </text>
        <line x1="-13" y1="-56" x2="-62" y2="-96" stroke="#0369a1" strokeWidth="1.2" />
        <text x="-66" y="-98" textAnchor="end" fontSize="11" fontWeight="700" fill="#0369a1">
          {isTr ? "Kesme: b" : "Shear: b"}
        </text>
      </g>
      <g transform="translate(320, 34)">
        <rect x="0" y="0" width="295" height="92" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
        <text x="16" y="24" fontSize="12" fontWeight="700" fill="#1e3a8a">
          {isTr ? "1. Kesme gerilmesi" : "1. Shear stress"}
        </text>
        <text x="16" y="48" fontSize="13" fontWeight="700" fill="#0284c7">
          {isTr ? "τ = F_t / (b · l_tr) ≤ τ_em" : "τ = F_t / (b · l_tr) ≤ τ_allow"}
        </text>
        <text x="16" y="74" fontSize="11" fill="#334155">
          {isTr ? "F_t = 2 · T / d,  l_tr: taşıyan boy" : "F_t = 2 · T / d,  l_tr: loaded length"}
        </text>
        <rect x="0" y="108" width="295" height="96" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
        <text x="16" y="132" fontSize="12" fontWeight="700" fill="#991b1b">
          {isTr ? "2. Yan yüzeyde ezilme" : "2. Bearing pressure on the flank"}
        </text>
        <text x="16" y="156" fontSize="13" fontWeight="700" fill="#dc2626">
          {isTr ? "p = F_t · K_A / ((h − t₁) · l_tr) ≤ p_em" : "p = F_t · K_A / ((h − t₁) · l_tr) ≤ p_allow"}
        </text>
        <text x="16" y="182" fontSize="11" fill="#334155">
          {isTr ? "K_A: çalışma katsayısı, darbede 1,25 ve üzeri" : "K_A: application factor, 1.25 or more with shocks"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function KeywayNotchConcentrationDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Kama kanalı köşesinde gerilme yığılması (K_t)" : "Stress concentration at the corner of a keyway (K_t)"}
      ariaLabel={
        isTr
          ? "Keskin köşeli kanalda K_t yaklaşık 4, yuvarlatılmış köşede eğilmede 1,8 ve burulmada 2,3"
          : "K_t is about 4 for a sharp corner, and 1.8 in bending and 2.3 in torsion for a rounded corner"
      }
      caption={
        isTr
          ? "r kanal dibindeki köşe yarıçapı, d mil çapıdır. Değerler aşağıdaki tablonun ilk ve son satırıdır; köşeyi yuvarlatmak gerilme yığılmasını yarıya indirir."
          : "r is the corner radius at the bottom of the keyway and d the shaft diameter. The values are the first and last row of the table below; rounding the corner halves the stress concentration."
      }
    >
      <g transform="translate(26, 26)">
        <rect x="0" y="0" width="280" height="215" rx="12" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
        <text x="140" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9f1239">
          {isTr ? "Keskin köşe: r/d = 0,005" : "Sharp corner: r/d = 0.005"}
        </text>
        <rect x="35" y="48" width="210" height="90" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <path d="M 85 48 L 85 96 L 195 96 L 195 48" fill="#ffffff" stroke="#be123c" strokeWidth="2.5" />
        <circle cx="85" cy="96" r="11" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="195" cy="96" r="11" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <text x="140" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#be123c">
          K_t ≈ 4.0
        </text>
        <text x="140" y="192" textAnchor="middle" fontSize="11" fill="#475569">
          {isTr ? "eğilmede ve burulmada" : "in bending and in torsion"}
        </text>
      </g>
      <g transform="translate(334, 26)">
        <rect x="0" y="0" width="280" height="215" rx="12" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="140" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
          {isTr ? "Yuvarlak köşe: r/d = 0,04" : "Rounded corner: r/d = 0.04"}
        </text>
        <rect x="35" y="48" width="210" height="90" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <path d="M 85 48 L 85 78 Q 85 96 103 96 L 177 96 Q 195 96 195 78 L 195 48" fill="#ffffff" stroke="#059669" strokeWidth="2.5" />
        <text x="140" y="168" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">
          {isTr ? "K_t ≈ 1,8 eğilmede" : "K_t ≈ 1.8 in bending"}
        </text>
        <text x="140" y="192" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">
          {isTr ? "K_t ≈ 2,3 burulmada" : "K_t ≈ 2.3 in torsion"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function HelicalSpringGeometryDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Helisel basma yayı: ölçüler ve Wahl katsayısı" : "Helical compression spring: dimensions and Wahl factor"}
      ariaLabel={
        isTr
          ? "Tel çapı d, ortalama sarım çapı D, yay indeksi C = D/d ve iç lifte Wahl gerilme yoğunlaşması"
          : "Helical coil cross-section showing wire diameter d, mean coil diameter D, index C=D/d, and peak shear on the inner fiber"
      }
      caption={
        isTr
          ? "Önerilen yay indeksi C = D/d genellikle 4–12 arasındadır. En yüksek gerilme τ_max, eğrilik yüzünden sarımın iç yüzünde oluşur (kırmızı nokta)."
          : "Recommended spring index C = D/d stays between 4 and 12; because of the curvature, the highest stress τ_max is at the inside of the coil (red dot)."
      }
    >
      {/* Coil schematic on left */}
      <g transform="translate(55, 34)">
        <line x1="115" y1="0" x2="115" y2="205" stroke="#94a3b8" strokeDasharray="5 3" strokeWidth="1.5" />
        {/* Helix windings */}
        {[30, 75, 120, 165].map((y) => (
          <g key={y}>
            <line x1="55" y1={y} x2="175" y2={y + 20} stroke="#475569" strokeWidth="12" strokeLinecap="round" />
            <circle cx="55" cy={y} r="10" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            <circle cx="175" cy={y + 20} r="10" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
          </g>
        ))}
        {/* Inner high stress highlight */}
        <circle cx="65" cy="75" r="4" fill="#dc2626" />
        <line x1="55" y1="205" x2="175" y2="205" stroke="#0284c7" strokeWidth="1.5" />
        <text x="115" y="220" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
          {isTr ? "D, ortalama çap" : "D, mean diameter"}
        </text>
        <text x="14" y="79" fontSize="11" fontWeight="700" fill="#0f172a">
          d
        </text>
      </g>

      {/* Equations & index zones on right */}
      <g transform="translate(295, 28)">
        <rect x="0" y="0" width="320" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="16" y="24" fontSize="12" fontWeight="700" fill="#0f172a">
          {isTr ? "En büyük kayma gerilmesi" : "Highest shear stress"}
        </text>
        <text x="16" y="48" fontSize="12.5" fontWeight="700" fill="#0284c7">
          τ_max = K_w · 8 · F · D / (π · d³)
        </text>
        <text x="16" y="72" fontSize="11" fill="#334155">
          K_w = (4C − 1)/(4C − 4) + 0.615/C   (C = D/d)
        </text>
        <text x="16" y="94" fontSize="10.5" fill="#dc2626">
          {isTr ? "C = 4 için K_w = 1,40: gerilme %40 artar" : "For C = 4, K_w = 1.40: 40% more stress"}
        </text>

        <rect x="0" y="118" width="320" height="94" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="16" y="142" fontSize="12" fontWeight="700" fill="#065f46">
          {isTr ? "Yay indeksi C nasıl seçilir?" : "Choosing the spring index C"}
        </text>
        <text x="16" y="166" fontSize="11" fill="#334155">
          {isTr ? "C < 4: sarması zor, K_w büyük" : "C < 4: hard to coil, large K_w"}
        </text>
        <text x="16" y="184" fontSize="11" fontWeight="700" fill="#047857">
          {isTr ? "4 ≤ C ≤ 12: uygun aralık" : "4 ≤ C ≤ 12: suitable range"}
        </text>
        <text x="16" y="202" fontSize="11" fill="#334155">
          {isTr ? "C > 12: yaylar birbirine dolanır, burkulma kolaylaşır" : "C > 12: springs tangle and buckle more easily"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function SpringForceDeflectionDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Yayın kuvvet–sehim doğrusu ve blok boyu" : "Force–deflection line of a spring and its solid height"}
      ariaLabel={
        isTr
          ? "Ön yük F1, çalışma yükü F2 ve blok boyu F_c arasındaki lineer yay sertliği R eğrisi"
          : "Linear spring rate R graph marking preload F1, working load F2, and coil-bind solid force Fc"
      }
      caption={
        isTr
          ? "En büyük çalışma sehimi s₂ ile sarımların birbirine değdiği blok boyu L_c arasında bir pay (s_a) kalmalıdır."
          : "Keep a margin (s_a) between the largest working deflection s₂ and the solid height L_c, where the coils touch."
      }
    >
      <line x1="75" y1="220" x2="585" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="28" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      <text x="330" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Sehim s [mm]" : "Deflection s [mm]"}
      </text>
      <text x="24" y="124" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 124)">
        {isTr ? "Kuvvet F [N]" : "Force F [N]"}
      </text>

      {/* Solid limit zone */}
      <rect x="470" y="34" width="110" height="186" fill="#fee2e2" opacity="0.65" />
      <line x1="470" y1="34" x2="470" y2="220" stroke="#dc2626" strokeWidth="2" strokeDasharray="5 3" />
      <text x="525" y="54" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">
        {isTr ? "Blok bölgesi" : "Coils touch"}
      </text>

      {/* Force line F = R*s */}
      <line x1="75" y1="220" x2="470" y2="52" stroke="#0284c7" strokeWidth="3" />
      {/* Shaded working area */}
      <polygon points="195,220 195,169 390,86 390,220" fill="#bae6fd" opacity="0.45" />
      <circle cx="195" cy="169" r="5" fill="#0369a1" />
      <circle cx="390" cy="86" r="5" fill="#0369a1" />
      <circle cx="470" cy="52" r="5" fill="#dc2626" />

      <text x="195" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
        s₁ (F₁)
      </text>
      <text x="390" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
        s₂ (F₂)
      </text>
      <text x="470" y="236" textAnchor="middle" fontSize="10" fontWeight="700" fill="#dc2626">
        s_c (L_c)
      </text>
      <text x="292" y="195" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#075985">
        {isTr ? "Çalışma stroku h" : "Working stroke h"}
      </text>
      <text x="430" y="135" textAnchor="middle" fontSize="10" fontWeight="600" fill="#059669">
        {isTr ? "s_a ≥ %10" : "s_a ≥ 10%"}
      </text>
      <text x="95" y="52" fontSize="12" fontWeight="700" fill="#0f172a">
        R = G · d⁴ / (8 · D³ · n) [N/mm]
      </text>
    </DiagramFrame>
  );
}

export function BeamBendingShearMomentDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Yayılı yüklü kirişte kesme kuvveti V ve eğilme momenti M" : "Shear force V and bending moment M of a beam with a spread load"}
      ariaLabel={
        isTr
          ? "Basit mesnetli yayılı yüklü kirişte maksimum moment M_max ve tarafsız eksen gerilme dağılımı"
          : "Simply supported beam with uniformly distributed load showing zero shear at midspan peak moment and linear bending stress"
      }
      caption={
        isTr
          ? "Kesme kuvvetinin sıfır olduğu kesitte moment en büyüktür. Gerilme ise eksenden en uzak lifte (c) en büyüktür."
          : "The moment is highest where the shear force is zero. The stress is highest at the fiber farthest from the axis (c)."
      }
    >
      {/* Beam schematic top-left */}
      <g transform="translate(45, 22)">
        <rect x="20" y="34" width="310" height="14" fill="#64748b" rx="2" />
        {/* UDL arrows */}
        {[35, 80, 125, 170, 215, 260, 305].map((x) => (
          <g key={x}>
            <line x1={x} y1="12" x2={x} y2="30" stroke="#0284c7" strokeWidth="2" />
            <polygon points={`${x - 3},26 ${x + 3},26 ${x},33`} fill="#0284c7" />
          </g>
        ))}
        <line x1="35" y1="12" x2="305" y2="12" stroke="#0284c7" strokeWidth="2" />
        <text x="175" y="2" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
          w [kN/m]
        </text>
        {/* Supports */}
        <polygon points="20,48 11,64 29,64" fill="#334155" />
        <polygon points="330,48 321,64 339,64" fill="#334155" />
        {/* Shear diagram V(x) */}
        <line x1="20" y1="108" x2="330" y2="108" stroke="#94a3b8" strokeWidth="1" />
        <polygon points="20,84 175,108 20,108" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <polygon points="175,108 330,132 330,108" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <text x="14" y="112" textAnchor="end" fontSize="10" fontWeight="700" fill="#0369a1">
          V
        </text>
        {/* Moment diagram M(x) */}
        <line x1="20" y1="168" x2="330" y2="168" stroke="#94a3b8" strokeWidth="1" />
        <path d="M 20 168 Q 175 245 330 168 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="14" y="172" textAnchor="end" fontSize="10" fontWeight="700" fill="#b45309">
          M
        </text>
        <text x="175" y="228" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
          M_max = w · L² / 8
        </text>
      </g>

      {/* Right box: Stress profile */}
      <g transform="translate(415, 28)">
        <rect x="0" y="0" width="200" height="212" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="100" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Kesitte gerilme" : "Stress in the section"}
        </text>
        {/* Linear stress diagram */}
        <line x1="100" y1="45" x2="100" y2="145" stroke="#475569" strokeWidth="2" />
        <line x1="45" y1="95" x2="155" y2="95" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 2" />
        <polygon points="100,95 45,50 100,50" fill="#fca5a5" opacity="0.65" />
        <polygon points="100,95 155,140 100,140" fill="#93c5fd" opacity="0.65" />
        <line x1="45" y1="50" x2="155" y2="140" stroke="#0f172a" strokeWidth="2" />
        <text x="110" y="56" fontSize="9.5" fontWeight="700" fill="#b91c1c">
          {isTr ? "Basma (−σ)" : "Comp. (−σ)"}
        </text>
        <text x="42" y="138" fontSize="9.5" fontWeight="700" fill="#1d4ed8">
          {isTr ? "Çekme (+σ)" : "Tensile (+σ)"}
        </text>
        <text x="100" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
          σ_max = M · c / I
        </text>
        <text x="100" y="194" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
          δ_max = 5 · w · L⁴ / (384 · E · I)
        </text>
      </g>
    </DiagramFrame>
  );
}

export function BeamProfileInertiaDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  // Sections of nearly the same area (15–16 cm²); the factor compares with a solid square of equal area.
  const sections = [
    { x: 24, name: isTr ? "Dolu kare 39 × 39" : "Solid square 39 × 39", factor: "1×", inertia: "I = 19 cm⁴", bar: 6 },
    { x: 224, name: isTr ? "Kutu 100 × 100 × 4" : "Box 100 × 100 × 4", factor: "12×", inertia: "I = 232 cm⁴", bar: 73 },
    { x: 424, name: "IPE 140", factor: "24×", inertia: "I = 541 cm⁴", bar: 146 },
  ];
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Aynı miktarda çelik, farklı kesit: atalet momenti I" : "Same amount of steel, different section: moment of inertia I"}
      ariaLabel={
        isTr
          ? "Kesit alanı yaklaşık 15 cm² olan dolu kare, kutu profil ve IPE 140'ın atalet momentleri: 19, 232 ve 541 cm⁴"
          : "Moments of inertia of a solid square, a box section and an IPE 140 with about 15 cm² of steel: 19, 232 and 541 cm⁴"
      }
      caption={
        isTr
          ? "Üç kesit de metrede yaklaşık 12–13 kg'dır. Malzeme eksenden uzaklaştıkça kiriş aynı ağırlıkta çok daha az esner."
          : "All three sections weigh about 12–13 kg per meter. The farther the material is from the axis, the less a beam of the same weight bends."
      }
    >
      {sections.map((section, i) => (
        <g key={section.name} transform={`translate(${section.x}, 24)`}>
          <rect x="0" y="0" width="190" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="95" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
            {section.name}
          </text>
          {i === 0 && <rect x="79" y="66" width="32" height="32" fill="#64748b" />}
          {i === 1 && <rect x="56" y="43" width="78" height="78" fill="none" stroke="#0284c7" strokeWidth="4" />}
          {i === 2 && (
            <g fill="#059669">
              <rect x="66" y="36" width="58" height="6" />
              <rect x="93" y="42" width="4" height="80" />
              <rect x="66" y="122" width="58" height="6" />
            </g>
          )}
          <line x1="36" y1="82" x2="154" y2="82" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1" />
          <text x="95" y="154" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">
            {section.factor}
          </text>
          <rect x="22" y="166" width="146" height="10" rx="5" fill="#e2e8f0" />
          <rect x="22" y="166" width={section.bar} height="10" rx="5" fill="#0284c7" />
          <text x="95" y="200" textAnchor="middle" fontSize="11" fill="#475569">
            {section.inertia}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

/** Normal distribution of the assembly, drawn to the same scale as the two limits: 575 units per mm. */
const SIGMA = 0.2 / 3;
const assemblyCurve = Array.from({ length: 81 }, (_, i) => -0.28 + i * 0.007)
  .map((gap, i) => `${i === 0 ? "M" : "L"} ${(320 + gap * 575).toFixed(1)} ${(200 - 130 * Math.exp(-(gap * gap) / (2 * SIGMA * SIGMA))).toFixed(1)}`)
  .join(" ");

export function ToleranceWorstCaseVsRssDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Tolerans zinciri: en kötü durum ve istatistiksel yöntem (RSS)" : "Tolerance stack: worst case and statistical method (RSS)"}
      ariaLabel={
        isTr
          ? "Dört parçalık zincirde en kötü durum sınırı ±0,40 mm, istatistiksel sınır ±0,20 mm"
          : "For a stack of four parts the worst-case limit is ±0.40 mm and the statistical limit ±0.20 mm"
      }
      caption={
        isTr
          ? "Dört parçanın hepsinin aynı anda sınırda olması çok seyrektir. RSS bu yüzden daha dar bir aralık verir, ama süreçlerin merkezli ve yeterli olmasını ister (Cp ≥ 1,33)."
          : "All four parts are very rarely at their limit at the same time. This is why RSS gives a narrower range, but it needs centered and capable processes (Cp ≥ 1.33)."
      }
    >
      <path d={`${assemblyCurve} Z`} fill="#bae6fd" fillOpacity="0.45" stroke="#0284c7" strokeWidth="2.5" />
      <line x1="60" y1="200" x2="580" y2="200" stroke="#475569" strokeWidth="1.5" />
      <line x1="205" y1="46" x2="205" y2="200" stroke="#0369a1" strokeDasharray="4 3" strokeWidth="1.5" />
      <line x1="435" y1="46" x2="435" y2="200" stroke="#0369a1" strokeDasharray="4 3" strokeWidth="1.5" />
      <line x1="205" y1="52" x2="435" y2="52" stroke="#0369a1" strokeWidth="2.5" />
      <text x="320" y="40" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        {isTr ? "RSS: ±0,20 mm, montajların %99,73'ü" : "RSS: ±0.20 mm, 99.73% of assemblies"}
      </text>
      <line x1="90" y1="150" x2="90" y2="222" stroke="#dc2626" strokeWidth="2" />
      <line x1="550" y1="150" x2="550" y2="222" stroke="#dc2626" strokeWidth="2" />
      <line x1="90" y1="216" x2="550" y2="216" stroke="#dc2626" strokeWidth="2.5" />
      <text x="320" y="234" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b91c1c">
        {isTr ? "En kötü durum: ±0,40 mm, her montaj" : "Worst case: ±0.40 mm, every assembly"}
      </text>
      <text x="320" y="258" textAnchor="middle" fontSize="11" fill="#334155">
        {isTr
          ? "4 parça, her biri ±0,10 mm:  T_wc = Σ t_i = 0,40   T_rss = √(Σ t_i²) = 0,20"
          : "4 parts at ±0.10 mm each:  T_wc = Σ t_i = 0.40   T_rss = √(Σ t_i²) = 0.20"}
      </text>
    </DiagramFrame>
  );
}

export function ProcessCapabilityCpCpkDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Süreç yeterliliği: Cp yayılımı, Cpk merkezlemeyi ölçer" : "Process capability: Cp measures spread, Cpk centering"}
      ariaLabel={
        isTr
          ? "Merkezlenmiş Cp=Cpk=1,67 süreci ile ortalaması üst spesifikasyon sınırına kaymış düşük Cpk sürecinin karşılaştırması"
          : "Centered high-Cpk bell curve contrasted against a narrow off-center distribution risking USL scrap"
      }
      caption={
        isTr
          ? "Yüksek Cp tek başına yeterli değildir; takım aşınması veya fikstür kayması ortalama değeri kaydırırsa Cpk düşer ve hurda artar."
          : "High Cp alone cannot prevent scrap if mean shift occurs from tool wear; Cpk captures worst proximity to LSL or USL."
      }
    >
      {[
        { x: 24, ok: true, title: isTr ? "Merkezde: Cp = Cpk = 1,67" : "Centered: Cp = Cpk = 1.67", cx: 142, color: "#059669", bg: "#ecfdf5", br: "#6ee7b7" },
        { x: 332, ok: false, title: isTr ? "Kaymış: Cp = 1,67, Cpk = 0,65" : "Shifted: Cp = 1.67, Cpk = 0.65", cx: 199, color: "#dc2626", bg: "#fff1f2", br: "#fda4af" },
      ].map((c) => (
        <g key={c.title} transform={`translate(${c.x}, 24)`}>
          <rect x="0" y="0" width="284" height="218" rx="12" fill={c.bg} stroke={c.br} strokeWidth="1.5" />
          <text x="142" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
            {c.title}
          </text>
          <line x1="25" y1="175" x2="259" y2="175" stroke="#475569" strokeWidth="1.5" />
          {/* LSL & USL */}
          <line x1="48" y1="54" x2="48" y2="180" stroke="#334155" strokeWidth="2" strokeDasharray="4 2" />
          <line x1="236" y1="54" x2="236" y2="180" stroke="#334155" strokeWidth="2" strokeDasharray="4 2" />
          <text x="48" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
            LSL
          </text>
          <text x="236" y="196" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
            USL
          </text>
          {/* Curve */}
          <path
            d={`M ${c.cx - 65} 175 C ${c.cx - 30} 175 ${c.cx - 22} 66 ${c.cx} 66 C ${c.cx + 22} 66 ${c.cx + 30} 175 ${c.cx + 65} 175`}
            fill={c.color}
            opacity="0.22"
            stroke={c.color}
            strokeWidth="2.5"
          />
          <line x1={c.cx} y1="64" x2={c.cx} y2="175" stroke={c.color} strokeDasharray="3 2" strokeWidth="1.5" />
          <text x="142" y="210" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={c.color}>
            {c.ok ? (isTr ? "Dağılım sınırların içinde" : "The spread is inside the limits") : (isTr ? "Üst sınırı aşan parçalar hurda" : "Parts beyond the USL are scrap")}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}
