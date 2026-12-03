import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function KeywayShearBearingDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "DIN 6885 Kama Bağlantısında Kesme ve Ezilme Alanları" : "DIN 6885 Keyway Shear vs. Bearing Stress Zones"}
      ariaLabel={
        isTr
          ? "Mil ve göbek kanalı arasındaki kamada kesme yüzeyi b çarpı L ve ezilme yan yüzeyi t2 çarpı L gösterimi"
          : "Cross-section and side view showing key shear plane b by L and side bearing compression face h/2 by L"
      }
      caption={
        isTr
          ? "Darbe altında en yüksek gerilme yan ezilme yüzeyinde (h/2 · L) doğar; ezilme tahkiki genelde kesme tahkikinden önce sınır belirler."
          : "Bearing pressure on the flank height (h/2 × L) is typically twice as critical as core shear across width b × L."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {/* Shaft & Hub cross-section on left */}
      <g transform="translate(155, 138)">
        <circle cx="0" cy="0" r="88" fill="#f1f5f9" stroke="#64748b" strokeWidth="2" strokeDasharray="5 3" />
        <text x="-80" y="-76" fontSize="11" fontWeight="600" fill="#475569">
          {isTr ? "Göbek (Hub)" : "Hub bore"}
        </text>
        <circle cx="0" cy="0" r="56" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
        {/* Key pocket */}
        <rect x="-15" y="-73" width="30" height="32" rx="2" fill="#fde68a" stroke="#b45309" strokeWidth="2" />
        {/* Bearing face highlight */}
        <line x1="15" y1="-73" x2="15" y2="-56" stroke="#dc2626" strokeWidth="4" />
        <line x1="-15" y1="-56" x2="-15" y2="-41" stroke="#dc2626" strokeWidth="4" />
        {/* Shear line */}
        <line x1="-22" y1="-56" x2="22" y2="-56" stroke="#0284c7" strokeWidth="2.5" strokeDasharray="4 2" />
        <text x="0" y="6" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
          d
        </text>
        <text x="0" y="-79" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
          b
        </text>
        <text x="24" y="-62" fontSize="10" fontWeight="700" fill="#dc2626">
          {isTr ? "Ezilme (~h/2)" : "Bearing (~h/2)"}
        </text>
        <text x="-84" y="-52" fontSize="10" fontWeight="700" fill="#0369a1">
          {isTr ? "Kesme (b·L)" : "Shear (b·L)"}
        </text>
      </g>

      {/* Formula / criteria boxes on right */}
      <g transform="translate(320, 34)">
        <rect x="0" y="0" width="295" height="92" rx="10" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
        <text x="16" y="24" fontSize="12" fontWeight="700" fill="#1e3a8a">
          {isTr ? "1. Kesme Gerilmesi (Shear)" : "1. Key Cross-Section Shear"}
        </text>
        <text x="16" y="48" fontSize="13" fontWeight="700" fill="#0284c7">
          τ = F_t / (b · L_eff) ≤ τ_allow
        </text>
        <text x="16" y="72" fontSize="11" fill="#334155">
          {isTr ? "F_t = 2·T / d   |   Alan: b × L_eff" : "F_t = 2·T / d   |   Shear area: b × L_eff"}
        </text>

        <rect x="0" y="108" width="295" height="96" rx="10" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
        <text x="16" y="132" fontSize="12" fontWeight="700" fill="#991b1b">
          {isTr ? "2. Yan Yüzey Ezilmesi (Bearing)" : "2. Side Flank Bearing Pressure"}
        </text>
        <text x="16" y="156" fontSize="13" fontWeight="700" fill="#dc2626">
          p = (F_t · K_A) / ((h − t₁) · L_eff) ≤ p_allow
        </text>
        <text x="16" y="180" fontSize="11" fill="#334155">
          {isTr ? "K_A: Darbe/yük paylaşım katsayısı (≥1.25)" : "K_A: Application & multi-key shock factor"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function KeywayNotchConcentrationDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Kama Kanalında Gerilme Yığılması (Kt / Kf)" : "Stress Concentration Factor at Shaft Keyway Corners"}
      ariaLabel={
        isTr
          ? "Sled-runner yuvarlatılmış bitişli kanal ile keskin dik freze kanalının burulma yorulma faktörlerinin karşılaştırması"
          : "Comparison of sled-runner round-end keyway against sharp end-milled keyseat corner stress concentration"
      }
      caption={
        isTr
          ? "Küçük köşe radyüsü (r) ve keskin kanal bitişi Kt değerini 3.0 üzerine çıkarır; sled-runner freze ve boncuk radyüs yorulma ömrünü belirgin artırır."
          : "Tight fillet radii (r/h < 0.02) push torsional Kt above 3.0; generous bottom radii and sled-runner runouts cut fatigue failures."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <g transform="translate(26, 26)">
        <rect x="0" y="0" width="280" height="215" rx="12" fill="#fff1f2" stroke="#fda4af" strokeWidth="1.5" />
        <text x="140" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#9f1239">
          {isTr ? "Keskin Köşeli / Kutu Bitiş (Profile)" : "Sharp Corner / Profiled End-Mill"}
        </text>
        <rect x="35" y="48" width="210" height="90" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <rect x="85" y="48" width="110" height="44" fill="#ffffff" stroke="#be123c" strokeWidth="2.5" />
        <circle cx="85" cy="92" r="10" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <circle cx="195" cy="92" r="10" fill="none" stroke="#e11d48" strokeWidth="2" strokeDasharray="3 2" />
        <text x="140" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#be123c">
          K_t ≈ 2.8 – 3.4 (r → 0.1 mm)
        </text>
        <text x="140" y="188" textAnchor="middle" fontSize="10.5" fill="#475569">
          {isTr ? "Yüksek burulma çentik hassasiyeti" : "Severe torsional fatigue crack initiation"}
        </text>
      </g>
      <g transform="translate(334, 26)">
        <rect x="0" y="0" width="280" height="215" rx="12" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="140" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
          {isTr ? "Sled-Runner + Köşe Radyüsü" : "Sled-Runner + Generous Fillet r"}
        </text>
        <rect x="35" y="48" width="210" height="90" rx="8" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        <path
          d="M 65 48 Q 95 48 110 82 Q 116 92 130 92 L 185 92 Q 198 92 204 82 Q 214 48 245 48 Z"
          fill="#ffffff"
          stroke="#059669"
          strokeWidth="2.5"
        />
        <text x="140" y="164" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
          K_t ≈ 1.6 – 2.1 (r ≥ 0.05·d)
        </text>
        <text x="140" y="188" textAnchor="middle" fontSize="10.5" fill="#475569">
          {isTr ? "Akıcı gerilme çizgisi · Yüksek ömür" : "Smooth stress flow · Higher endurance limit"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function HelicalSpringGeometryDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "EN 13906 Helisel Bası Yayı Geometrisi ve Wahl Faktörü" : "EN 13906 Helical Spring Geometry & Wahl Curvature"}
      ariaLabel={
        isTr
          ? "Tel çapı d, ortalama sarım çapı D, yay indeksi C = D/d ve iç lifte Wahl gerilme yoğunlaşması"
          : "Helical coil cross-section showing wire diameter d, mean coil diameter D, index C=D/d, and peak shear on the inner fiber"
      }
      caption={
        isTr
          ? "Önerilen yay indeksi C = D/d genellikle 4–12 arasındadır. İç sarım yüzeyi eğrilik nedeniyle en yüksek τ_max gerilmesine maruz kalır."
          : "Recommended spring index C = D/d stays between 4 and 12; inner coil fibers experience maximum torsional + direct shear multiplied by Kw."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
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
          D ({isTr ? "Ort. Çap" : "Mean Dia."})
        </text>
        <text x="14" y="79" fontSize="11" fontWeight="700" fill="#0f172a">
          d
        </text>
      </g>

      {/* Equations & index zones on right */}
      <g transform="translate(295, 28)">
        <rect x="0" y="0" width="320" height="106" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="16" y="24" fontSize="12" fontWeight="700" fill="#0f172a">
          {isTr ? "Wahl Gerilme Düzeltmesi (τ_max)" : "Wahl Shear Stress Equation (τ_max)"}
        </text>
        <text x="16" y="48" fontSize="12.5" fontWeight="700" fill="#0284c7">
          τ = K_w · (8 · F · D) / (π · d³)
        </text>
        <text x="16" y="72" fontSize="11" fill="#334155">
          K_w = (4C − 1)/(4C − 4) + 0.615/C   (C = D/d)
        </text>
        <text x="16" y="94" fontSize="10.5" fill="#dc2626">
          {isTr ? "• C = 4 → K_w = 1.40 (%40 ek gerilme!)" : "• C = 4 → K_w = 1.40 (+40% inner fiber stress)"}
        </text>

        <rect x="0" y="118" width="320" height="94" rx="10" fill="#ecfdf5" stroke="#6ee7b7" strokeWidth="1.5" />
        <text x="16" y="142" fontSize="12" fontWeight="700" fill="#065f46">
          {isTr ? "Yay İndeksi Tasarım Penceresi" : "Spring Index Design Window"}
        </text>
        <text x="16" y="166" fontSize="11" fill="#334155">
          {isTr ? "C < 4 : Sarım zorluğu, aşırı K_w" : "C < 4 : Coiling difficulty, excessive K_w"}
        </text>
        <text x="16" y="184" fontSize="11" fontWeight="700" fill="#047857">
          {isTr ? "4 ≤ C ≤ 12 : İdeal imalat ve kararlılık" : "4 ≤ C ≤ 12 : Optimal manufacture & buckling margin"}
        </text>
        <text x="16" y="202" fontSize="11" fill="#334155">
          {isTr ? "C > 14 : Dolaşma ve düşük burkulma yükü" : "C > 14 : Tangling & low buckling stability"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function SpringForceDeflectionDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Kuvvet–Sehim Karakteristiği ve Blok Boyu Emniyeti" : "Force–Deflection Curve & Solid-Height Margin"}
      ariaLabel={
        isTr
          ? "Ön yük F1, çalışma yükü F2 ve blok boyu F_c arasındaki lineer yay sertliği R eğrisi"
          : "Linear spring rate R graph marking preload F1, working load F2, and coil-bind solid force Fc"
      }
      caption={
        isTr
          ? "Çalışma stroku s2 sonunda blok boyuna (Lc) çarpmamak için minimum sarım boşluğu emniyet payı (sa) bırakılmalıdır."
          : "Maintain an active coil clearance margin (sa) beyond working deflection s2 so dynamic surges do not hit solid height Lc."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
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
        {isTr ? "Blok Bölgesi" : "Solid Bind"}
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
        {isTr ? "Çalışma Stroku h" : "Working Stroke h"}
      </text>
      <text x="430" y="135" textAnchor="middle" fontSize="10" fontWeight="600" fill="#059669">
        s_a ≥ 10%
      </text>
      <text x="220" y="96" fontSize="11.5" fontWeight="700" fill="#0f172a">
        R = (G · d⁴) / (8 · D³ · n) [N/mm]
      </text>
    </DiagramFrame>
  );
}

export function BeamBendingShearMomentDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Euler-Bernoulli Kiriş: Kesme Kuvveti V(x) ve Eğilme Momenti M(x)" : "Euler-Bernoulli Beam: Shear V(x) & Moment M(x) Diagrams"}
      ariaLabel={
        isTr
          ? "Basit mesnetli yayılı yüklü kirişte maksimum moment M_max ve tarafsız eksen gerilme dağılımı"
          : "Simply supported beam with uniformly distributed load showing zero shear at midspan peak moment and linear bending stress"
      }
      caption={
        isTr
          ? "Kesme kuvvetinin sıfırlandığı (V = 0) kesitte eğilme momenti M_max tepe yapar; gerilme en dış lifte (y = c) maksimumdur."
          : "Peak bending moment M_max coincides with zero shear (V = 0); normal stress σ = M·y / I peaks at outer fibers."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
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
        <text x="175" y="8" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
          w [kN/m]
        </text>
        {/* Supports */}
        <polygon points="20,48 11,64 29,64" fill="#334155" />
        <polygon points="330,48 321,64 339,64" fill="#334155" />
        {/* Shear diagram V(x) */}
        <line x1="20" y1="108" x2="330" y2="108" stroke="#94a3b8" strokeWidth="1" />
        <polygon points="20,84 175,108 20,108" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <polygon points="175,108 330,132 330,108" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <text x="0" y="102" fontSize="10" fontWeight="700" fill="#0369a1">
          V(x)
        </text>
        {/* Moment diagram M(x) */}
        <line x1="20" y1="168" x2="330" y2="168" stroke="#94a3b8" strokeWidth="1" />
        <path d="M 20 168 Q 175 245 330 168 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="0" y="182" fontSize="10" fontWeight="700" fill="#b45309">
          M(x)
        </text>
        <text x="175" y="228" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
          M_max = w·L² / 8
        </text>
      </g>

      {/* Right box: Stress profile */}
      <g transform="translate(415, 28)">
        <rect x="0" y="0" width="200" height="212" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="100" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Kesit Gerilme Dağılımı" : "Section Stress Profile"}
        </text>
        {/* Linear stress diagram */}
        <line x1="100" y1="45" x2="100" y2="145" stroke="#475569" strokeWidth="2" />
        <line x1="45" y1="95" x2="155" y2="95" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4 2" />
        <polygon points="100,95 45,50 100,50" fill="#fca5a5" opacity="0.65" />
        <polygon points="100,95 155,140 100,140" fill="#93c5fd" opacity="0.65" />
        <line x1="45" y1="50" x2="155" y2="140" stroke="#0f172a" strokeWidth="2" />
        <text x="110" y="56" fontSize="9.5" fontWeight="700" fill="#b91c1c">
          {isTr ? "Bası (-σ)" : "Comp. (-σ)"}
        </text>
        <text x="42" y="138" fontSize="9.5" fontWeight="700" fill="#1d4ed8">
          {isTr ? "Çekme (+σ)" : "Tensile (+σ)"}
        </text>
        <text x="100" y="172" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
          σ_max = M · c / I_z
        </text>
        <text x="100" y="194" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#475569">
          δ_max = 5·w·L⁴ / (384·E·I)
        </text>
      </g>
    </DiagramFrame>
  );
}

export function BeamProfileInertiaDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Eşit Kesit Alanında Profil Şeklinin Atalet Momenti (I) Etkisi" : "Cross-Section Inertia (I) Comparison at Equal Material Area"}
      ariaLabel={
        isTr
          ? "Dolu kare, kutu profil ve IPE profilin aynı kütlede sunduğu farklı atalet momenti değerleri"
          : "Comparison of solid bar, hollow box tube, and I-beam second moment of area at equivalent cross-sectional area"
      }
      caption={
        isTr
          ? "Malzemeyi tarafsız eksenden uzaklaştırmak (başlık/flanş) aynı ağırlıkta eğilme rijitliğini (I) 5–12 kat artırır."
          : "Distributing flange material away from the neutral axis multiplies section stiffness (I) and load capacity without adding weight."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { x: 24, name: isTr ? "Dolu Kare" : "Solid Square", idx: "1.0× I", note: isTr ? "Yüksek öz ağırlık" : "Low stiffness/mass", w: 30 },
        { x: 224, name: isTr ? "Kutu Profil (SHS)" : "Hollow Box (SHS)", idx: "4.8× I", note: isTr ? "Burulmaya da dirençli" : "Balanced torsion & bend", w: 85 },
        { x: 424, name: isTr ? "I-Profil (IPE / HEB)" : "I-Beam (IPE / HEB)", idx: "10.5× I", note: isTr ? "Maksimum eğilme verimi" : "Peak bending efficiency", w: 145 },
      ].map((p, i) => (
        <g key={p.name} transform={`translate(${p.x}, 24)`}>
          <rect x="0" y="0" width="190" height="218" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="95" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
            {p.name}
          </text>
          {i === 0 && <rect x="67" y="54" width="56" height="56" fill="#64748b" />}
          {i === 1 && (
            <g>
              <rect x="57" y="44" width="76" height="76" fill="#0284c7" />
              <rect x="69" y="56" width="52" height="52" fill="#ffffff" />
            </g>
          )}
          {i === 2 && (
            <g fill="#059669">
              <rect x="58" y="42" width="74" height="14" />
              <rect x="88" y="56" width="14" height="52" />
              <rect x="58" y="108" width="74" height="14" />
            </g>
          )}
          <line x1="36" y1="82" x2="154" y2="82" stroke="#dc2626" strokeDasharray="3 2" strokeWidth="1" />
          <text x="95" y="148" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0f172a">
            {p.idx}
          </text>
          <rect x="22" y="160" width="146" height="10" rx="5" fill="#e2e8f0" />
          <rect x="22" y="160" width={p.w} height="10" rx="5" fill="#0284c7" />
          <text x="95" y="192" textAnchor="middle" fontSize="10.5" fill="#475569">
            {p.note}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function ToleranceWorstCaseVsRssDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Tolerans Zinciri: Kötü Durum (Worst-Case) vs İstatistiksel (RSS)" : "Tolerance Stack-Up: Worst-Case vs. Statistical RSS"}
      ariaLabel={
        isTr
          ? "Doğrusal toplam T_wc = sum(ti) ile karekök toplam T_rss = sqrt(sum(ti^2)) dağılım farkı"
          : "Comparison of linear worst-case summation against root-sum-square normal assembly distribution"
      }
      caption={
        isTr
          ? "Parça sayısı (n) arttıkça hepsinin aynı anda sınırda olma olasılığı düşer; RSS modeli imalat maliyetini azaltırken Cp ≥ 1.33 gerektirir."
          : "As part count n grows, simultaneous extreme limits become rare; RSS loosens tolerances safely when process capability Cp ≥ 1.33."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <line x1="60" y1="205" x2="580" y2="205" stroke="#475569" strokeWidth="1.5" />
      {/* Worst-case span */}
      <line x1="90" y1="180" x2="550" y2="180" stroke="#dc2626" strokeWidth="3" />
      <line x1="90" y1="168" x2="90" y2="210" stroke="#dc2626" strokeWidth="2" />
      <line x1="550" y1="168" x2="550" y2="210" stroke="#dc2626" strokeWidth="2" />
      <text x="320" y="166" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b91c1c">
        {isTr ? "Worst-Case: ±T_wc = Σ ±t_i  (%100 garanti)" : "Worst-Case: ±T_wc = Σ ±t_i  (100% deterministic)"}
      </text>

      {/* Normal / RSS bell curve */}
      <path
        d="M 110 205 C 180 205 225 62 320 62 C 415 62 460 205 530 205"
        fill="#bae6fd"
        opacity="0.45"
        stroke="#0284c7"
        strokeWidth="3"
      />
      <line x1="175" y1="115" x2="465" y2="115" stroke="#0369a1" strokeWidth="2.5" />
      <line x1="175" y1="105" x2="175" y2="210" stroke="#0369a1" strokeDasharray="4 3" strokeWidth="1.5" />
      <line x1="465" y1="105" x2="465" y2="210" stroke="#0369a1" strokeDasharray="4 3" strokeWidth="1.5" />
      <text x="320" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        {isTr ? "RSS (3σ): ±T_rss = √(Σ t_i²)  (%99.73 uyum)" : "RSS (3σ): ±T_rss = √(Σ t_i²)  (99.73% assembly yield)"}
      </text>
      <text x="320" y="236" textAnchor="middle" fontSize="11" fill="#334155">
        {isTr ? "Örnek (4 × ±0.10 mm): Worst-Case = ±0.40 mm  |  RSS = ±0.20 mm" : "Example (4 × ±0.10 mm): Worst-Case = ±0.40 mm  |  RSS = ±0.20 mm"}
      </text>
    </DiagramFrame>
  );
}

export function ProcessCapabilityCpCpkDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Süreç Yeterliliği: Cp (Yayılım) vs Cpk (Merkezleme)" : "Process Capability: Cp (Spread) vs. Cpk (Centering)"}
      ariaLabel={
        isTr
          ? "Merkezlenmiş Cp=Cpk=1.67 süreci ile ortalaması üst spesifikasyon sınırına kaymış düşük Cpk sürecinin karşılaştırması"
          : "Centered high-Cpk bell curve contrasted against a narrow off-center distribution risking USL scrap"
      }
      caption={
        isTr
          ? "Yüksek Cp tek başına yeterli değildir; takım aşınması veya fikstür kayması ortalama değeri kaydırırsa Cpk düşer ve hurda artar."
          : "High Cp alone cannot prevent scrap if mean shift occurs from tool wear; Cpk captures worst proximity to LSL or USL."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { x: 24, ok: true, title: isTr ? "Merkezlenmiş Süreç (Cp = Cpk = 1.67)" : "Centered Process (Cp = Cpk = 1.67)", cx: 140, color: "#059669", bg: "#ecfdf5", br: "#6ee7b7" },
        { x: 332, ok: false, title: isTr ? "Kaymış Süreç (Cp = 1.67, Cpk = 0.65)" : "Shifted Mean (Cp = 1.67, Cpk = 0.65)", cx: 215, color: "#dc2626", bg: "#fff1f2", br: "#fda4af" },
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
            {c.ok ? (isTr ? "İstatistiksel güvenlik sağlanıyor" : "In statistical control (< 1 ppm)") : (isTr ? "Üst sınır taşma / hurda riski!" : "High USL reject risk!")}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}
