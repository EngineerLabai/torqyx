import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function SiCoherentTriangleDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "SI birimleri birbirine katsayısız bağlanır" : "SI units connect without conversion factors"}
      ariaLabel={
        isTr
          ? "Kütle, uzunluk ve zamandan Newton, Pascal, Joule ve Watt türetimi"
          : "Derivation chain from kg, m, s to Newton, MPa, N·m, and Watt with unit factor 1"
      }
      caption={
        isTr
          ? "1 N/mm² = 1 MPa ve 1 W = 1 N·m/s. Tork da N·m'dir, ama J olarak yazılmaz. 9550 gibi bir sayı yalnız kW ve d/dak girince ortaya çıkar."
          : "1 N/mm² = 1 MPa and 1 W = 1 N·m/s. Torque is also in N·m, but it is not written in J. A number such as 9550 only appears when kW and rpm come in."
      }
    >
      {[
        { x: 30, y: 40, title: "kg · m / s²", sub: isTr ? "= 1 N, kuvvet" : "= 1 N, force", color: "#0284c7" },
        { x: 235, y: 40, title: "N / mm²", sub: isTr ? "= 1 MPa, gerilme" : "= 1 MPa, stress", color: "#10b981" },
        { x: 440, y: 40, title: "N · m", sub: isTr ? "= 1 J, enerji" : "= 1 J, energy", color: "#0f172a" },
      ].map((box) => (
        <g key={box.title}>
          <rect x={box.x} y={box.y} width="170" height="72" rx="12" fill="#f8fafc" stroke={box.color} strokeWidth="2" />
          <text x={box.x + 85} y={box.y + 30} textAnchor="middle" fontSize="14" fontWeight="700" fill={box.color}>
            {box.title}
          </text>
          <text x={box.x + 85} y={box.y + 52} textAnchor="middle" fontSize="11" fill="#475569">
            {box.sub}
          </text>
        </g>
      ))}
      <line x1="200" y1="76" x2="235" y2="76" stroke="#64748b" strokeWidth="2" />
      <line x1="405" y1="76" x2="440" y2="76" stroke="#64748b" strokeWidth="2" />
      <rect x="135" y="150" width="370" height="80" rx="12" fill="#ecfdf5" stroke="#10b981" strokeWidth="1.8" />
      <text x="320" y="182" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">
        {isTr ? "Dönen milde güç: P [kW] = T [N·m] · n [d/dak] / 9550" : "Power of a shaft: P [kW] = T [N·m] · n [rpm] / 9550"}
      </text>
      <text x="320" y="208" textAnchor="middle" fontSize="11" fill="#047857">
        9550 = 60 · 1000 / (2π)
      </text>
    </DiagramFrame>
  );
}

export function SiUsConversionBridgeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "İnç sisteminden SI'ya dört temel çevrim" : "Four basic conversions from US units to SI"}
      ariaLabel={
        isTr
          ? "Uzunluk, kuvvet, basınç ve tork için kesin SI ve inç/pound dönüşüm katsayıları"
          : "Exact engineering conversion factors between mm/in, N/lbf, MPa/psi, and Nm/lbf-ft"
      }
      caption={
        isTr
          ? "25,4 kesin değerdir; ötekiler dört haneye yuvarlanmıştır."
          : "25.4 is exact; the others are rounded to four digits."
      }
    >
      {[
        { y: 30, left: "1 in", mid: "× 25.4", right: "25.4 mm" },
        { y: 85, left: "1 lbf", mid: "× 4.448", right: "4.448 N" },
        { y: 140, left: isTr ? "1 ksi (1000 lbf/in²)" : "1 ksi (1,000 lbf/in²)", mid: "× 6.895", right: "6.895 MPa" },
        { y: 195, left: "1 lbf·ft", mid: "× 1.356", right: "1.356 N·m" },
      ].map((row) => (
        <g key={row.left}>
          <rect x="45" y={row.y} width="175" height="40" rx="8" fill="#f8fafc" stroke="#94a3b8" />
          <text x="132" y={row.y + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
            {row.left}
          </text>
          <line x1="220" y1={row.y + 20} x2="415" y2={row.y + 20} stroke="#0284c7" strokeWidth="2" />
          <rect x="275" y={row.y + 6} width="85" height="28" rx="14" fill="#e0f2fe" stroke="#0284c7" />
          <text x="317" y={row.y + 24} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369a1">
            {row.mid}
          </text>
          <rect x="415" y={row.y} width="175" height="40" rx="8" fill="#ecfdf5" stroke="#10b981" />
          <text x="502" y={row.y + 24} textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
            {row.right}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function GdtFcfAnatomyDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Geometrik tolerans çerçevesi nasıl okunur?" : "How to read a feature control frame"}
      ariaLabel={
        isTr
          ? "Konum sembolü, çap işareti, tolerans değeri, MMC modifiyeri ve A-B-C datum sırası açıklaması"
          : "Breakdown of GD&T feature control frame showing position symbol, cylindrical zone, tolerance, MMC modifier, and A-B-C datums"
      }
      caption={
        isTr
          ? "Soldan sağa okunur (ASME Y14.5, ISO 1101): toleransın türü, bölgenin biçimi ve genişliği, sonra parçanın hangi sırayla yaslanacağı."
          : "Read from left to right (ASME Y14.5, ISO 1101): the kind of tolerance, the shape and width of the zone, then the order in which the part is located."
      }
    >
      {/* Frame boxes */}
      <g transform="translate(80, 50)">
        {[
          { x: 0, w: 60, text: "⊕", label: isTr ? "Tür: konum" : "Kind: position" },
          { x: 60, w: 140, text: "⌀ 0.25 Ⓜ", label: isTr ? "Bölge, MMC" : "Zone, MMC" },
          { x: 200, w: 80, text: "A", label: isTr ? "Birincil (3)" : "Primary (3)" },
          { x: 280, w: 80, text: "B", label: isTr ? "İkincil (2)" : "Secondary (2)" },
          { x: 360, w: 80, text: "C", label: isTr ? "Üçüncül (1)" : "Tertiary (1)" },
        ].map((cell) => (
          <g key={cell.text}>
            <rect x={cell.x} y="0" width={cell.w} height="56" fill="#ffffff" stroke="#0f172a" strokeWidth="2.5" />
            <text x={cell.x + cell.w / 2} y="35" textAnchor="middle" fontSize="18" fontWeight="700" fill="#0f172a">
              {cell.text}
            </text>
            <line x1={cell.x + cell.w / 2} y1="62" x2={cell.x + cell.w / 2} y2="105" stroke="#0284c7" strokeWidth="1.5" />
            <text x={cell.x + cell.w / 2} y="122" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369a1">
              {cell.label}
            </text>
          </g>
        ))}
      </g>
      <rect x="65" y="198" width="510" height="44" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="320" y="224" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr
          ? "3-2-1 kuralı: A 3, B 2, C 1 noktadan dokunur; parçanın 6 serbestlik derecesi kilitlenir"
          : "3-2-1 rule: A touches at 3 points, B at 2, C at 1; all 6 degrees of freedom are locked"}
      </text>
    </DiagramFrame>
  );
}

export function GdtMmcBonusDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Konum toleransı: daire, karenin köşelerinden geçer" : "Position tolerance: the circle passes through the corners of the square"}
      ariaLabel={
        isTr
          ? "Dairesel konum toleransının kare tolerans bölgesine göre %57 daha fazla kabul alanı sağlaması"
          : "Circular position tolerance zone inscribed around square ± tolerance zone providing 57% more usable area"
      }
      caption={
        isTr
          ? "Köşedeki parça çalışıyorsa aynı uzaklıktaki her parça çalışır. Bu yüzden daire, aynı işlevle %57 daha geniş bir alanı kabul eder."
          : "If a part at the corner works, every part at the same distance works too. This is why the circle accepts 57% more area with the same function."
      }
    >
      {/* Left: Geometry */}
      <g transform="translate(150, 130)">
        <circle cx="0" cy="0" r="85" fill="#10b981" opacity="0.18" stroke="#10b981" strokeWidth="2.5" />
        <rect x="-60" y="-60" width="120" height="120" fill="#0284c7" opacity="0.18" stroke="#0284c7" strokeWidth="2" />
        <circle cx="0" cy="0" r="4" fill="#0f172a" />
        <text x="0" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
          {isTr ? "Daire: %57 daha geniş alan" : "Circle: 57% more area"}
        </text>
        <text x="0" y="-40" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369a1">
          ±t
        </text>
      </g>
      {/* Right: MMC Bonus box */}
      <rect x="305" y="38" width="305" height="190" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="457" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "MMC: büyüyen delik ek tolerans verir" : "MMC: a larger hole adds tolerance"}
      </text>
      <text x="325" y="96" fontSize="11" fill="#334155">
        {isTr ? "Delik ⌀10,0 (en küçük): konum ⌀0,20" : "Hole ⌀10.0 (smallest): position ⌀0.20"}
      </text>
      <text x="325" y="122" fontSize="11" fill="#334155">
        {isTr ? "Delik ⌀10,2: ek tolerans 0,20" : "Hole ⌀10.2: extra tolerance 0.20"}
      </text>
      <rect x="325" y="142" width="265" height="62" rx="8" fill="#ecfdf5" stroke="#10b981" />
      <text x="457" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Toplam konum toleransı ⌀0,40 mm" : "Total position tolerance ⌀0.40 mm"}
      </text>
      <text x="457" y="190" textAnchor="middle" fontSize="10" fill="#065f46">
        {isTr ? "Cıvata yine geçer, hurda azalır" : "The bolt still passes, less scrap"}
      </text>
    </DiagramFrame>
  );
}

export function BoltHeadGeometriesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Dört yaygın cıvata başı" : "Four common bolt heads"}
      ariaLabel={
        isTr
          ? "Altıköşe DIN 933, Silindir İmbus DIN 912, Havşa DIN 7991 ve Flanşlı DIN 6921 kafa geometrileri"
          : "Profiles of Hex (DIN 933), Socket Cap (DIN 912), Countersunk (DIN 7991), and Flange (DIN 6921) bolts"
      }
      caption={
        isTr
          ? "Flanşlı baş yükü geniş yüzeye yayar. İmbus baş dar yere, havşa baş dışarı taşmaması gereken yere uyar."
          : "A flange head spreads the load over a wide area. A socket cap fits a tight space, and a countersunk head sits flush."
      }
    >
      {[
        { x: 25, label: isTr ? "Altı köşe" : "Hexagon", norm: "DIN 931/933", headW: 76, headH: 26, type: "hex" },
        { x: 175, label: isTr ? "İmbus" : "Socket cap", norm: "DIN 912", headW: 54, headH: 34, type: "cap" },
        { x: 325, label: isTr ? "Havşa" : "Countersunk", norm: "DIN 7991", headW: 72, headH: 24, type: "csk" },
        { x: 475, label: isTr ? "Flanşlı" : "Flange", norm: "DIN 6921", headW: 90, headH: 26, type: "flange" },
      ].map((b) => (
        <g key={b.norm} transform={`translate(${b.x}, 25)`}>
          <rect x="0" y="0" width="135" height="215" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
          {/* Shank */}
          <rect x="52" y="105" width="31" height="65" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
          {/* Head */}
          {b.type === "csk" ? (
            <polygon points="31,78 104,78 83,105 52,105" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
          ) : b.type === "flange" ? (
            <>
              <rect x="33" y="75" width="69" height="24" rx="2" fill="#cbd5e1" stroke="#0f172a" strokeWidth="2" />
              <rect x="20" y="99" width="95" height="7" rx="2" fill="#10b981" stroke="#047857" strokeWidth="1.5" />
            </>
          ) : (
            <rect
              x={(135 - b.headW) / 2}
              y={105 - b.headH}
              width={b.headW}
              height={b.headH}
              rx="3"
              fill={b.type === "cap" ? "#bae6fd" : "#cbd5e1"}
              stroke="#0f172a"
              strokeWidth="2"
            />
          )}
          <text x="67" y="190" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
            {b.label}
          </text>
          <text x="67" y="206" textAnchor="middle" fontSize="10" fill="#0369a1" fontWeight="600">
            {b.norm}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function BoltJointLoadPathDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Sıkma torku nereye gider?" : "Where does the tightening torque go?"}
      ariaLabel={
        isTr
          ? "Torkun yaklaşık yarısı başaltı sürtünmesine, %40'ı diş sürtünmesine, yalnız %10 kadarı ön yüke gider"
          : "Approximate split of applied torque: 50% underhead friction, 40% thread friction, and only 10% axial preload"
      }
      caption={
        isTr
          ? "Torkun yaklaşık %90'ı sürtünmeyi yener. Bu yüzden yağ veya kaplama değişince aynı tork çok farklı bir ön yük verir."
          : "About 90% of the torque overcomes friction. This is why the same torque gives a very different preload when the oil or the coating changes."
      }
    >
      <rect x="35" y="45" width="570" height="54" rx="10" fill="#e2e8f0" overflow="hidden" />
      <rect x="35" y="45" width="285" height="54" fill="#0284c7" />
      <rect x="320" y="45" width="228" height="54" fill="#f59e0b" />
      <rect x="548" y="45" width="57" height="54" fill="#10b981" />
      <text x="177" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
        {isTr ? "Başaltı sürtünmesi, yaklaşık %50" : "Friction under the head, about 50%"}
      </text>
      <text x="434" y="77" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
        {isTr ? "Diş sürtünmesi, %40" : "Thread friction, 40%"}
      </text>
      <text x="576" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
        {isTr ? "%10" : "10%"}
      </text>

      <rect x="35" y="135" width="570" height="95" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="320" y="165" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Yeşil dilim: cıvatayı geren ön yük F_V" : "Green part: the preload F_V that stretches the bolt"}
      </text>
      <text x="320" y="192" textAnchor="middle" fontSize="11" fill="#334155">
        {isTr
          ? "M_A = F_V · (0,16 · P + 0,58 · d₂ · μ_G + D_Km / 2 · μ_K) ≈ K · d · F_V"
          : "M_A = F_V · (0.16 · P + 0.58 · d₂ · μ_G + D_Km / 2 · μ_K) ≈ K · d · F_V"}
      </text>
      <text x="320" y="214" textAnchor="middle" fontSize="10" fill="#64748b">
        {isTr
          ? "P: hatve, d₂: bölüm çapı, D_Km: başaltı sürtünme çapı, μ_G ve μ_K: dişte ve başaltında sürtünme"
          : "P: pitch, d₂: pitch diameter, D_Km: friction diameter under the head, μ_G and μ_K: friction in the thread and under the head"}
      </text>
    </DiagramFrame>
  );
}
