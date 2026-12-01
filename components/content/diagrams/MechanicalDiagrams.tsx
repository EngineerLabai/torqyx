import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function BearingLoadDirectionsDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Rulman Tiplerine Göre Yük Taşıma Kapasitesi" : "Load Direction Capability by Bearing Type"}
      ariaLabel={
        isTr
          ? "Sabit bilyalı, eğik bilyalı ve konik makaralı rulmanlarda radyal Fr ve eksenel Fa yük dağılımı"
          : "Radial Fr and axial Fa load paths across deep groove, angular contact, and tapered roller bearings"
      }
      caption={
        isTr
          ? "Sabit bilyalı rulman ağırlıklı olarak radyal yük taşırken, temas açısı (α) arttıkça eksenel yük kapasitesi yükselir."
          : "Deep groove ball bearings mainly carry radial load Fr; increasing contact angle (α) boosts axial thrust Fa capacity."
      }
    >
      {/* 3 boxes representing 3 bearing classes */}
      {[
        { x: 20, title: isTr ? "Sabit Bilyalı (62xx)" : "Deep Groove (62xx)", fr: 70, fa: 22, angle: "0°" },
        { x: 225, title: isTr ? "Eğik Bilyalı (72xx)" : "Angular Contact (72xx)", fr: 60, fa: 65, angle: "40°" },
        { x: 430, title: isTr ? "Konik Makaralı (302xx)" : "Tapered Roller (302xx)", fr: 85, fa: 75, angle: "15°–28°" },
      ].map((b) => (
        <g key={b.title} transform={`translate(${b.x}, 20)`}>
          <rect x="0" y="0" width="190" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="95" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
            {b.title}
          </text>
          {/* Housing / Shaft schematic */}
          <rect x="35" y="42" width="120" height="16" rx="2" fill="#94a3b8" />
          <rect x="35" y="102" width="120" height="16" rx="2" fill="#94a3b8" />
          <circle cx="95" cy="80" r="21" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
          <circle cx="95" cy="80" r="9" fill="#10b981" />
          {/* Radial arrow */}
          <line x1="95" y1="126" x2="95" y2="152" stroke="#0284c7" strokeWidth="3" />
          <polygon points="89,147 101,147 95,157" fill="#0284c7" />
          <text x="108" y="148" fontSize="11" fontWeight="600" fill="#0369a1">
            Fr
          </text>
          {/* Angle badge */}
          <text x="95" y="172" textAnchor="middle" fontSize="10" fill="#475569">
            {isTr ? `Temas açısı α: ${b.angle}` : `Contact α: ${b.angle}`}
          </text>
          {/* Bars */}
          <text x="16" y="192" fontSize="10" fill="#334155">
            Fr
          </text>
          <rect x="36" y="183" width="135" height="9" rx="4" fill="#e2e8f0" />
          <rect x="36" y="183" width={b.fr * 1.35} height="9" rx="4" fill="#0284c7" />
          <text x="16" y="212" fontSize="10" fill="#334155">
            Fa
          </text>
          <rect x="36" y="203" width="135" height="9" rx="4" fill="#e2e8f0" />
          <rect x="36" y="203" width={b.fa * 1.35} height="9" rx="4" fill="#10b981" />
        </g>
      ))}
    </DiagramFrame>
  );
}

export function BearingLifeCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "ISO 281 L10 Ömür Eğrisi: Yük Oranı (C/P) Etkisi" : "ISO 281 L10 Life Curve: Effect of C/P Load Ratio"}
      ariaLabel={
        isTr
          ? "Yük yarıya indirildiğinde bilyalı rulmanda L10 ömrünün 8 kat, makaralı rulmanda 10.1 kat artmasını gösteren eğri"
          : "Log-scale curve showing L10 bearing life multiplying by 8x for ball bearings and 10.1x for roller bearings when load halves"
      }
      caption={
        isTr
          ? "Bilyalı rulmanlarda p = 3, makaralı rulmanlarda p = 10/3 üssü geçerlidir: yük %20 azalırsa bilyalı rulman ömrü neredeyse iki katına çıkar."
          : "With p = 3 (ball) and p = 10/3 (roller), cutting dynamic equivalent load P by 20% nearly doubles L10 fatigue life."
      }
    >
      <line x1="70" y1="225" x2="590" y2="225" stroke="#475569" strokeWidth="1.5" />
      <line x1="70" y1="25" x2="70" y2="225" stroke="#475569" strokeWidth="1.5" />
      <text x="330" y="252" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Dinamik Yük Oranı (C / P)" : "Dynamic Load Ratio (C / P)"}
      </text>
      <text x="24" y="130" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 130)">
        L10 (10⁶ rev)
      </text>
      {/* Grid ticks */}
      {[
        { x: 140, label: "2" },
        { x: 250, label: "4" },
        { x: 360, label: "6" },
        { x: 470, label: "8" },
        { x: 560, label: "10" },
      ].map((t) => (
        <g key={t.label}>
          <line x1={t.x} y1="30" x2={t.x} y2="225" stroke="#f1f5f9" strokeWidth="1" />
          <text x={t.x} y="240" textAnchor="middle" fontSize="10" fill="#64748b">
            {t.label}
          </text>
        </g>
      ))}
      {/* Ball p=3 curve */}
      <path d="M 100 218 Q 280 205 560 72" fill="none" stroke="#0284c7" strokeWidth="3" />
      {/* Roller p=10/3 curve */}
      <path d="M 100 216 Q 270 192 560 38" fill="none" stroke="#10b981" strokeWidth="3" />
      {/* Legend */}
      <rect x="95" y="38" width="235" height="58" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <line x1="110" y1="58" x2="140" y2="58" stroke="#10b981" strokeWidth="3" />
      <text x="148" y="62" fontSize="11" fontWeight="600" fill="#0f172a">
        {isTr ? "Makaralı: L10 = (C/P)^(10/3)" : "Roller: L10 = (C/P)^(10/3)"}
      </text>
      <line x1="110" y1="78" x2="140" y2="78" stroke="#0284c7" strokeWidth="3" />
      <text x="148" y="82" fontSize="11" fontWeight="600" fill="#0f172a">
        {isTr ? "Bilyalı: L10 = (C/P)^3" : "Ball: L10 = (C/P)^3"}
      </text>
      <text x="455" y="145" fontSize="10" fill="#0369a1" fontWeight="600">
        {isTr ? "P / 2 → Ömür ×8" : "P / 2 → Life ×8"}
      </text>
    </DiagramFrame>
  );
}

export function RotorUnbalancePlanesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Statik vs. Çift (Dinamik) Dengesizlik Modelleri" : "Static vs. Couple Unbalance & Two-Plane Balancing"}
      ariaLabel={
        isTr
          ? "Tek düzlemde giderilebilen statik dengesizlik ile iki balans düzlemi gerektiren dinamik çift dengesizlik şeması"
          : "Comparison between single-plane static unbalance and two-plane dynamic couple unbalance"
      }
      caption={
        isTr
          ? "Uzun rotorlarda uçlardaki zıt kütleler statik dengede görünse bile devirde moment oluşturur ve mutlaka iki düzlemde dengelenmelidir."
          : "Long rotors may pass static checks while opposing masses create dynamic couple moments requiring two correction planes."
      }
    >
      {/* Left: Static */}
      <rect x="20" y="20" width="290" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="165" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "1. Statik Dengesizlik (Tek Düzlem)" : "1. Static Unbalance (Single Plane)"}
      </text>
      <line x1="45" y1="135" x2="285" y2="135" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="135" y="82" width="60" height="106" rx="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <circle cx="165" cy="96" r="8" fill="#ef4444" />
      <line x1="165" y1="82" x2="165" y2="58" stroke="#ef4444" strokeWidth="2.5" />
      <polygon points="160,62 170,62 165,53" fill="#ef4444" />
      <text x="178" y="68" fontSize="11" fontWeight="700" fill="#dc2626">
        Fc
      </text>
      <text x="165" y="220" textAnchor="middle" fontSize="11" fill="#475569">
        {isTr ? "İnce diskler (L/D < 0.5)" : "Narrow discs (L/D < 0.5)"}
      </text>

      {/* Right: Couple / Dynamic */}
      <rect x="330" y="20" width="290" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="475" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "2. Çift Dengesizlik (İki Düzlem)" : "2. Couple Unbalance (Two Planes)"}
      </text>
      <line x1="355" y1="135" x2="595" y2="135" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="395" y="95" width="160" height="80" rx="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      {/* Plane 1 up */}
      <circle cx="415" cy="107" r="7" fill="#0284c7" />
      <line x1="415" y1="95" x2="415" y2="66" stroke="#0284c7" strokeWidth="2.5" />
      <polygon points="410,70 420,70 415,61" fill="#0284c7" />
      <text x="424" y="75" fontSize="10" fontWeight="700" fill="#0369a1">
        U1
      </text>
      {/* Plane 2 down */}
      <circle cx="535" cy="163" r="7" fill="#10b981" />
      <line x1="535" y1="175" x2="535" y2="204" stroke="#10b981" strokeWidth="2.5" />
      <polygon points="530,200 540,200 535,209" fill="#10b981" />
      <text x="544" y="200" fontSize="10" fontWeight="700" fill="#047857">
        U2
      </text>
      <text x="475" y="232" textAnchor="middle" fontSize="11" fill="#475569">
        {isTr ? "Uzun şaft / motor rotoru" : "Long shaft / motor rotor"}
      </text>
    </DiagramFrame>
  );
}

export function VibrationResonanceZonesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Rezonans Eğrisi ve Emniyetli Çalışma Bölgeleri (f / fn)" : "Resonance Amplification & Safe Operating Zones (f / fn)"}
      ariaLabel={
        isTr
          ? "Tahrik frekansının doğal frekansa yaklaştığı r = 1.0 noktasında genlik sıçraması ve emniyetli alt/üst bölgeler"
          : "Amplitude amplification peak at frequency ratio f/fn = 1 showing safe subcritical and supercritical bands"
      }
      caption={
        isTr
          ? "Çalışma frekansı doğal frekansın %70 altında (rijit bölge) veya %130 üzerinde (süperkritik izolasyon) tutulmalıdır."
          : "Keep operating speed below 0.70·fn (subcritical) or above 1.30·fn (supercritical) to avoid resonance amplification."
      }
    >
      {/* Resonance Danger Band */}
      <rect x="235" y="25" width="120" height="200" fill="#fee2e2" opacity="0.7" />
      <text x="295" y="43" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">
        {isTr ? "Rezonans (0.7–1.3 fn)" : "Resonance (0.7–1.3 fn)"}
      </text>
      {/* Safe bands */}
      <rect x="75" y="25" width="160" height="200" fill="#dcfce7" opacity="0.45" />
      <rect x="355" y="25" width="235" height="200" fill="#e0f2fe" opacity="0.45" />
      {/* Axes */}
      <line x1="75" y1="225" x2="595" y2="225" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="225" stroke="#475569" strokeWidth="1.5" />
      {/* Curve */}
      <path d="M 75 190 Q 210 182 265 110 T 295 45 T 325 115 Q 375 198 585 218" fill="none" stroke="#0f172a" strokeWidth="3" />
      <line x1="295" y1="45" x2="295" y2="225" stroke="#dc2626" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x="295" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b91c1c">
        r = 1.0 (fn)
      </text>
      <text x="155" y="242" textAnchor="middle" fontSize="10" fontWeight="600" fill="#15803d">
        {isTr ? "Rijit Bölge (<0.7)" : "Subcritical (<0.7)"}
      </text>
      <text x="470" y="242" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369a1">
        {isTr ? "İzolasyon (>1.41)" : "Isolation (>1.41)"}
      </text>
    </DiagramFrame>
  );
}

export function FatigueSnCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Wöhler (S-N) Yorulma Eğrisi: Çelik vs. Alüminyum" : "Wöhler S-N Fatigue Curve: Steel vs. Aluminum"}
      ariaLabel={
        isTr
          ? "Çelikte 10^6–10^7 çevrimde yorulma sınırı platosu oluşurken alüminyumda eğrinin düşmeye devam etmesi"
          : "S-N log-log graph showing steel endurance plateau around 10^6-10^7 cycles versus continuously sloping aluminum"
      }
      caption={
        isTr
          ? "Çelikler N > 10⁶–10⁷ çevrimde yatay bir yorulma sınırına (Se) oturur; alüminyum ise sürekli aşağı eğimlidir."
          : "Ferrous steels reach an endurance limit plateau above 10⁶–10⁷ cycles, whereas aluminum has no true endurance plateau."
      }
    >
      <line x1="75" y1="220" x2="590" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      <text x="330" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Çevrim Sayısı N (log)" : "Cycles to Failure N (log scale)"}
      </text>
      <text x="26" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 26 125)">
        {isTr ? "Gerilme Genliği (MPa)" : "Stress Amplitude (MPa)"}
      </text>
      {/* Steel curve */}
      <polyline points="90,45 180,55 370,120 570,120" fill="none" stroke="#0284c7" strokeWidth="3" />
      {/* Aluminum curve */}
      <polyline points="90,105 180,125 370,170 570,202" fill="none" stroke="#10b981" strokeWidth="3" strokeDasharray="6 3" />
      {/* Endurance knee */}
      <line x1="370" y1="25" x2="370" y2="220" stroke="#94a3b8" strokeDasharray="4 4" />
      <text x="370" y="236" textAnchor="middle" fontSize="10" fill="#475569">
        10⁶–10⁷
      </text>
      <text x="475" y="110" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "Çelik Platosu (Se)" : "Steel Endurance (Se)"}
      </text>
      <text x="455" y="176" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "Alüminyum (plato yok)" : "Aluminum (no plateau)"}
      </text>
    </DiagramFrame>
  );
}

export function GoodmanFatigueEnvelopeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Modifiye Goodman Yorulma Güvenlik Zarfı (σa vs. σm)" : "Modified Goodman Fatigue Envelope (σa vs. σm)"}
      ariaLabel={
        isTr
          ? "Ortalama gerilme ve gerilme genliği eksenlerinde Goodman kırılma sınırı ve Langer akma sınırı içinde güvenli çalışma bölgesi"
          : "Goodman safe operating region bounded by endurance limit Se, ultimate strength Sut, and yield line Sy"
      }
      caption={
        isTr
          ? "Çalışma noktası (σm, σa) Goodman hattının altında kaldığı sürece parça sonsuz ömür bölgesindedir."
          : "Any operating point (σm, σa) inside the shaded envelope satisfies both Goodman fatigue and Langer yield limits."
      }
    >
      <line x1="85" y1="220" x2="575" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="85" y1="25" x2="85" y2="220" stroke="#475569" strokeWidth="1.5" />
      {/* Safe polygon */}
      <polygon points="85,220 85,80 300,152 385,220" fill="#10b981" opacity="0.18" />
      {/* Goodman line Se -> Sut */}
      <line x1="85" y1="80" x2="520" y2="220" stroke="#0284c7" strokeWidth="3" />
      {/* Langer yield line Sy -> Sy */}
      <line x1="85" y1="50" x2="385" y2="220" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />
      {/* Operating point */}
      <circle cx="215" cy="148" r="6" fill="#0f172a" />
      <line x1="85" y1="220" x2="215" y2="148" stroke="#0f172a" strokeDasharray="3 3" strokeWidth="1.5" />
      <text x="225" y="144" fontSize="11" fontWeight="700" fill="#0f172a">
        (σm, σa)
      </text>
      <text x="75" y="84" textAnchor="end" fontSize="11" fontWeight="700" fill="#0369a1">
        Se
      </text>
      <text x="75" y="54" textAnchor="end" fontSize="11" fontWeight="700" fill="#d97706">
        Sy
      </text>
      <text x="385" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">
        Sy
      </text>
      <text x="520" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
        Sut
      </text>
      <text x="340" y="255" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Ortalama Gerilme σm (MPa)" : "Mean Stress σm (MPa)"}
      </text>
    </DiagramFrame>
  );
}

export function PressFitIsoZonesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "ISO 286 Temel Delik (H7) Geçme Bölgeleri" : "ISO 286 Hole-Basis (H7) Fit Zones"}
      ariaLabel={
        isTr
          ? "Sıfır çizgisine göre H7 deliği ile g6 boşluklu, k6 geçiş ve s6 sıkı geçme tolerans aralıkları"
          : "Zero-line comparison of H7 hole with g6 clearance, k6 transition, and s6 interference shaft tolerance bands"
      }
      caption={
        isTr
          ? "Temel delik sisteminde delik alt sapması sıfırdır (EI = 0). Mil bölgesi yukarı kaydıkça boşluktan sıkı geçmeye geçilir."
          : "In the hole-basis system (EI = 0), shifting the shaft zone upward moves from clearance (g6) through transition (k6) to interference (s6)."
      }
    >
      {/* Zero line */}
      <line x1="60" y1="160" x2="600" y2="160" stroke="#0f172a" strokeWidth="2" />
      <text x="50" y="164" textAnchor="end" fontSize="11" fontWeight="700" fill="#0f172a">
        0
      </text>
      {/* H7 */}
      <rect x="90" y="120" width="90" height="40" fill="#0284c7" opacity="0.25" stroke="#0284c7" strokeWidth="2" />
      <text x="135" y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
        H7
      </text>
      <text x="135" y="185" textAnchor="middle" fontSize="10" fill="#475569">
        {isTr ? "Delik (+25 / 0)" : "Hole (+25 / 0)"}
      </text>
      {/* g6 */}
      <rect x="220" y="176" width="90" height="28" fill="#10b981" opacity="0.25" stroke="#10b981" strokeWidth="2" />
      <text x="265" y="194" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        g6
      </text>
      <text x="265" y="222" textAnchor="middle" fontSize="10" fill="#047857">
        {isTr ? "Boşluklu" : "Clearance"}
      </text>
      {/* k6 */}
      <rect x="350" y="130" width="90" height="28" fill="#f59e0b" opacity="0.25" stroke="#f59e0b" strokeWidth="2" />
      <text x="395" y="148" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b45309">
        k6
      </text>
      <text x="395" y="222" textAnchor="middle" fontSize="10" fill="#b45309">
        {isTr ? "Geçiş" : "Transition"}
      </text>
      {/* s6 */}
      <rect x="480" y="65" width="90" height="32" fill="#ef4444" opacity="0.25" stroke="#ef4444" strokeWidth="2" />
      <text x="525" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b91c1c">
        s6
      </text>
      <text x="525" y="222" textAnchor="middle" fontSize="10" fill="#b91c1c">
        {isTr ? "Sıkı (Pres)" : "Interference"}
      </text>
    </DiagramFrame>
  );
}

export function LameShrinkFitStressDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Sıkı Geçme Göbek Duvarında Lamé Gerilme Dağılımı" : "Lamé Radial & Hoop Stress Distribution Across Hub Wall"}
      ariaLabel={
        isTr
          ? "Mil-göbek temas çapında teğetsel çekme gerilmesi σt'nin zirve yaptığı kalın cidarlı silindir gerilme eğrisi"
          : "Thick-walled cylinder stress profile showing maximum tensile hoop stress σt at the inner bore interface"
      }
      caption={
        isTr
          ? "Teğetsel çekme gerilmesi (σt) en iç göbek çapında (d) pik yapar ve dış çapa (Do) gidildikçe azalır; kritik akma kontrolü iç yüzeyde yapılır."
          : "Tensile hoop stress (σt) peaks at the inner hub bore (d) and decays toward outer diameter (Do); hub yielding starts at the bore."
      }
    >
      {/* Shaft & Hub cross section left */}
      <circle cx="145" cy="135" r="85" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
      <circle cx="145" cy="135" r="42" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
      <text x="145" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        d
      </text>
      <text x="145" y="70" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        Do
      </text>
      <text x="145" y="244" textAnchor="middle" fontSize="11" fill="#475569">
        {isTr ? "Temas basıncı p" : "Contact pressure p"}
      </text>
      {/* Stress plot right */}
      <line x1="290" y1="150" x2="600" y2="150" stroke="#475569" strokeWidth="1.5" />
      <line x1="290" y1="30" x2="290" y2="230" stroke="#475569" strokeWidth="1.5" />
      {/* Hoop stress positive */}
      <path d="M 330 45 Q 430 85 570 112" fill="none" stroke="#ef4444" strokeWidth="3" />
      <text x="430" y="65" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "σt (Teğetsel Çekme +)" : "σt (Hoop Tension +)"}
      </text>
      {/* Radial compressive negative */}
      <path d="M 330 218 Q 430 175 570 150" fill="none" stroke="#0284c7" strokeWidth="3" />
      <text x="430" y="212" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "σr = -p (Radyal Basma −)" : "σr = -p (Radial Comp. −)"}
      </text>
      <text x="330" y="244" textAnchor="middle" fontSize="10" fill="#475569">
        r = d/2
      </text>
      <text x="570" y="244" textAnchor="middle" fontSize="10" fill="#475569">
        r = Do/2
      </text>
    </DiagramFrame>
  );
}
