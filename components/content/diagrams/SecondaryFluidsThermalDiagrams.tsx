import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function PumpSystemOperatingPointDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Pompa H–Q Eğrisi, Sistem Eğrisi ve Çalışma Noktası (BEP)" : "Pump H–Q Curve, System Curve & Operating Point (BEP)"}
      ariaLabel={
        isTr
          ? "Pompa basma yüksekliği eğrisi ile statik yük artı sürtünme kaybı sistem eğrisinin BEP noktasında kesişimi"
          : "Intersection of centrifugal pump head curve and system friction curve showing Best Efficiency Point and throttle vs VFD control"
      }
      caption={
        isTr
          ? "Seçilen çalışma noktası (BEP) en yüksek verim bölgesinin %80–%110 aralığında kalmalıdır; kısma vanası yerine frekans invertörü (VFD) kübik enerji tasarrufu sağlar."
          : "Select the operating point within 80%–110% of BEP; reducing flow via VFD speed follows affinity laws (P ∝ n³) unlike throttling valves."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <line x1="72" y1="215" x2="555" y2="215" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="28" x2="72" y2="215" stroke="#475569" strokeWidth="1.5" />
      <text x="315" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Debi Q [m³/h]" : "Flow Rate Q [m³/h]"}
      </text>
      <text x="24" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 122)">
        {isTr ? "Basma Yüksekliği H [m]" : "Total Head H [m]"}
      </text>

      {/* BEP band */}
      <rect x="285" y="34" width="110" height="181" fill="#dcfce7" opacity="0.55" />
      <text x="340" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
        {isTr ? "BEP Verim Bandı" : "BEP Zone"}
      </text>

      {/* Pump H-Q curve */}
      <path d="M 72 60 Q 290 66 510 185" fill="none" stroke="#0284c7" strokeWidth="3.2" />
      <text x="140" y="55" fontSize="10.5" fontWeight="700" fill="#0369a1">
        {isTr ? "Pompa Eğrisi (n₁)" : "Pump H–Q (n₁)"}
      </text>

      {/* System curve */}
      <path d="M 72 162 Q 260 156 500 50" fill="none" stroke="#dc2626" strokeWidth="3" />
      <line x1="72" y1="162" x2="500" y2="162" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="435" y="176" fontSize="10" fill="#64748b">
        H_statik
      </text>
      <text x="455" y="45" fontSize="10.5" fontWeight="700" fill="#b91c1c">
        {isTr ? "Sistem Eğrisi" : "System Curve"}
      </text>

      {/* Intersection */}
      <circle cx="342" cy="112" r="6" fill="#059669" stroke="#ffffff" strokeWidth="2" />
      <text x="355" y="128" fontSize="10.5" fontWeight="700" fill="#047857">
        {isTr ? "Çalışma Noktası" : "Operating Point"}
      </text>
    </DiagramFrame>
  );
}

export function PumpTypeHeadFlowDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Pompa Ailesi Seçim Haritası: Debi vs Basınç & Viskozite" : "Pump Family Selection Envelope: Flow vs. Head & Viscosity"}
      ariaLabel={
        isTr
          ? "Santrifüj, dişli, vida ve pistonlu pompaların debi-basınç ve yüksek viskozite uygulama bölgeleri"
          : "Application domains comparing centrifugal, gear, progressive cavity, and piston pumps by flow rate, pressure, and fluid viscosity"
      }
      caption={
        isTr
          ? "Viskozite > 150 cSt olduğunda santrifüj pompa verimi hızla düşer; pozitif deplasmanlı (dişli/vida) pompalar devreye girer."
          : "Above ~150 cSt viscosity, centrifugal efficiency plunges and positive displacement pumps (gear, screw, diaphragm) take over."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { x: 24, y: 26, w: 286, h: 100, title: isTr ? "Santrifüj (Radyal / Kademeli)" : "Centrifugal (Radial / Multistage)", sub: isTr ? "Yüksek debi, düşük-orta viskozite (<150 cSt)" : "High flow, clean low-viscosity (<150 cSt)", tag: "0.5–5000 m³/h · ≤40 bar", bg: "#eff6ff", br: "#93c5fd", tc: "#1e3a8a" },
        { x: 330, y: 26, w: 286, h: 100, title: isTr ? "İçten / Dıştan Dişli Pompa" : "External / Internal Gear Pump", sub: isTr ? "Yağlama ve hidrolik, yüksek viskozite (≤100k cSt)" : "Oils & polymers, steady metering (≤100k cSt)", tag: isTr ? "1–300 bar · Düşük pulsasyon" : "1–300 bar · Low pulsation", bg: "#ecfdf5", br: "#6ee7b7", tc: "#065f46" },
        { x: 24, y: 142, w: 286, h: 100, title: isTr ? "Eksantrik Vidalı / Monopompa" : "Progressive Cavity / Screw", sub: isTr ? "Çamurlu, tanecikli, kesme hassasiyetli akışkan" : "Slurry, viscous paste, shear-sensitive fluid", tag: isTr ? "≤48 bar · Kendi emişli" : "≤48 bar · Self-priming", bg: "#fffbeb", br: "#fcd34d", tc: "#92400e" },
        { x: 330, y: 142, w: 286, h: 100, title: isTr ? "Eksenel Pistonlu / Plunger" : "Axial Piston / Triplex Plunger", sub: isTr ? "Çok yüksek basınçlı hidrolik ve dozajlama" : "Ultra-high pressure hydraulic & metering", tag: isTr ? "150–700 bar · %92+ verim" : "150–700 bar · 92%+ efficiency", bg: "#fff1f2", br: "#fda4af", tc: "#9f1239" },
      ].map((c) => (
        <g key={c.title} transform={`translate(${c.x}, ${c.y})`}>
          <rect x="0" y="0" width={c.w} height={c.h} rx="12" fill={c.bg} stroke={c.br} strokeWidth="1.5" />
          <text x="16" y="26" fontSize="12" fontWeight="700" fill={c.tc}>
            {c.title}
          </text>
          <text x="16" y="52" fontSize="10.5" fill="#334155">
            {c.sub}
          </text>
          <text x="16" y="78" fontSize="11" fontWeight="700" fill={c.tc}>
            {c.tag}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function PipeThermalExpansionLoopDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Boru Hattı Termal Uzama (ΔL) ve U-Kompansatör Kontrolü" : "Pipe Thermal Expansion (ΔL) & U-Bend Loop Relief"}
      ariaLabel={
        isTr
          ? "Sabit mesnetler arasına yerleştirilen U-kompansatör ve eksenel körüklü genleşme parçası"
          : "Anchored pipe run showing axial thermal growth delta L absorbed by a U-bend expansion loop and guide supports"
      }
      caption={
        isTr
          ? "ΔL = L · α · ΔT formülüyle 100 m çelik boruda ΔT = 100 °C değişimi ~120 mm uzama üretir; sabit ankraj ve kılavuzsuz hat flanşları kırar."
          : "By ΔL = L·α·ΔT, a 100 m steel pipe heating 100 °C grows ~120 mm; anchor points and expansion loops prevent nozzle overloads."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {/* Anchored pipe with U-loop */}
      <g transform="translate(40, 32)">
        {/* Fixed anchors */}
        <rect x="0" y="132" width="16" height="44" fill="#334155" />
        <rect x="544" y="132" width="16" height="44" fill="#334155" />
        <text x="8" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
          {isTr ? "Ankraj" : "Anchor"}
        </text>
        <text x="552" y="194" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
          {isTr ? "Ankraj" : "Anchor"}
        </text>

        {/* Pipe U-loop path */}
        <path
          d="M 16 154 L 210 154 L 210 42 L 350 42 L 350 154 L 544 154"
          fill="none"
          stroke="#0284c7"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        {/* Guides */}
        <rect x="135" y="140" width="10" height="28" fill="#d97706" />
        <rect x="415" y="140" width="10" height="28" fill="#d97706" />
        <text x="140" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">
          {isTr ? "Kılavuz" : "Guide"}
        </text>
        <text x="420" y="186" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b45309">
          {isTr ? "Kılavuz" : "Guide"}
        </text>
        {/* Expansion arrows */}
        <line x1="75" y1="126" x2="120" y2="126" stroke="#dc2626" strokeWidth="2.5" />
        <polygon points="116,121 124,126 116,131" fill="#dc2626" />
        <line x1="485" y1="126" x2="440" y2="126" stroke="#dc2626" strokeWidth="2.5" />
        <polygon points="444,121 436,126 444,131" fill="#dc2626" />
        <text x="280" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369a1">
          {isTr ? "U-Kompansatör Genleşme Çevrimi" : "U-Bend Expansion Loop"}
        </text>
        <text x="280" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          ΔL = L · α · ΔT
        </text>
      </g>
      <text x="320" y="246" textAnchor="middle" fontSize="10.5" fill="#475569">
        {isTr
          ? "α_çelik ≈ 12×10⁻⁶ 1/°C  |  α_paslanmaz ≈ 16×10⁻⁶ 1/°C  |  α_bakır ≈ 17×10⁻⁶ 1/°C"
          : "α_steel ≈ 12×10⁻⁶ /°C  |  α_304SS ≈ 16×10⁻⁶ /°C  |  α_copper ≈ 17×10⁻⁶ /°C"}
      </text>
    </DiagramFrame>
  );
}

export function InsulationHeatLossProfileDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Çok Katmanlı Yalıtımda Radyal Sıcaklık Düşümü ve Çiğ Noktası" : "Radial Thermal Gradient Across Pipe Insulation & Condensation Risk"}
      ariaLabel={
        isTr
          ? "Boru iç akışkanı, çelik cidar ve yalıtım katmanı boyunca sıcaklık gradyanı ve dış yüzeyin çiğ noktası T_dew üzerinde kalması"
          : "Radial temperature drop curve from hot/cold fluid through steel wall and mineral wool insulation preventing surface condensation"
      }
      caption={
        isTr
          ? "Yalıtım kalınlığı (d_ins) yalnızca enerji kaybını azaltmaz; soğuk hatlarda dış yüzey sıcaklığını çiğ noktası (T_dew) üzerinde tutarak terlemeyi önler."
          : "Insulation thickness governs both heat loss Q and outer jacket temperature—keeping cold lines safely above ambient dew point T_dew."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {/* Layers */}
      <g transform="translate(50, 34)">
        <rect x="0" y="0" width="90" height="170" fill="#fee2e2" stroke="#fca5a5" strokeWidth="1" />
        <rect x="90" y="0" width="40" height="170" fill="#cbd5e1" stroke="#64748b" strokeWidth="1" />
        <rect x="130" y="0" width="180" height="170" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
        <rect x="310" y="0" width="20" height="170" fill="#94a3b8" />
        <rect x="330" y="0" width="210" height="170" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1" />

        <text x="45" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">
          {isTr ? "Akışkan" : "Fluid"}
        </text>
        <text x="110" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
          {isTr ? "Boru" : "Pipe"}
        </text>
        <text x="220" y="190" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">
          {isTr ? "Yalıtım (λ = 0,035–0,045 W/m·K)" : "Insulation (λ = 0.035–0.045 W/m·K)"}
        </text>
        <text x="435" y="190" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
          {isTr ? "Ortam T_∞" : "Ambient T_∞"}
        </text>

        {/* Temperature curve */}
        <path
          d="M 15 35 L 90 38 L 130 42 L 310 132 L 330 134 Q 395 148 525 148"
          fill="none"
          stroke="#dc2626"
          strokeWidth="3.2"
        />
        <text x="52" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
          T_i = 180°C
        </text>
        <text x="342" y="124" fontSize="10.5" fontWeight="700" fill="#b91c1c">
          T_s ≤ 45°C
        </text>
      </g>
      <text x="320" y="252" textAnchor="middle" fontSize="10.5" fill="#334155">
        {isTr
          ? "Emniyet Kuralı: Dokunma koruması için T_s ≤ 50°C | Terleme önleme için T_s > T_dew"
          : "Safety Criterion: Touch protection T_s ≤ 50°C  |  Anti-sweat cold pipe T_s > T_dew"}
      </text>
    </DiagramFrame>
  );
}

export function TitaniumStrengthTemperatureDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Titanyum Alaşımlarının Özgül Mukavemet ve Sıcaklık Dayanımı" : "Titanium Alloys: Specific Strength & Elevated Temperature Retention"}
      ariaLabel={
        isTr
          ? "Ti-6Al-4V Grade 5, alüminyum 7075 ve 316L paslanmaz çeliğin sıcaklık artışıyla akma dayanımı düşüş eğrileri"
          : "Elevated temperature yield strength retention of Ti-6Al-4V vs 7075-T6 aluminum and 316L steel up to 500°C"
      }
      caption={
        isTr
          ? "Ti-6Al-4V çeliğin %57 yoğunluğunda 880+ MPa akma dayanımı sunar ve 400°C'ye kadar alüminyumun çok ötesinde dayanımını korur."
          : "At 57% the density of steel, Ti-6Al-4V delivers 880+ MPa yield strength and maintains structural stability up to 400 °C."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <line x1="72" y1="215" x2="545" y2="215" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="28" x2="72" y2="215" stroke="#475569" strokeWidth="1.5" />
      <text x="308" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Çalışma Sıcaklığı [°C]" : "Operating Temperature [°C]"}
      </text>
      <text x="24" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 122)">
        {isTr ? "Özgül Dayanım [kN·m/kg]" : "Specific Strength [kN·m/kg]"}
      </text>
      {/* Ticks */}
      {[
        { x: 90, t: "20°C" },
        { x: 205, t: "150°C" },
        { x: 325, t: "300°C" },
        { x: 445, t: "450°C" },
        { x: 525, t: "550°C" },
      ].map((tk) => (
        <text key={tk.t} x={tk.x} y="230" textAnchor="middle" fontSize="9.5" fill="#64748b">
          {tk.t}
        </text>
      ))}
      {/* Ti-6Al-4V */}
      <path d="M 90 48 Q 300 62 460 112 L 525 148" fill="none" stroke="#0284c7" strokeWidth="3.2" />
      <text x="375" y="66" fontSize="11" fontWeight="700" fill="#0369a1">
        Ti-6Al-4V (Grade 5 · ρ = 4.43 g/cm³)
      </text>
      {/* Al 7075 */}
      <path d="M 90 66 Q 185 88 265 188 L 325 212" fill="none" stroke="#d97706" strokeWidth="2.8" />
      <text x="195" y="148" fontSize="10.5" fontWeight="700" fill="#b45309">
        {isTr ? "Al 7075-T6 (150 °C üstünde düşer)" : "Al 7075-T6 (drops above 150 °C)"}
      </text>
      {/* 316L SS */}
      <path d="M 90 175 L 525 188" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="390" y="176" fontSize="10.5" fontWeight="700" fill="#475569">
        AISI 316L (ρ = 8.0 g/cm³)
      </text>
    </DiagramFrame>
  );
}

export function TitaniumHeatZoneShieldingDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Titanyum TIG Kaynağında Çift Argon Koruması ve Renk Kodu" : "Titanium TIG Welding: Trailing Argon Shield & Heat-Tint Limits"}
      ariaLabel={
        isTr
          ? "Torç birincil argon gazı, arka takip koruma pabucu, kök koruma gazı ve gümüşten maviye kaynak renk kabul sınırı"
          : "Diagram of TIG torch gas lens, trailing shield, back purge argon, and weld discoloration acceptance from silver to blue"
      }
      caption={
        isTr
          ? "Titanyum 400°C üzerinde oksijen ve azotu emip kırılgan alfa-kılıf oluşturur; kaynak sonrası parlak gümüş veya açık saman rengi zorunludur."
          : "Above 400 °C hot titanium absorbs O₂/N₂ forming brittle alpha-case; trailing and back-purge argon must yield bright silver weld beads."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {/* Torch & trailing shield schematic */}
      <g transform="translate(36, 26)">
        <rect x="0" y="110" width="350" height="26" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        {/* Torch */}
        <polygon points="190,34 220,34 212,78 198,78" fill="#475569" />
        <line x1="205" y1="78" x2="205" y2="108" stroke="#f59e0b" strokeWidth="3" />
        {/* Trailing shield */}
        <rect x="85" y="64" width="100" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <text x="135" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369a1">
          {isTr ? "Arka Koruma (Ar)" : "Trailing Shield"}
        </text>
        {/* Back purge box */}
        <rect x="85" y="136" width="210" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
        <text x="190" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
          {isTr ? "Kök Koruması: %99.995 Ar (< 50 ppm O₂)" : "Back Purge: 99.995% Argon (< 50 ppm O₂)"}
        </text>
        <text x="205" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
          {isTr ? "TIG Torcu + Gaz Lens" : "TIG Torch + Gas Lens"}
        </text>
      </g>

      {/* Color acceptance guide on right */}
      <g transform="translate(415, 28)">
        <rect x="0" y="0" width="200" height="212" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="100" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "AWS D17.1 Renk Kabulü" : "Weld Color Acceptance"}
        </text>
        {[
          { y: 44, c: "#e2e8f0", label: isTr ? "Parlak Gümüş → KABUL" : "Bright Silver → PASS", tc: "#047857" },
          { y: 84, c: "#fde68a", label: isTr ? "Açık Saman → SINIRDA" : "Light Straw → MARGINAL", tc: "#b45309" },
          { y: 124, c: "#93c5fd", label: isTr ? "Koyu Mavi → RED!" : "Dark Blue → REJECT!", tc: "#dc2626" },
          { y: 164, c: "#f1f5f9", label: isTr ? "Toz Beyaz/Gri → KIRILGAN" : "Flaky White → BRITTLE", tc: "#991b1b" },
        ].map((item) => (
          <g key={item.label} transform={`translate(14, ${item.y})`}>
            <rect x="0" y="0" width="24" height="24" rx="4" fill={item.c} stroke="#64748b" />
            <text x="34" y="16" fontSize="10" fontWeight="700" fill={item.tc}>
              {item.label}
            </text>
          </g>
        ))}
      </g>
    </DiagramFrame>
  );
}
