import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function FlowVelocityProfilesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Laminer (Re < 2300) vs. Türbülanslı (Re > 4000) Hız Profili" : "Laminar (Re < 2300) vs. Turbulent (Re > 4000) Velocity Profiles"}
      ariaLabel={
        isTr
          ? "Laminer akışta parabolik ve vmax = 2·vort profili ile türbülanslı akışta düzleşmiş çekirdek profili"
          : "Parabolic laminar velocity distribution vs blunted turbulent core velocity profile inside a circular pipe"
      }
      caption={
        isTr
          ? "Laminer akışta merkez hızı ortalamanın iki katıdır (vmax = 2·v); türbülanslı akışta çekirdek düzleşir ve çeper sürtünmesi artar."
          : "Laminar pipe flow forms a parabolic profile (vmax = 2·v); turbulent mixing flattens the core and steepens wall shear."
      }
    >
      {/* Left: Laminar */}
      <rect x="25" y="25" width="285" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="167" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        {isTr ? "Laminer Akış (Re < 2300)" : "Laminar Flow (Re < 2300)"}
      </text>
      <line x1="55" y1="75" x2="280" y2="75" stroke="#334155" strokeWidth="3" />
      <line x1="55" y1="185" x2="280" y2="185" stroke="#334155" strokeWidth="3" />
      <path d="M 90 75 Q 245 130 90 185" fill="#bae6fd" opacity="0.5" stroke="#0284c7" strokeWidth="2.5" />
      <line x1="90" y1="130" x2="168" y2="130" stroke="#0284c7" strokeWidth="2.5" />
      <text x="195" y="134" fontSize="11" fontWeight="700" fill="#0369a1">
        vmax = 2·v
      </text>
      <text x="167" y="218" textAnchor="middle" fontSize="11" fill="#475569">
        f = 64 / Re
      </text>

      {/* Right: Turbulent */}
      <rect x="330" y="25" width="285" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="472" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Türbülanslı Akış (Re > 4000)" : "Turbulent Flow (Re > 4000)"}
      </text>
      <line x1="360" y1="75" x2="585" y2="75" stroke="#334155" strokeWidth="3" />
      <line x1="360" y1="185" x2="585" y2="185" stroke="#334155" strokeWidth="3" />
      <path d="M 395 75 C 490 79 495 100 495 130 C 495 160 490 181 395 185" fill="#a7f3d0" opacity="0.5" stroke="#10b981" strokeWidth="2.5" />
      <line x1="395" y1="130" x2="493" y2="130" stroke="#10b981" strokeWidth="2.5" />
      <text x="536" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
        ≈ 1.2·v
      </text>
      <text x="472" y="218" textAnchor="middle" fontSize="11" fill="#475569">
        {isTr ? "Colebrook-White: f(Re, ε/D)" : "Colebrook-White: f(Re, ε/D)"}
      </text>
    </DiagramFrame>
  );
}

export function DarcyHeadLossPipelineDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Boru Hattında Darcy-Weisbach ve Yerel Kayıp Bileşenleri" : "Darcy-Weisbach Friction & Local Head Loss Components"}
      ariaLabel={
        isTr
          ? "Boru uzunluğu boyunca doğrusal sürtünme kaybı hf ile vana ve dirseklerde yerel kayıp K·v²/2g şeması"
          : "Pipeline energy grade drop across linear Darcy-Weisbach friction hf and local fittings K·v²/2g"
      }
      caption={
        isTr
          ? "Toplam basınç kaybı sürekli boru sürtünmesi (f·L/D) ve yerel dirsek/vana kayıplarının (ΣK) toplamıdır; hız v karesiyle arttığı için çap küçültmek kaybı hızla büyütür."
          : "Total head loss combines straight-pipe friction (f·L/D) and fitting coefficients (ΣK); both scale with v²."
      }
    >
      {/* Energy Grade Line */}
      <polyline points="50,50 280,78 300,98 460,118 480,138 590,152" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="165" y="48" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Enerji Çizgisi (EGL)" : "Energy Grade Line"}
      </text>
      {/* Pipe */}
      <rect x="45" y="168" width="545" height="32" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
      {/* Valve / Fitting markers */}
      <polygon points="282,162 298,162 290,184" fill="#f59e0b" stroke="#b45309" />
      <polygon points="282,206 298,206 290,184" fill="#f59e0b" stroke="#b45309" />
      <text x="290" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">
        {isTr ? "Vana (K_vana)" : "Valve (K_valve)"}
      </text>
      <circle cx="470" cy="184" r="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <text x="470" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
        {isTr ? "Dirsek (K_90°)" : "Elbow (K_90°)"}
      </text>
      <text x="320" y="255" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        ΔH = [ f·(L/D) + ΣK ] · (v² / 2g)
      </text>
    </DiagramFrame>
  );
}

export function CouetteViscosityShearDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Newtonyen Akışkanda Dinamik Viskozite (τ = μ · dv/dy)" : "Newtonian Shear Viscosity Model (τ = μ · dv/dy)"}
      ariaLabel={
        isTr
          ? "Sabit alt plaka ile v hızıyla hareket eden üst plaka arasındaki y kalınlığında doğrusal hız dağılımı"
          : "Linear velocity gradient dv/dy between a stationary bottom plate and a moving top plate separated by gap h"
      }
      caption={
        isTr
          ? "Akışkan katmanları arası kayma gerilmesi τ, dinamik viskozite μ ve hız gradyeni (v / h) çarpımına eşittir."
          : "Fluid shear stress τ equals dynamic viscosity μ multiplied by the velocity gradient (du/dy = v / h)."
      }
    >
      <rect x="65" y="185" width="490" height="22" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
      <text x="310" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
        {isTr ? "Sabit Plaka (u = 0)" : "Stationary Plate (u = 0)"}
      </text>
      <rect x="65" y="55" width="490" height="22" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
      <text x="310" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
        {isTr ? "Hareketli Plaka (Hız v, Kuvvet F)" : "Moving Plate (Velocity v, Force F)"}
      </text>
      {/* Fluid velocity arrows */}
      <line x1="170" y1="77" x2="170" y2="185" stroke="#475569" strokeWidth="1.5" />
      <line x1="170" y1="185" x2="290" y2="77" stroke="#10b981" strokeWidth="2.5" />
      {[100, 128, 156].map((y, idx) => {
        const len = 95 - idx * 30;
        return (
          <g key={y}>
            <line x1="170" y1={y} x2={170 + len} y2={y} stroke="#10b981" strokeWidth="2" />
            <polygon points={`${170 + len - 5},${y - 4} ${170 + len - 5},${y + 4} ${170 + len + 2},${y}`} fill="#10b981" />
          </g>
        );
      })}
      <text x="355" y="135" fontSize="13" fontWeight="700" fill="#0f172a">
        τ = F / A = μ · (v / h)
      </text>
      <text x="125" y="135" textAnchor="end" fontSize="11" fontWeight="600" fill="#475569">
        dy = h
      </text>
    </DiagramFrame>
  );
}

export function IsoVgTemperatureCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Sıcaklıkla Viskozite Düşüşü ve Viskozite İndeksi (VI)" : "Viscosity-Temperature Decay & Viscosity Index (VI)"}
      ariaLabel={
        isTr
          ? "Sıcaklık 40 °C'den 100 °C'ye çıktığında yüksek VI sentetik yağın düşük VI mineral yağa göre viskozitesini daha iyi koruması"
          : "Comparison of High-VI synthetic vs Low-VI mineral oil viscosity drop between 40 °C and 100 °C"
      }
      caption={
        isTr
          ? "ISO VG numarası yalnızca 40 °C referansını verir; yüksek VI yağlar soğukta kolay akar, sıcakta yağ filmini daha iyi korur."
          : "ISO VG grades define viscosity at 40 °C only; high-VI oils resist thinning at elevated temperatures and pump easier when cold."
      }
    >
      <line x1="75" y1="220" x2="585" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="250" y1="30" x2="250" y2="220" stroke="#94a3b8" strokeDasharray="4 4" />
      <line x1="470" y1="30" x2="470" y2="220" stroke="#94a3b8" strokeDasharray="4 4" />
      <text x="250" y="238" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        40 °C (ISO VG)
      </text>
      <text x="470" y="238" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        100 °C
      </text>
      {/* Low VI */}
      <path d="M 105 38 Q 200 120 250 135 T 550 205" fill="none" stroke="#ef4444" strokeWidth="3" />
      {/* High VI */}
      <path d="M 105 72 Q 200 125 250 135 T 550 175" fill="none" stroke="#10b981" strokeWidth="3" />
      <circle cx="250" cy="135" r="5" fill="#0f172a" />
      <text x="360" y="138" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "Yüksek VI (Sentetik PAO)" : "High VI (Synthetic PAO)"}
      </text>
      <text x="360" y="200" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Düşük VI (Mineral)" : "Low VI (Mineral)"}
      </text>
    </DiagramFrame>
  );
}

export function StressStrainCurvesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Mühendislik Malzemelerinde Gerilme–Şekil Değiştirme (σ–ε) Eğrileri" : "Engineering Stress–Strain Curves (σ–ε)"}
      ariaLabel={
        isTr
          ? "Sünek yapı çeliği, yüksek mukavemetli alaşımlı çelik ve gevrek dökme demir çekme davranışları"
          : "Tensile curves contrasting ductile structural steel, high-strength alloy steel, and brittle cast iron"
      }
      caption={
        isTr
          ? "Elastik bölgede tüm çelikler aynı eğimle (E ≈ 210 GPa) yükselir; plastik akma uzaması kırılmadan önce uyarı sağlar."
          : "All steel grades share the elastic slope E ≈ 210 GPa; ductile elongation absorbs impact before fracture."
      }
    >
      <line x1="75" y1="220" x2="585" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      {/* Alloy steel */}
      <path d="M 75 220 L 125 48 Q 165 40 230 62" fill="none" stroke="#0284c7" strokeWidth="3" />
      {/* Ductile steel */}
      <path d="M 75 220 L 105 135 L 155 135 Q 290 95 495 112 L 515 135" fill="none" stroke="#10b981" strokeWidth="3" />
      {/* Brittle cast iron */}
      <path d="M 75 220 L 100 175 L 118 162" fill="none" stroke="#ef4444" strokeWidth="3" />
      <text x="238" y="65" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "42CrMo4 (Yüksek Rm, Orta A%)" : "42CrMo4 (High Rm, Mod. A%)"}
      </text>
      <text x="350" y="132" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "S235 / S355 (Yüksek Süneklik)" : "S235 / S355 (High Ductility)"}
      </text>
      <text x="126" y="168" fontSize="10" fontWeight="700" fill="#dc2626">
        {isTr ? "GG-25 (Gevrek)" : "Cast Iron (Brittle)"}
      </text>
      <text x="330" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Birim Şekil Değiştirme ε (%)" : "Strain ε (%)"}
      </text>
    </DiagramFrame>
  );
}

export function AshbyStrengthDensityDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Özgül Mukavemet ve Özgül Rijitlik Karşılaştırması" : "Specific Strength (σ / ρ) & Density Comparison"}
      ariaLabel={
        isTr
          ? "Çelik, alüminyum 7075-T6 ve titanyum Ti-6Al-4V malzemelerinin yoğunluk ve özgül akma dayanımı karşılaştırması"
          : "Comparison of density and strength-to-weight ratio across steel, Al 7075-T6, and Ti-6Al-4V"
      }
      caption={
        isTr
          ? "Alüminyum ve titanyum hafif tasarımda üstün özgül dayanım sunarken, hacim kısıtlı veya yüksek rijitlik (E) gereken parçalarda çelik rakipsiz kalır."
          : "Titanium and aluminum lead in strength-to-weight ratio, while steel remains unmatched for compact volume and high stiffness (E)."
      }
    >
      {[
        { y: 38, label: "S355 (7.85 g/cm³)", ratio: 45, text: "45 kN·m/kg", color: "#64748b" },
        { y: 92, label: "42CrMo4 QT (7.85 g/cm³)", ratio: 115, text: "115 kN·m/kg", color: "#0284c7" },
        { y: 146, label: "Al 7075-T6 (2.81 g/cm³)", ratio: 180, text: "180 kN·m/kg", color: "#10b981" },
        { y: 200, label: "Ti-6Al-4V (4.43 g/cm³)", ratio: 205, text: "205 kN·m/kg", color: "#8b5cf6" },
      ].map((m) => (
        <g key={m.label}>
          <text x="200" y={m.y + 18} textAnchor="end" fontSize="11" fontWeight="600" fill="#0f172a">
            {m.label}
          </text>
          <rect x="215" y={m.y} width="320" height="26" rx="6" fill="#e2e8f0" />
          <rect x="215" y={m.y} width={m.ratio * 1.45} height="26" rx="6" fill={m.color} />
          <text x={225 + m.ratio * 1.45} y={m.y + 17} fontSize="11" fontWeight="700" fill={m.color}>
            {m.text}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}
