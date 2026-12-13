import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function SiCoherentTriangleDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Tutarlı SI Birim Sistemi İlişki Şeması" : "Coherent SI Mechanical Unit Chain"}
      ariaLabel={
        isTr
          ? "Kütle, uzunluk ve zamandan Newton, Pascal, Joule ve Watt türetimi"
          : "Derivation chain from kg, m, s to Newton, MPa, N·m, and Watt with unit factor 1"
      }
      caption={
        isTr
          ? "SI sisteminde temel birimlerin çarpım katsayısı 1'dir: 1 N/mm² = 1 MPa ve 1 W = 1 N·m/s dönüşümsüz tutarlılık sağlar."
          : "Coherent SI units connect with factor 1: 1 N/mm² = 1 MPa and 1 W = 1 N·m/s without hidden conversion constants."
      }
    >
      {[
        { x: 30, y: 40, title: "kg · m / s²", sub: "1 N (Kuvvet / Force)", color: "#0284c7" },
        { x: 235, y: 40, title: "N / mm²", sub: "1 MPa (Gerilme / Stress)", color: "#10b981" },
        { x: 440, y: 40, title: "N · m", sub: "1 J (Tork / Enerji)", color: "#0f172a" },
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
        {isTr ? "Döner Güç Denklemi: P [kW] = T [N·m] × n [rpm] / 9550" : "Rotary Power Equation: P [kW] = T [N·m] × n [rpm] / 9550"}
      </text>
      <text x="320" y="208" textAnchor="middle" fontSize="11" fill="#047857">
        9550 ≈ (60 × 1000) / (2π)
      </text>
    </DiagramFrame>
  );
}

export function SiUsConversionBridgeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "SI Metrik ↔ US Customary Kritik Dönüşüm Köprüsü" : "SI Metric ↔ US Customary Conversion Bridge"}
      ariaLabel={
        isTr
          ? "Uzunluk, kuvvet, basınç ve tork için kesin SI ve inç/pound dönüşüm katsayıları"
          : "Exact engineering conversion factors between mm/in, N/lbf, MPa/psi, and Nm/lbf-ft"
      }
      caption={
        isTr
          ? "Birim sistemleri arası geçişte en sık hata inç-mm (25.4) ile ksi-MPa (6.895) ve tork katsayılarında yaşanır."
          : "Most engineering unit errors stem from mixing inches (25.4 mm), ksi (6.895 MPa), and torque (1.356 N·m/lbf·ft)."
      }
    >
      {[
        { y: 30, left: "1 in", mid: "× 25.4", right: "25.4 mm" },
        { y: 85, left: "1 lbf", mid: "× 4.448", right: "4.448 N" },
        { y: 140, left: "1,000 psi (1 ksi)", mid: "× 6.895", right: "6.895 MPa" },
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
      title={isTr ? "GD&T Özellik Kontrol Çerçevesi (FCF) Anatomisi" : "GD&T Feature Control Frame (FCF) Anatomy"}
      ariaLabel={
        isTr
          ? "Konum sembolü, çap işareti, tolerans değeri, MMC modifiyeri ve A-B-C datum sırası açıklaması"
          : "Breakdown of GD&T feature control frame showing position symbol, cylindrical zone, tolerance, MMC modifier, and A-B-C datums"
      }
      caption={
        isTr
          ? "ASME Y14.5 ve ISO 1101'de okuma sırası: [Sembol | Bölge & Tolerans + Modifiyer | 1. Datum (3 nokta) | 2. Datum (2 nokta) | 3. Datum (1 nokta)]."
          : "Read left to right per ASME Y14.5 / ISO 1101: [Symbol | Zone & Tolerance + Modifier | Primary A | Secondary B | Tertiary C]."
      }
    >
      {/* Frame boxes */}
      <g transform="translate(80, 50)">
        {[
          { x: 0, w: 60, text: "⊕", label: isTr ? "Sembol" : "Symbol" },
          { x: 60, w: 140, text: "⌀ 0.25 Ⓜ", label: isTr ? "Bölge + MMC" : "Zone + MMC" },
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
          ? "3-2-1 Kuralı: A (3 temas noktası) → B (2 temas noktası) → C (1 temas noktası) = 6 DOF kilitli"
          : "3-2-1 Locating Rule: A (3 pts) → B (2 pts) → C (1 pt) = 6 Degrees of Freedom constrained"}
      </text>
    </DiagramFrame>
  );
}

export function GdtMmcBonusDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Kare Artı-Eksi vs. Dairesel GD&T Konum Bölgesi" : "Square Coordinate vs. Cylindrical GD&T Position Zone"}
      ariaLabel={
        isTr
          ? "Dairesel konum toleransının kare tolerans bölgesine göre %57 daha fazla kabul alanı sağlaması"
          : "Circular position tolerance zone inscribed around square ± tolerance zone providing 57% more usable area"
      }
      caption={
        isTr
          ? "Eşdeğer montaj fonksiyonu altında dairesel konum bölgesi (π/4 · D² vs t²), kare ± toleransa göre %57 daha geniş kabul alanı verir."
          : "At identical diagonal clearance, a cylindrical GD&T position zone provides 57% more manufacturing area than a square ± zone."
      }
    >
      {/* Left: Geometry */}
      <g transform="translate(150, 130)">
        <circle cx="0" cy="0" r="85" fill="#10b981" opacity="0.18" stroke="#10b981" strokeWidth="2.5" />
        <rect x="-60" y="-60" width="120" height="120" fill="#0284c7" opacity="0.18" stroke="#0284c7" strokeWidth="2" />
        <circle cx="0" cy="0" r="4" fill="#0f172a" />
        <text x="0" y="108" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
          {isTr ? "Dairesel Bölge (+%57 alan)" : "Circular Zone (+57% area)"}
        </text>
        <text x="0" y="-4" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0369a1">
          ±t
        </text>
      </g>
      {/* Right: MMC Bonus box */}
      <rect x="305" y="38" width="305" height="190" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="457" y="65" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0f172a">
        {isTr ? "MMC Bonus Toleransı (Delik)" : "MMC Bonus Tolerance (Hole)"}
      </text>
      <text x="325" y="96" fontSize="11" fill="#334155">
        {isTr ? "Delik Çapı = ⌀10.0 mm (MMC) → Konum: ⌀0.20" : "Actual Bore = ⌀10.0 mm (MMC) → Pos: ⌀0.20"}
      </text>
      <text x="325" y="122" fontSize="11" fill="#334155">
        {isTr ? "Delik Çapı = ⌀10.2 mm → Bonus: +0.20 mm" : "Actual Bore = ⌀10.2 mm → Bonus: +0.20 mm"}
      </text>
      <rect x="325" y="142" width="265" height="62" rx="8" fill="#ecfdf5" stroke="#10b981" />
      <text x="457" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Toplam İzin Verilen Konum = ⌀0.40 mm" : "Total Allowed Position = ⌀0.40 mm"}
      </text>
      <text x="457" y="190" textAnchor="middle" fontSize="10" fill="#065f46">
        {isTr ? "Montaj fonksiyonu korunur, hurda azalır" : "Assembly fit preserved, scrap reduced"}
      </text>
    </DiagramFrame>
  );
}

export function BoltHeadGeometriesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Başlıca Cıvata Kafa Tipleri ve Yük Dağılımı" : "Common Bolt Head Profiles & Bearing Surfaces"}
      ariaLabel={
        isTr
          ? "Altıköşe DIN 933, Silindir İmbus DIN 912, Havşa DIN 7991 ve Flanşlı DIN 6921 kafa geometrileri"
          : "Profiles of Hex (DIN 933), Socket Cap (DIN 912), Countersunk (DIN 7991), and Flange (DIN 6921) bolts"
      }
      caption={
        isTr
          ? "Yüksek ön yükte flanşlı ve altıköşe kafalar yüzey ezilmesini azaltırken, imbus baş dar yuvalara ve havşa baş düz yüzeylere uygundur."
          : "Hex and flange heads spread bearing pressure under high preload, socket caps fit tight pockets, and countersunk heads sit flush."
      }
    >
      {[
        { x: 25, label: isTr ? "Altıköşe (Hex)" : "Hex Head", norm: "DIN 931/933", headW: 76, headH: 26, type: "hex" },
        { x: 175, label: isTr ? "İmbus (Socket)" : "Socket Cap", norm: "DIN 912", headW: 54, headH: 34, type: "cap" },
        { x: 325, label: isTr ? "Havşa (CSK)" : "Countersunk", norm: "DIN 7991", headW: 72, headH: 24, type: "csk" },
        { x: 475, label: isTr ? "Flanşlı" : "Flange Head", norm: "DIN 6921", headW: 90, headH: 26, type: "flange" },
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
      title={isTr ? "Cıvata Sıkma Torku Enerji Dağılımı (VDI 2230)" : "Bolt Tightening Torque Distribution (VDI 2230)"}
      ariaLabel={
        isTr
          ? "Uygulanan sıkma torkunun yaklaşık %50sinin kafa altı sürtünmesine, %40ının diş sürtünmesine, yalnızca %10unun ön yüklemeye gitmesi"
          : "Approximate split of applied torque: 50% underhead friction, 40% thread friction, and only 10% axial preload"
      }
      caption={
        isTr
          ? "Sıkma torkunun %90'ı sürtünmede kaybolduğu için yağlama veya kaplama değişikliği aynı torkta ön yükü dramatik biçimde değiştirir."
          : "Because ~90% of tightening torque overcomes friction, small changes in lubrication strongly shift achieved axial preload."
      }
    >
      <rect x="35" y="45" width="570" height="54" rx="10" fill="#e2e8f0" overflow="hidden" />
      <rect x="35" y="45" width="285" height="54" fill="#0284c7" />
      <rect x="320" y="45" width="228" height="54" fill="#f59e0b" />
      <rect x="548" y="45" width="57" height="54" fill="#10b981" />
      <text x="177" y="77" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
        {isTr ? "~%50 Başaltı Sürtünmesi" : "~50% Underhead Friction"}
      </text>
      <text x="434" y="77" textAnchor="middle" fontSize="13" fontWeight="700" fill="#ffffff">
        {isTr ? "~%40 Diş Sürtünmesi" : "~40% Thread Friction"}
      </text>
      <text x="576" y="77" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
        %10
      </text>

      <rect x="35" y="135" width="570" height="95" rx="12" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="320" y="165" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
        {isTr ? "Yalnızca ~%10 Tork Eksenel Ön Yük (Fp) Üretir!" : "Only ~10% of Torque Creates Axial Clamping Preload (Fp)!"}
      </text>
      <text x="320" y="192" textAnchor="middle" fontSize="11" fill="#334155">
        {isTr
          ? "MA = Fp · [ 0.16·P + 0.58·d₂·μ_G + (D_Km / 2)·μ_K ]   ≈   K · d · Fp"
          : "MA = Fp · [ 0.16·P + 0.58·d₂·μ_thread + (D_Km / 2)·μ_head ]   ≈   K · d · Fp"}
      </text>
      <text x="320" y="214" textAnchor="middle" fontSize="10" fill="#64748b">
        {isTr
          ? "Havşa veya ince somun başaltında yüksek sürtünme ve yetersiz anahtar kavrama riski doğurabilir."
          : "Countersunk or thin heads restrict bearing surface and risk socket stripping under high class 10.9/12.9 preloads."}
      </text>
    </DiagramFrame>
  );
}
