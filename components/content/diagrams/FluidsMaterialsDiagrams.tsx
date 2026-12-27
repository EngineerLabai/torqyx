import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function FlowVelocityProfilesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Boruda hız dağılımı: laminer ve türbülanslı akış" : "Velocity across a pipe: laminar and turbulent flow"}
      ariaLabel={
        isTr
          ? "Laminer akışta parabolik ve vmax = 2·vort profili ile türbülanslı akışta düzleşmiş çekirdek profili"
          : "Parabolic laminar velocity distribution vs blunted turbulent core velocity profile inside a circular pipe"
      }
      caption={
        isTr
          ? "Laminer akışta ortadaki hız ortalamanın iki katıdır. Türbülanslı akışta hız neredeyse bütün kesitte aynıdır ve yalnız duvarda hızla düşer."
          : "In laminar flow the velocity in the middle is twice the average. In turbulent flow it is almost the same across the pipe and only drops close to the wall."
      }
    >
      {/* Left: Laminar */}
      <rect x="25" y="25" width="285" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="167" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        {isTr ? "Laminer: Re < 2300" : "Laminar: Re < 2300"}
      </text>
      <line x1="55" y1="75" x2="280" y2="75" stroke="#334155" strokeWidth="3" />
      <line x1="55" y1="185" x2="280" y2="185" stroke="#334155" strokeWidth="3" />
      <path d="M 90 75 Q 245 130 90 185" fill="#bae6fd" opacity="0.5" stroke="#0284c7" strokeWidth="2.5" />
      <line x1="90" y1="130" x2="168" y2="130" stroke="#0284c7" strokeWidth="2.5" />
      <text x="195" y="134" fontSize="11" fontWeight="700" fill="#0369a1">
        v_max = 2 · v
      </text>
      <text x="167" y="218" textAnchor="middle" fontSize="11" fill="#475569">
        f = 64 / Re
      </text>

      {/* Right: Turbulent */}
      <rect x="330" y="25" width="285" height="215" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="472" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Türbülanslı: Re > 4000" : "Turbulent: Re > 4000"}
      </text>
      <line x1="360" y1="75" x2="585" y2="75" stroke="#334155" strokeWidth="3" />
      <line x1="360" y1="185" x2="585" y2="185" stroke="#334155" strokeWidth="3" />
      <path d="M 395 75 C 490 79 495 100 495 130 C 495 160 490 181 395 185" fill="#a7f3d0" opacity="0.5" stroke="#10b981" strokeWidth="2.5" />
      <line x1="395" y1="130" x2="493" y2="130" stroke="#10b981" strokeWidth="2.5" />
      <text x="536" y="134" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
        ≈ 1.2 · v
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
      locale={locale}
      title={isTr ? "Düz boru kaybı ve yerel kayıplar" : "Loss in straight pipe and in fittings"}
      ariaLabel={
        isTr
          ? "Boru uzunluğu boyunca doğrusal sürtünme kaybı hf ile vana ve dirseklerde yerel kayıp K·v²/2g şeması"
          : "Pipeline energy grade drop across linear Darcy-Weisbach friction hf and local fittings K·v²/2g"
      }
      caption={
        isTr
          ? "Enerji çizgisi düz boruda yavaş, vana ve dirsekte birden düşer. İki kayıp da hızın karesiyle büyür; bu yüzden çapı küçültmek pahalıya gelir."
          : "The energy line falls slowly along straight pipe and suddenly at a valve or elbow. Both losses grow with the square of the velocity, which is why a smaller pipe is costly."
      }
    >
      {/* Energy Grade Line */}
      <polyline points="50,50 280,78 300,98 460,118 480,138 590,152" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="165" y="48" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Enerji çizgisi" : "Energy line"}
      </text>
      {/* Pipe */}
      <rect x="45" y="168" width="545" height="32" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
      {/* Valve / Fitting markers */}
      <polygon points="282,162 298,162 290,184" fill="#f59e0b" stroke="#b45309" />
      <polygon points="282,206 298,206 290,184" fill="#f59e0b" stroke="#b45309" />
      <text x="290" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">
        {isTr ? "Vana" : "Valve"}
      </text>
      <circle cx="470" cy="184" r="14" fill="#bae6fd" stroke="#0284c7" strokeWidth="2" />
      <text x="470" y="228" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369a1">
        {isTr ? "Dirsek" : "Elbow"}
      </text>
      <text x="320" y="255" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        ΔH = (f · L / D + ΣK) · v² / (2 · g)
      </text>
    </DiagramFrame>
  );
}

export function CouetteViscosityShearDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Viskozite nedir? İki plaka arasındaki yağ filmi" : "What is viscosity? An oil film between two plates"}
      ariaLabel={
        isTr
          ? "Sabit alt plaka ile v hızıyla hareket eden üst plaka arasındaki y kalınlığında doğrusal hız dağılımı"
          : "Linear velocity gradient dv/dy between a stationary bottom plate and a moving top plate separated by gap h"
      }
      caption={
        isTr
          ? "Üst plakayı çekmek için gereken kuvvet hızla ve viskoziteyle artar, film kalınlaştıkça azalır."
          : "The force needed to pull the upper plate grows with speed and viscosity and falls as the film gets thicker."
      }
    >
      <rect x="65" y="185" width="490" height="22" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
      <text x="310" y="200" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
        {isTr ? "Duran plaka" : "Fixed plate"}
      </text>
      <rect x="65" y="55" width="490" height="22" fill="#0284c7" stroke="#0369a1" strokeWidth="1.5" />
      <text x="310" y="70" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
        {isTr ? "Hareketli plaka: hız v, kuvvet F" : "Moving plate: velocity v, force F"}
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
        {isTr ? "film kalınlığı h" : "film thickness h"}
      </text>
    </DiagramFrame>
  );
}

export function IsoVgTemperatureCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Viskozite indeksi (VI): sıcaklıkla incelme (şematik)" : "Viscosity index (VI): thinning with temperature (schematic)"}
      ariaLabel={
        isTr
          ? "Sıcaklık 40 °C'den 100 °C'ye çıktığında yüksek VI sentetik yağın düşük VI mineral yağa göre viskozitesini daha iyi koruması"
          : "Comparison of High-VI synthetic vs Low-VI mineral oil viscosity drop between 40 °C and 100 °C"
      }
      caption={
        isTr
          ? "İki yağ da aynı ISO VG sınıfındadır, çünkü sınıf yalnız 40 °C'deki değeri verir. VI yüksekse yağ soğukta daha ince, sıcakta daha kalın kalır."
          : "Both oils have the same ISO VG grade, because the grade only gives the value at 40 °C. With a high VI the oil stays thinner when cold and thicker when hot."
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
        {isTr ? "Yüksek VI: sentetik (PAO)" : "High VI: synthetic (PAO)"}
      </text>
      <text x="360" y="200" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Düşük VI: mineral" : "Low VI: mineral"}
      </text>
    </DiagramFrame>
  );
}

export function StressStrainCurvesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Üç malzemenin çekme eğrisi (şematik)" : "Tensile curves of three materials (schematic)"}
      ariaLabel={
        isTr
          ? "Sünek yapı çeliği, yüksek mukavemetli alaşımlı çelik ve gevrek dökme demir çekme davranışları"
          : "Tensile curves contrasting ductile structural steel, high-strength alloy steel, and brittle cast iron"
      }
      caption={
        isTr
          ? "Başlangıçtaki eğim E modülüdür ve bütün çeliklerde yaklaşık 210 GPa'dır. Yumuşak çelik kopmadan önce uzar ve uyarır; dökme demir uyarmadan kırılır."
          : "The slope at the start is the modulus E, about 210 GPa for every steel. Mild steel stretches and gives warning before it breaks; cast iron breaks without warning."
      }
    >
      <line x1="75" y1="220" x2="585" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      {/* Alloy steel */}
      <path d="M 75 220 L 115 60 Q 160 38 230 62" fill="none" stroke="#0284c7" strokeWidth="3" />
      {/* Ductile steel */}
      <path d="M 75 220 L 95 140 L 150 140 Q 290 92 440 98 Q 490 101 515 128" fill="none" stroke="#10b981" strokeWidth="3" />
      {/* Brittle cast iron */}
      <path d="M 75 220 Q 92 178 112 160" fill="none" stroke="#ef4444" strokeWidth="3" />
      <text x="238" y="65" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "42CrMo4: yüksek dayanım, az uzama" : "42CrMo4: high strength, little stretch"}
      </text>
      <text x="300" y="126" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "S235: uzayarak uyarır" : "S235: stretches first"}
      </text>
      <text x="126" y="168" fontSize="10" fontWeight="700" fill="#dc2626">
        {isTr ? "Dökme demir: gevrek" : "Cast iron: brittle"}
      </text>
      <text x="330" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Birim uzama ε" : "Strain ε"}
      </text>
      <text x="28" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 28 125)">
        {isTr ? "Gerilme σ" : "Stress σ"}
      </text>
    </DiagramFrame>
  );
}

export function AshbyStrengthDensityDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Özgül dayanım: akma dayanımı bölü yoğunluk" : "Specific strength: yield strength divided by density"}
      ariaLabel={
        isTr
          ? "Çelik, alüminyum 7075-T6 ve titanyum Ti-6Al-4V malzemelerinin yoğunluk ve özgül akma dayanımı karşılaştırması"
          : "Comparison of density and strength-to-weight ratio across steel, Al 7075-T6, and Ti-6Al-4V"
      }
      caption={
        isTr
          ? "Ağırlık önemliyse titanyum ve alüminyum öndedir. Yer darsa veya parça az esnemeliyse çelik daha iyi sonuç verir."
          : "When weight matters, titanium and aluminum lead. Where space is tight or the part must not flex, steel is the better choice."
      }
    >
      {[
        { y: 38, label: "S355, 7.85 g/cm³", ratio: 45, text: "45 kN·m/kg", color: "#64748b" },
        { y: 92, label: "42CrMo4 +QT, 7.85 g/cm³", ratio: 115, text: "115 kN·m/kg", color: "#0284c7" },
        { y: 146, label: "7075-T6, 2.81 g/cm³", ratio: 180, text: "180 kN·m/kg", color: "#10b981" },
        { y: 200, label: "Ti-6Al-4V, 4.43 g/cm³", ratio: 205, text: "205 kN·m/kg", color: "#8b5cf6" },
      ].map((m) => (
        <g key={m.label}>
          <text x="200" y={m.y + 18} textAnchor="end" fontSize="11" fontWeight="600" fill="#0f172a">
            {m.label}
          </text>
          <rect x="215" y={m.y} width="320" height="26" rx="6" fill="#e2e8f0" />
          <rect x="215" y={m.y} width={m.ratio * 1.5} height="26" rx="6" fill={m.color} />
          <text x="545" y={m.y + 17} fontSize="11" fontWeight="700" fill="#334155">
            {m.text}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}
