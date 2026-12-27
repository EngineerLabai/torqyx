import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function BearingLoadDirectionsDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Rulman tipine göre radyal (F_r) ve eksenel (F_a) yük" : "Radial (F_r) and axial (F_a) load by bearing type"}
      ariaLabel={
        isTr
          ? "Sabit bilyalı, eğik bilyalı ve konik makaralı rulmanlarda radyal Fr ve eksenel Fa yük dağılımı"
          : "Radial Fr and axial Fa load paths across deep groove, angular contact, and tapered roller bearings"
      }
      caption={
        isTr
          ? "Çubuklar görelidir. Temas açısı α büyüdükçe rulman daha çok eksenel yük taşır."
          : "The bars are relative. The larger the contact angle α, the more axial load the bearing carries."
      }
    >
      {/* 3 boxes representing 3 bearing classes */}
      {[
        { x: 20, title: isTr ? "Sabit bilyalı, 62xx" : "Deep groove, 62xx", fr: 70, fa: 22, angle: "0°" },
        { x: 225, title: isTr ? "Eğik bilyalı, 72xx" : "Angular contact, 72xx", fr: 60, fa: 65, angle: "40°" },
        { x: 430, title: isTr ? "Konik makaralı, 302xx" : "Tapered roller, 302xx", fr: 85, fa: 75, angle: "15°–28°" },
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
            F_r
          </text>
          {/* Angle badge */}
          <text x="95" y="172" textAnchor="middle" fontSize="10" fill="#475569">
            {isTr ? `Temas açısı α: ${b.angle}` : `Contact α: ${b.angle}`}
          </text>
          {/* Bars */}
          <text x="16" y="192" fontSize="10" fill="#334155">
            F_r
          </text>
          <rect x="36" y="183" width="135" height="9" rx="4" fill="#e2e8f0" />
          <rect x="36" y="183" width={b.fr * 1.35} height="9" rx="4" fill="#0284c7" />
          <text x="16" y="212" fontSize="10" fill="#334155">
            F_a
          </text>
          <rect x="36" y="203" width="135" height="9" rx="4" fill="#e2e8f0" />
          <rect x="36" y="203" width={b.fa * 1.35} height="9" rx="4" fill="#10b981" />
        </g>
      ))}
    </DiagramFrame>
  );
}

/** Life at a load ratio C/P in million revolutions: exponent 3 for balls, 10/3 for rollers. */
const LIFE_X = (ratio: number) => 30 + ratio * 55;
const LIFE_Y = (life: number) => 222 - (life / 2200) * 190;
const lifeCurve = (exponent: number) =>
  Array.from({ length: 41 }, (_, i) => 1 + (i * 9) / 40)
    .map((ratio, i) => `${i === 0 ? "M" : "L"} ${LIFE_X(ratio).toFixed(1)} ${LIFE_Y(ratio ** exponent).toFixed(1)}`)
    .join(" ");

export function BearingLifeCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "ISO 281: Yük oranı C/P büyüdükçe rulman ömrü" : "ISO 281: Bearing life as the load ratio C/P grows"}
      ariaLabel={
        isTr
          ? "C/P oranı 1'den 10'a çıkarken bilyalı rulmanın ömrü 1000, makaralı rulmanınki 2154 milyon devire ulaşır"
          : "As C/P rises from 1 to 10, the life of a ball bearing reaches 1000 and that of a roller bearing 2154 million revolutions"
      }
      caption={
        isTr
          ? "Üs bilyalı rulmanda 3, makaralı rulmanda 10/3'tür. Yük yarıya inerse C/P iki katına çıkar: ömür bilyalıda 8, makaralıda 10 kat artar."
          : "The exponent is 3 for ball bearings and 10/3 for roller bearings. Halving the load doubles C/P: life grows 8 times for balls and 10 times for rollers."
      }
    >
      {[500, 1000, 1500, 2000].map((life) => (
        <g key={life}>
          <line x1="85" y1={LIFE_Y(life)} x2="590" y2={LIFE_Y(life)} stroke="#e2e8f0" strokeWidth="1" />
          <text x="78" y={LIFE_Y(life) + 4} textAnchor="end" fontSize="10" fill="#64748b">
            {life}
          </text>
        </g>
      ))}
      <line x1="85" y1="222" x2="590" y2="222" stroke="#475569" strokeWidth="1.5" />
      <line x1="85" y1="25" x2="85" y2="222" stroke="#475569" strokeWidth="1.5" />
      {[2, 4, 6, 8, 10].map((ratio) => (
        <text key={ratio} x={LIFE_X(ratio)} y="238" textAnchor="middle" fontSize="10" fill="#64748b">
          {ratio}
        </text>
      ))}
      <text x="330" y="258" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Yük oranı C / P" : "Load ratio C / P"}
      </text>
      <text x="26" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 26 125)">
        {isTr ? "L10 ömrü (milyon devir)" : "L10 life (million rev.)"}
      </text>
      <path d={lifeCurve(3)} fill="none" stroke="#0284c7" strokeWidth="3" />
      <path d={lifeCurve(10 / 3)} fill="none" stroke="#10b981" strokeWidth="3" />
      <circle cx={LIFE_X(10)} cy={LIFE_Y(1000)} r="5" fill="#0284c7" />
      <circle cx={LIFE_X(10)} cy={LIFE_Y(10 ** (10 / 3))} r="5" fill="#10b981" />
      <rect x="110" y="38" width="250" height="58" rx="8" fill="#f8fafc" stroke="#cbd5e1" />
      <line x1="125" y1="58" x2="155" y2="58" stroke="#10b981" strokeWidth="3" />
      <text x="164" y="62" fontSize="11" fontWeight="600" fill="#0f172a">
        {isTr ? "Makaralı: L10 = (C/P)^(10/3)" : "Roller: L10 = (C/P)^(10/3)"}
      </text>
      <line x1="125" y1="80" x2="155" y2="80" stroke="#0284c7" strokeWidth="3" />
      <text x="164" y="84" fontSize="11" fontWeight="600" fill="#0f172a">
        {isTr ? "Bilyalı: L10 = (C/P)^3" : "Ball: L10 = (C/P)^3"}
      </text>
    </DiagramFrame>
  );
}

export function RotorUnbalancePlanesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Statik ve çift (dinamik) dengesizlik" : "Static and couple unbalance"}
      ariaLabel={
        isTr
          ? "Tek düzlemde giderilebilen statik dengesizlik ile iki balans düzlemi gerektiren dinamik çift dengesizlik şeması"
          : "Comparison between single-plane static unbalance and two-plane dynamic couple unbalance"
      }
      caption={
        isTr
          ? "Uçlardaki iki zıt kütle dururken birbirini dengeler, ama dönerken mili sallayan bir moment üretir. Bu yüzden uzun rotor iki düzlemde dengelenir."
          : "Two opposite masses at the ends cancel out at rest, but in rotation they produce a moment that shakes the shaft. This is why a long rotor is balanced in two planes."
      }
    >
      {/* Left: Static */}
      <rect x="20" y="20" width="290" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="165" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "Statik: tek düzlemde giderilir" : "Static: corrected in one plane"}
      </text>
      <line x1="45" y1="135" x2="285" y2="135" stroke="#64748b" strokeWidth="2" strokeDasharray="5 4" />
      <rect x="135" y="82" width="60" height="106" rx="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <circle cx="165" cy="96" r="8" fill="#ef4444" />
      <line x1="165" y1="82" x2="165" y2="58" stroke="#ef4444" strokeWidth="2.5" />
      <polygon points="160,62 170,62 165,53" fill="#ef4444" />
      <text x="178" y="68" fontSize="11" fontWeight="700" fill="#dc2626">
        F_c
      </text>
      <text x="165" y="220" textAnchor="middle" fontSize="11" fill="#475569">
        {isTr ? "İnce disk, L/D < 0,5" : "Narrow disc, L/D < 0.5"}
      </text>

      {/* Right: Couple / Dynamic */}
      <rect x="330" y="20" width="290" height="225" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="475" y="45" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "Çift: iki düzlem ister" : "Couple: needs two planes"}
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
        {isTr ? "Uzun mil, motor rotoru" : "Long shaft, motor rotor"}
      </text>
    </DiagramFrame>
  );
}

/** Amplification of a damped single mass, damping ratio 0.1; the peak at r = 1 is 5. */
const amplification = (r: number) => 1 / Math.sqrt((1 - r * r) ** 2 + (0.2 * r) ** 2);
const RATIO_X = (r: number) => 75 + r * 220;
const resonanceCurve = Array.from({ length: 118 }, (_, i) => i * 0.02)
  .map((r, i) => `${i === 0 ? "M" : "L"} ${RATIO_X(r).toFixed(1)} ${(225 - amplification(r) * 33).toFixed(1)}`)
  .join(" ");

export function VibrationResonanceZonesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Rezonans eğrisi ve güvenli çalışma bölgeleri (r = f / f_n)" : "Resonance curve and safe operating zones (r = f / f_n)"}
      ariaLabel={
        isTr
          ? "Çalışma frekansı doğal frekansa yaklaştığında genliğin 5 katına çıktığını gösteren eğri"
          : "Curve showing that the amplitude grows 5 times when the operating frequency meets the natural frequency"
      }
      caption={
        isTr
          ? "Sönüm oranı 0,1 olan tek kütleli sistem. Çalışma frekansını doğal frekansın %70'inin altında veya %130'unun üzerinde tutun; titreşim yalıtımı 1,41'den sonra başlar."
          : "Single mass with a damping ratio of 0.1. Keep the operating frequency below 70% or above 130% of the natural frequency; vibration isolation starts beyond 1.41."
      }
    >
      <rect x="75" y="25" width={RATIO_X(0.7) - 75} height="200" fill="#dcfce7" opacity="0.45" />
      <rect x={RATIO_X(0.7)} y="25" width={RATIO_X(1.3) - RATIO_X(0.7)} height="200" fill="#fee2e2" opacity="0.7" />
      <rect x={RATIO_X(1.3)} y="25" width={590 - RATIO_X(1.3)} height="200" fill="#e0f2fe" opacity="0.45" />
      <text x="152" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">
        {isTr ? "Güvenli: r < 0,7" : "Safe: r < 0.7"}
      </text>
      <text x="295" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
        {isTr ? "Rezonans" : "Resonance"}
      </text>
      <text x="475" y="43" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
        {isTr ? "Güvenli: r > 1,3" : "Safe: r > 1.3"}
      </text>
      <line x1="75" y1="192" x2="590" y2="192" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth="1" />
      <line x1={RATIO_X(1.41)} y1="150" x2={RATIO_X(1.41)} y2="225" stroke="#0284c7" strokeDasharray="4 4" strokeWidth="1.5" />
      <text x={RATIO_X(1.41) + 8} y="160" fontSize="10" fontWeight="600" fill="#0369a1">
        {isTr ? "1,41'den sonra yalıtım" : "isolation beyond 1.41"}
      </text>
      <line x1="75" y1="225" x2="595" y2="225" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="225" stroke="#475569" strokeWidth="1.5" />
      <path d={resonanceCurve} fill="none" stroke="#0f172a" strokeWidth="3" strokeLinejoin="round" />
      {[1, 5].map((value) => (
        <text key={value} x="67" y={229 - value * 33} textAnchor="end" fontSize="10" fill="#64748b">
          {value}×
        </text>
      ))}
      {[0.5, 1, 1.5, 2].map((r) => (
        <text key={r} x={RATIO_X(r)} y="241" textAnchor="middle" fontSize="10" fill="#64748b">
          {r.toFixed(1)}
        </text>
      ))}
      <text x="330" y="260" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Frekans oranı r = f / f_n" : "Frequency ratio r = f / f_n"}
      </text>
      <text x="28" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 28 125)">
        {isTr ? "Genlik" : "Amplitude"}
      </text>
    </DiagramFrame>
  );
}

export function FatigueSnCurveDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Wöhler (S-N) eğrisi: çelik ve alüminyum" : "Wöhler (S-N) curve: steel and aluminum"}
      ariaLabel={
        isTr
          ? "Çelikte 10^6–10^7 çevrimde yorulma sınırı platosu oluşurken alüminyumda eğrinin düşmeye devam etmesi"
          : "S-N log-log graph showing steel endurance plateau around 10^6-10^7 cycles versus continuously sloping aluminum"
      }
      caption={
        isTr
          ? "Çelikte eğri 10⁶–10⁷ çevrimden sonra düzleşir: S_e altındaki gerilme kırılmaya yol açmaz. Alüminyumda böyle bir sınır yoktur."
          : "For steel the curve turns flat after 10⁶–10⁷ cycles: a stress below S_e does not cause failure. Aluminum has no such limit."
      }
    >
      <line x1="75" y1="220" x2="590" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="75" y1="25" x2="75" y2="220" stroke="#475569" strokeWidth="1.5" />
      <text x="330" y="250" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Çevrim sayısı N (logaritmik)" : "Number of cycles N (log scale)"}
      </text>
      <text x="26" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 26 125)">
        {isTr ? "Gerilme genliği" : "Stress amplitude"}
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
      <text x="400" y="110" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "Çelik: yatay sınır S_e" : "Steel: flat limit S_e"}
      </text>
      <text x="400" y="162" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "Alüminyum: düşmeye devam eder" : "Aluminum: keeps falling"}
      </text>
    </DiagramFrame>
  );
}

export function GoodmanFatigueEnvelopeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Goodman diyagramı: güvenli bölge (σ_a ve σ_m)" : "Goodman diagram: the safe zone (σ_a and σ_m)"}
      ariaLabel={
        isTr
          ? "Goodman doğrusu ile akma doğrusunun altında kalan ortak güvenli bölge"
          : "The common safe zone below both the Goodman line and the yield line"
      }
      caption={
        isTr
          ? "Çalışma noktası iki doğrunun da altında kalmalıdır. Soldaki bölgede sınırı yorulma (Goodman), sağdaki bölgede akma belirler."
          : "The operating point must stay below both lines. On the left, fatigue (Goodman) sets the limit; on the right, yielding does."
      }
    >
      <polygon points="85,220 85,80 207.5,119.4 385,220" fill="#10b981" opacity="0.18" />
      <line x1="85" y1="220" x2="575" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="85" y1="25" x2="85" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="85" y1="80" x2="520" y2="220" stroke="#0284c7" strokeWidth="3" />
      <line x1="85" y1="50" x2="385" y2="220" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 4" />
      <text x="395" y="164" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "Goodman doğrusu" : "Goodman line"}
      </text>
      <text x="125" y="58" fontSize="11" fontWeight="700" fill="#b45309">
        {isTr ? "Akma doğrusu" : "Yield line"}
      </text>
      <text x="118" y="206" fontSize="11" fontWeight="700" fill="#047857">
        {isTr ? "Güvenli bölge" : "Safe zone"}
      </text>
      <circle cx="195" cy="152" r="6" fill="#0f172a" />
      <text x="195" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        (σ_m, σ_a)
      </text>
      <text x="75" y="84" textAnchor="end" fontSize="11" fontWeight="700" fill="#0369a1">
        S_e
      </text>
      <text x="75" y="54" textAnchor="end" fontSize="11" fontWeight="700" fill="#b45309">
        S_y
      </text>
      <text x="385" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">
        S_y
      </text>
      <text x="520" y="236" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
        S_ut
      </text>
      <text x="330" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "Ortalama gerilme σ_m (MPa)" : "Mean stress σ_m (MPa)"}
      </text>
      <text x="28" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 28 125)">
        {isTr ? "Gerilme genliği σ_a" : "Stress amplitude σ_a"}
      </text>
    </DiagramFrame>
  );
}

export function PressFitIsoZonesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  // ISO 286-2 deviations at 50 mm in µm, drawn to scale: 1.6 units per µm from the zero line at y = 150.
  const zones = [
    { x: 90, name: "H7", low: 0, high: 25, note: isTr ? "Delik" : "Hole", fill: "#0284c7", text: "#0369a1" },
    { x: 220, name: "g6", low: -25, high: -9, note: isTr ? "Boşluklu" : "Clearance", fill: "#10b981", text: "#047857" },
    { x: 350, name: "k6", low: 2, high: 18, note: isTr ? "Ara geçme" : "Transition", fill: "#f59e0b", text: "#b45309" },
    { x: 480, name: "s6", low: 43, high: 59, note: isTr ? "Sıkı geçme" : "Interference", fill: "#ef4444", text: "#b91c1c" },
  ];
  const signed = (value: number) => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : "0");
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "ISO 286: 50 mm çapta H7 delik ile üç mil toleransı (µm)" : "ISO 286: H7 hole and three shaft tolerances at 50 mm (µm)"}
      ariaLabel={
        isTr
          ? "Sıfır çizgisine göre H7 deliği ile g6, k6 ve s6 mil tolerans bölgeleri, ölçekli"
          : "H7 hole and the shaft zones g6, k6 and s6 relative to the zero line, to scale"
      }
      caption={
        isTr
          ? "Deliğin alt sınırı sabittir ve sıfırdır. Mil bölgesi yukarı kaydıkça geçme boşlukludan (g6) araya (k6), oradan sıkıya (s6) döner."
          : "The lower limit of the hole is fixed at zero. As the shaft zone moves up, the fit changes from clearance (g6) to transition (k6) to interference (s6)."
      }
    >
      <line x1="60" y1="150" x2="600" y2="150" stroke="#0f172a" strokeWidth="2" />
      <text x="50" y="154" textAnchor="end" fontSize="11" fontWeight="700" fill="#0f172a">
        0
      </text>
      {zones.map((zone) => (
        <g key={zone.name}>
          <rect
            x={zone.x}
            y={150 - zone.high * 1.6}
            width="90"
            height={(zone.high - zone.low) * 1.6}
            fill={zone.fill}
            fillOpacity="0.25"
            stroke={zone.fill}
            strokeWidth="2"
          />
          <text x={zone.x + 45} y={154 - ((zone.high + zone.low) / 2) * 1.6} textAnchor="middle" fontSize="12" fontWeight="700" fill={zone.text}>
            {zone.name}
          </text>
          <text x={zone.x + 45} y="222" textAnchor="middle" fontSize="11" fontWeight="600" fill={zone.text}>
            {zone.note}
          </text>
          <text x={zone.x + 45} y="240" textAnchor="middle" fontSize="10.5" fill="#475569">
            {signed(zone.low)} / {signed(zone.high)}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function LameShrinkFitStressDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Sıkı geçmede göbek duvarındaki gerilme (Lamé)" : "Stress in the hub wall of a press fit (Lamé)"}
      ariaLabel={
        isTr
          ? "Mil-göbek temas çapında teğetsel çekme gerilmesi σt'nin zirve yaptığı kalın cidarlı silindir gerilme eğrisi"
          : "Thick-walled cylinder stress profile showing maximum tensile hoop stress σt at the inner bore interface"
      }
      caption={
        isTr
          ? "Teğetsel çekme gerilmesi σ_t göbeğin iç yüzünde (d) en büyüktür ve dış çapa (D_o) doğru azalır. Akma kontrolü bu yüzden iç yüzde yapılır."
          : "The hoop stress σ_t is highest at the bore of the hub (d) and falls toward the outside diameter (D_o). This is why yielding is checked at the bore."
      }
    >
      {/* Shaft & Hub cross section left */}
      <circle cx="145" cy="135" r="85" fill="#e2e8f0" stroke="#334155" strokeWidth="2" />
      <circle cx="145" cy="135" r="42" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
      <text x="145" y="139" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
        d
      </text>
      <text x="145" y="70" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        D_o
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
        {isTr ? "σ_t: teğetsel çekme (+)" : "σ_t: hoop tension (+)"}
      </text>
      {/* Radial compressive negative */}
      <path d="M 330 218 Q 430 175 570 150" fill="none" stroke="#0284c7" strokeWidth="3" />
      <text x="430" y="212" fontSize="11" fontWeight="700" fill="#0369a1">
        {isTr ? "σ_r: radyal basma (−)" : "σ_r: radial compression (−)"}
      </text>
      <text x="330" y="244" textAnchor="middle" fontSize="10" fill="#475569">
        r = d / 2
      </text>
      <text x="570" y="244" textAnchor="middle" fontSize="10" fill="#475569">
        r = D_o / 2
      </text>
    </DiagramFrame>
  );
}
