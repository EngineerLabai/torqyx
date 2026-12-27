import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function PumpSystemOperatingPointDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Pompa eğrisi ile sistem eğrisinin kesiştiği çalışma noktası" : "Operating point where the pump curve meets the system curve"}
      ariaLabel={
        isTr
          ? "Pompa basma yüksekliği eğrisi ile statik yük artı sürtünme kaybı sistem eğrisinin BEP noktasında kesişimi"
          : "Intersection of centrifugal pump head curve and system friction curve showing Best Efficiency Point and throttle vs VFD control"
      }
      caption={
        isTr
          ? "Çalışma noktası, en verimli debinin (BEP) %80–110'u arasında kalmalıdır. Debiyi vanayla kısmak yerine devri düşürmek enerjiyi çok daha fazla azaltır: güç devrin küpüyle değişir."
          : "Keep the operating point between 80% and 110% of the best efficiency flow (BEP). Lowering the speed saves far more energy than throttling with a valve: power changes with the cube of the speed."
      }
    >
      <line x1="72" y1="215" x2="555" y2="215" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="28" x2="72" y2="215" stroke="#475569" strokeWidth="1.5" />
      <text x="315" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Debi Q [m³/h]" : "Flow Q [m³/h]"}
      </text>
      <text x="24" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 122)">
        {isTr ? "Basma yüksekliği H [m]" : "Head H [m]"}
      </text>

      {/* BEP band */}
      <rect x="285" y="34" width="110" height="181" fill="#dcfce7" opacity="0.55" />
      <text x="340" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#047857">
        {isTr ? "En verimli bölge" : "Best efficiency"}
      </text>

      {/* Pump H-Q curve */}
      <path d="M 72 60 Q 290 66 510 185" fill="none" stroke="#0284c7" strokeWidth="3.2" />
      <text x="140" y="55" fontSize="10.5" fontWeight="700" fill="#0369a1">
        {isTr ? "Pompa eğrisi" : "Pump curve"}
      </text>

      {/* System curve */}
      <path d="M 72 162 Q 260 156 500 50" fill="none" stroke="#dc2626" strokeWidth="3" />
      <line x1="72" y1="162" x2="500" y2="162" stroke="#94a3b8" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="84" y="177" fontSize="10" fill="#64748b">
        {isTr ? "statik yükseklik" : "static head"}
      </text>
      <text x="455" y="45" fontSize="10.5" fontWeight="700" fill="#b91c1c">
        {isTr ? "Sistem eğrisi" : "System curve"}
      </text>

      {/* Intersection */}
      <circle cx="342" cy="112" r="6" fill="#059669" stroke="#ffffff" strokeWidth="2" />
      <text x="376" y="113" fontSize="10.5" fontWeight="700" fill="#047857">
        {isTr ? "Çalışma noktası" : "Operating point"}
      </text>
    </DiagramFrame>
  );
}

export function PumpTypeHeadFlowDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Hangi pompa hangi debi, basınç ve viskoziteye uyar?" : "Which pump suits which flow, pressure and viscosity?"}
      ariaLabel={
        isTr
          ? "Santrifüj, dişli, vida ve pistonlu pompaların debi-basınç ve yüksek viskozite uygulama bölgeleri"
          : "Application domains comparing centrifugal, gear, progressive cavity, and piston pumps by flow rate, pressure, and fluid viscosity"
      }
      caption={
        isTr
          ? "Aralıklar yaklaşıktır. Viskozite 150 cSt'yi geçince santrifüj pompanın verimi hızla düşer; dişli, vidalı veya pistonlu pompa seçilir."
          : "The ranges are approximate. Above 150 cSt the efficiency of a centrifugal pump drops quickly; choose a gear, screw or piston pump."
      }
    >
      {[
        { x: 24, y: 26, w: 286, h: 100, title: isTr ? "Santrifüj pompa" : "Centrifugal pump", sub: isTr ? "Yüksek debi, ince akışkan (150 cSt'ye kadar)" : "High flow, thin fluid (up to 150 cSt)", tag: isTr ? "0,5–5000 m³/h, 40 bar'a kadar" : "0.5–5000 m³/h, up to 40 bar", bg: "#eff6ff", br: "#93c5fd", tc: "#1e3a8a" },
        { x: 330, y: 26, w: 286, h: 100, title: isTr ? "Dişli pompa" : "Gear pump", sub: isTr ? "Yağ ve hidrolik, kalın akışkan" : "Oil and hydraulics, thick fluid", tag: isTr ? "1–300 bar, düzgün akış" : "1–300 bar, even flow", bg: "#ecfdf5", br: "#6ee7b7", tc: "#065f46" },
        { x: 24, y: 142, w: 286, h: 100, title: isTr ? "Eksantrik vidalı pompa" : "Progressive cavity pump", sub: isTr ? "Çamur, tanecikli ve ezilmemesi gereken akışkan" : "Slurry, solids, fluid that must not be sheared", tag: isTr ? "48 bar'a kadar, kendi emer" : "Up to 48 bar, self-priming", bg: "#fffbeb", br: "#fcd34d", tc: "#92400e" },
        { x: 330, y: 142, w: 286, h: 100, title: isTr ? "Pistonlu pompa" : "Piston pump", sub: isTr ? "Yüksek basınçlı hidrolik ve dozajlama" : "High-pressure hydraulics and metering", tag: isTr ? "150–700 bar, verim %90 ve üzeri" : "150–700 bar, efficiency 90% and more", bg: "#fff1f2", br: "#fda4af", tc: "#9f1239" },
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
      locale={locale}
      title={isTr ? "Isınan borunun uzamasını karşılayan U dönüş" : "A U-shaped loop takes up the expansion of a hot pipe"}
      ariaLabel={
        isTr
          ? "Sabit mesnetler arasına yerleştirilen U-kompansatör ve eksenel körüklü genleşme parçası"
          : "Anchored pipe run showing axial thermal growth delta L absorbed by a U-bend expansion loop and guide supports"
      }
      caption={
        isTr
          ? "100 m çelik boru 100 °C ısınınca ΔL = L · α · ΔT = 120 mm uzar. U dönüş esneyerek bu uzamayı alır; kılavuzlar borunun yana kaçmasını önler."
          : "A steel pipe of 100 m heated by 100 °C grows by ΔL = L · α · ΔT = 120 mm. The loop bends and takes up this length; the guides keep the pipe from moving sideways."
      }
    >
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
          {isTr ? "U dönüş" : "Expansion loop"}
        </text>
        <text x="280" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fill="#dc2626">
          ΔL = L · α · ΔT
        </text>
      </g>
      <text x="320" y="246" textAnchor="middle" fontSize="10.5" fill="#475569">
        {isTr
          ? "α (10⁻⁶ 1/°C): çelik 12, paslanmaz çelik 16, bakır 17"
          : "α (10⁻⁶ 1/°C): steel 12, stainless steel 16, copper 17"}
      </text>
    </DiagramFrame>
  );
}

export function InsulationHeatLossProfileDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Yalıtımlı boruda sıcaklığın içten dışa düşüşü" : "Temperature from the inside to the outside of an insulated pipe"}
      ariaLabel={
        isTr
          ? "Boru iç akışkanı, çelik cidar ve yalıtım katmanı boyunca sıcaklık gradyanı ve dış yüzeyin çiğ noktası T_dew üzerinde kalması"
          : "Radial temperature drop curve from hot/cold fluid through steel wall and mineral wool insulation preventing surface condensation"
      }
      caption={
        isTr
          ? "Düşüşün neredeyse tamamı yalıtımdadır, çünkü çelik ısıyı çok daha iyi iletir. Soğuk hatta aynı yalıtım dış yüzeyi çiğ noktasının üstünde tutar ve terlemeyi önler."
          : "Almost the whole drop is in the insulation, because steel conducts heat far better. On a cold line the same insulation keeps the surface above the dew point and prevents condensation."
      }
    >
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
          {isTr ? "Ortam" : "Air"}
        </text>

        {/* Temperature curve */}
        <path
          d="M 15 35 L 90 38 L 130 42 L 310 132 L 330 134 Q 395 148 525 148"
          fill="none"
          stroke="#dc2626"
          strokeWidth="3.2"
        />
        <text x="52" y="28" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
          T_i = 180 °C
        </text>
        <text x="342" y="124" fontSize="10.5" fontWeight="700" fill="#b91c1c">
          T_s = 45 °C
        </text>
      </g>
      <text x="320" y="252" textAnchor="middle" fontSize="10.5" fill="#334155">
        {isTr
          ? "Yüzey sıcaklığı T_s: sıcak hatta dokunma için en çok 50 °C, soğuk hatta çiğ noktasının üstünde"
          : "Surface temperature T_s: at most 50 °C to touch on a hot line, above the dew point on a cold line"}
      </text>
    </DiagramFrame>
  );
}

export function TitaniumStrengthTemperatureDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Sıcaklık arttıkça özgül dayanım (şematik)" : "Specific strength as temperature rises (schematic)"}
      ariaLabel={
        isTr
          ? "Ti-6Al-4V Grade 5, alüminyum 7075 ve 316L paslanmaz çeliğin sıcaklık artışıyla akma dayanımı düşüş eğrileri"
          : "Elevated temperature yield strength retention of Ti-6Al-4V vs 7075-T6 aluminum and 316L steel up to 500°C"
      }
      caption={
        isTr
          ? "Ti-6Al-4V'nin yoğunluğu çeliğin %57'sidir, akma dayanımı oda sıcaklığında yaklaşık 880 MPa'dır. 7075 alüminyum 150 °C'den sonra dayanımını hızla yitirir."
          : "Ti-6Al-4V has 57% of the density of steel and a yield strength of about 880 MPa at room temperature. 7075 aluminum loses its strength quickly above 150 °C."
      }
    >
      <line x1="72" y1="215" x2="545" y2="215" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="28" x2="72" y2="215" stroke="#475569" strokeWidth="1.5" />
      <text x="308" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Çalışma sıcaklığı [°C]" : "Operating temperature [°C]"}
      </text>
      <text x="24" y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 122)">
        {isTr ? "Akma dayanımı / yoğunluk" : "Yield strength / density"}
      </text>
      {/* Ticks */}
      {[
        { x: 90, t: "20" },
        { x: 205, t: "150" },
        { x: 325, t: "300" },
        { x: 445, t: "450" },
        { x: 525, t: "550" },
      ].map((tk) => (
        <text key={tk.t} x={tk.x} y="230" textAnchor="middle" fontSize="9.5" fill="#64748b">
          {tk.t}
        </text>
      ))}
      {/* Ti-6Al-4V */}
      <path d="M 90 48 Q 300 62 460 112 L 525 148" fill="none" stroke="#0284c7" strokeWidth="3.2" />
      <text x="375" y="66" fontSize="11" fontWeight="700" fill="#0369a1">
        Ti-6Al-4V, 4.43 g/cm³
      </text>
      {/* Al 7075 */}
      <path d="M 90 66 Q 185 88 265 188 L 325 212" fill="none" stroke="#d97706" strokeWidth="2.8" />
      <text x="246" y="150" fontSize="10.5" fontWeight="700" fill="#b45309">
        {isTr ? "7075-T6 alüminyum, 2,81 g/cm³" : "7075-T6 aluminum, 2.81 g/cm³"}
      </text>
      {/* 316L SS */}
      <path d="M 90 175 L 525 188" fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="390" y="176" fontSize="10.5" fontWeight="700" fill="#475569">
        316L, 8.0 g/cm³
      </text>
    </DiagramFrame>
  );
}

export function TitaniumHeatZoneShieldingDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Titanyum TIG kaynağında argon koruması ve kaynak rengi" : "Argon shielding and weld color in titanium TIG welding"}
      ariaLabel={
        isTr
          ? "Torç birincil argon gazı, arka takip koruma pabucu, kök koruma gazı ve gümüşten maviye kaynak renk kabul sınırı"
          : "Diagram of TIG torch gas lens, trailing shield, back purge argon, and weld discoloration acceptance from silver to blue"
      }
      caption={
        isTr
          ? "Titanyum 400 °C'nin üstünde oksijen ve azotu emer ve gevrekleşir. Bu yüzden kaynağın önü, arkası ve kökü argonla korunur; dikişin rengi korumanın yeterli olup olmadığını gösterir."
          : "Above 400 °C titanium absorbs oxygen and nitrogen and turns brittle. This is why argon protects the weld in front, behind and at the root; the color of the bead shows whether the shielding was good enough."
      }
    >
      {/* Torch & trailing shield schematic */}
      <g transform="translate(36, 26)">
        <rect x="0" y="110" width="350" height="26" rx="3" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
        {/* Torch */}
        <polygon points="190,34 220,34 212,78 198,78" fill="#475569" />
        <line x1="205" y1="78" x2="205" y2="108" stroke="#f59e0b" strokeWidth="3" />
        {/* Trailing shield */}
        <rect x="85" y="64" width="100" height="24" rx="4" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
        <text x="135" y="80" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369a1">
          {isTr ? "Arka koruma" : "Trailing shield"}
        </text>
        {/* Back purge box */}
        <rect x="85" y="136" width="210" height="28" rx="4" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.2" />
        <text x="190" y="154" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
          {isTr ? "Kök koruması: %99,995 argon" : "Back purge: 99.995% argon"}
        </text>
        <text x="205" y="24" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">
          {isTr ? "TIG torcu, gaz mercekli" : "TIG torch with gas lens"}
        </text>
      </g>

      {/* Color acceptance guide on right */}
      <g transform="translate(415, 28)">
        <rect x="0" y="0" width="200" height="212" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="100" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Dikiş rengi (AWS D17.1)" : "Bead color (AWS D17.1)"}
        </text>
        {[
          { y: 44, c: "#e2e8f0", label: isTr ? "Parlak gümüş: kabul" : "Bright silver: accept", tc: "#047857" },
          { y: 84, c: "#fde68a", label: isTr ? "Açık saman: kabul" : "Light straw: accept", tc: "#b45309" },
          { y: 124, c: "#93c5fd", label: isTr ? "Koyu mavi: ret" : "Dark blue: reject", tc: "#dc2626" },
          { y: 164, c: "#f1f5f9", label: isTr ? "Gri, beyaz toz: ret, gevrek" : "Gray, white flakes: reject", tc: "#991b1b" },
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
