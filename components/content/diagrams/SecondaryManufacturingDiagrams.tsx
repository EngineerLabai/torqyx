import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function MachinabilityToolCoatingsDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Malzemeye göre işlenebilirlik, kaplama ve kesme hızı" : "Machinability, coating and cutting speed by material"}
      ariaLabel={
        isTr
          ? "Alüminyum, otomat çeliği, 42CrMo4, AISI 316 ve Ti-6Al-4V malzemelerinin göreli işlenebilirlik skorları ve önerilen kaplamalar"
          : "Relative machinability bar chart comparing aluminum, free-cutting steel, 42CrMo4, 316SS, and Ti-6Al-4V with recommended coatings"
      }
      caption={
        isTr
          ? "Çubuk göreli işlenebilirliği, sağdaki değer kaplamalı karbür uçla kesme hızı V_c aralığını gösterir. Malzeme zorlaştıkça hız düşer, daha keskin ağız gerekir."
          : "The bar shows relative machinability, the value on the right the cutting speed V_c with a coated carbide insert. The harder a material is to cut, the lower the speed and the sharper the edge."
      }
    >
      {[
        { y: 36, label: isTr ? "Al 6061-T6 (kaplamasız, DLC)" : "Al 6061-T6 (uncoated, DLC)", pct: 92, color: "#059669", speed: isTr ? "300–600 m/dak" : "300–600 m/min" },
        { y: 80, label: "11SMn30 (TiCN, TiN)", pct: 78, color: "#10b981", speed: isTr ? "180–280 m/dak" : "180–280 m/min" },
        { y: 124, label: "42CrMo4 +QT (CVD TiCN, Al₂O₃)", pct: 52, color: "#0284c7", speed: isTr ? "130–200 m/dak" : "130–200 m/min" },
        { y: 168, label: "316L (PVD TiAlN)", pct: 36, color: "#d97706", speed: isTr ? "90–140 m/dak" : "90–140 m/min" },
        { y: 212, label: isTr ? "Ti-6Al-4V (kaplamasız, AlTiN)" : "Ti-6Al-4V (uncoated, AlTiN)", pct: 22, color: "#dc2626", speed: isTr ? "40–70 m/dak" : "40–70 m/min" },
      ].map((row) => (
        <g key={row.label} transform={`translate(24, ${row.y})`}>
          <text x="0" y="14" fontSize="11" fontWeight="700" fill="#0f172a">
            {row.label}
          </text>
          <rect x="235" y="2" width="235" height="16" rx="6" fill="#e2e8f0" />
          <rect x="235" y="2" width={row.pct * 2.35} height="16" rx="6" fill={row.color} />
          <text x="482" y="14" fontSize="10.5" fontWeight="600" fill="#334155">
            {row.speed}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

/** Theoretical Ra in µm for a feed in mm/rev and a nose radius in mm: Ra = f² / (32 · r). */
const FEED_X = (feed: number) => 72 + feed * 860;
const RA_Y = (ra: number) => 220 - ra * 13.6;
const roughnessCurve = (radius: number) =>
  Array.from({ length: 41 }, (_, i) => i * 0.01)
    .map((feed, i) => `${i === 0 ? "M" : "L"} ${FEED_X(feed).toFixed(1)} ${RA_Y((feed * feed * 1000) / (32 * radius)).toFixed(1)}`)
    .join(" ");

export function CuttingSpeedSurfaceRaDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  const radii = [
    { r: 0.4, label: "0.4 mm", color: "#dc2626" },
    { r: 0.8, label: "0.8 mm", color: "#0284c7" },
    { r: 1.2, label: "1.2 mm", color: "#059669" },
  ];
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "İlerleme ve uç yarıçapına göre teorik yüzey pürüzlülüğü" : "Theoretical surface roughness by feed and nose radius"}
      ariaLabel={
        isTr
          ? "Uç yarıçapı 0,4, 0,8 ve 1,2 mm için ilerlemeye göre Ra eğrileri; ilerleme iki katına çıkınca Ra dört katına çıkar"
          : "Ra against feed for nose radii of 0.4, 0.8 and 1.2 mm; twice the feed means four times the Ra"
      }
      caption={
        isTr
          ? "Ra ≈ f² / (32 · r). İlerlemeyi yarıya indirmek pürüzlülüğü dörtte bire indirir. Gerçek yüzey titreşim ve takım aşınması yüzünden daha pürüzlü çıkar."
          : "Ra ≈ f² / (32 · r). Half the feed gives a quarter of the roughness. The real surface is rougher because of vibration and tool wear."
      }
    >
      {[5, 10].map((ra) => (
        <g key={ra}>
          <line x1="72" y1={RA_Y(ra)} x2="430" y2={RA_Y(ra)} stroke="#e2e8f0" strokeWidth="1" />
          <text x="64" y={RA_Y(ra) + 4} textAnchor="end" fontSize="10" fill="#64748b">
            {ra}
          </text>
        </g>
      ))}
      <line x1="72" y1="220" x2="430" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="30" x2="72" y2="220" stroke="#475569" strokeWidth="1.5" />
      {[0.1, 0.2, 0.3, 0.4].map((feed) => (
        <text key={feed} x={FEED_X(feed)} y="236" textAnchor="middle" fontSize="10" fill="#64748b">
          {feed.toFixed(1)}
        </text>
      ))}
      <text x="250" y="256" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "İlerleme f [mm/dev]" : "Feed f [mm/rev]"}
      </text>
      <text x="24" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 125)">
        Ra [µm]
      </text>
      <text x="92" y="46" fontSize="10.5" fontWeight="600" fill="#334155">
        {isTr ? "Uç yarıçapı r" : "Nose radius r"}
      </text>
      {radii.map((item, i) => (
        <g key={item.label}>
          <path d={roughnessCurve(item.r)} fill="none" stroke={item.color} strokeWidth="3" />
          <line x1="92" y1={62 + i * 18} x2="118" y2={62 + i * 18} stroke={item.color} strokeWidth="3" />
          <text x="126" y={66 + i * 18} fontSize="10.5" fontWeight="700" fill={item.color}>
            {item.label}
          </text>
        </g>
      ))}
      <g transform="translate(450, 38)">
        <rect x="0" y="0" width="168" height="150" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="84" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Formül" : "Formula"}
        </text>
        <text x="84" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">
          Ra ≈ f² / (32 · r)
        </text>
        <text x="14" y="82" fontSize="10.5" fill="#334155">
          {isTr ? "Örnek, r = 0,8 mm:" : "Example, r = 0.8 mm:"}
        </text>
        <text x="14" y="102" fontSize="10.5" fill="#334155">
          {isTr ? "f = 0,30 → Ra 3,5 µm" : "f = 0.30 → Ra 3.5 µm"}
        </text>
        <text x="14" y="122" fontSize="10.5" fill="#334155">
          {isTr ? "f = 0,15 → Ra 0,9 µm" : "f = 0.15 → Ra 0.9 µm"}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function FilletWeldThroatStressDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Köşe kaynağında boğaz kalınlığı: a = 0,707 · z" : "Throat thickness of a fillet weld: a = 0.707 · z"}
      ariaLabel={
        isTr
          ? "45 derece boğaz düzlemi a ve bacak ölçüsü z arasındaki geometrik ilişki ve kaynak kesme gerilmesi"
          : "Right-triangle fillet weld cross-section defining leg size z and 45-degree effective throat thickness a"
      }
      caption={
        isTr
          ? "Eşit kenarlı köşe kaynağında dayanım, dıştan ölçülen kenara (z) göre değil, en dar kesit olan boğaza (a) göre hesaplanır."
          : "The strength of a fillet weld is calculated with the throat (a), its narrowest section, and not with the leg (z) that you measure from outside."
      }
    >
      {/* Base plate & vertical plate */}
      <g transform="translate(55, 25)">
        <rect x="20" y="180" width="250" height="28" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
        <rect x="45" y="25" width="32" height="155" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
        {/* Fillet weld triangle */}
        <polygon points="77,180 77,85 172,180" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
        {/* Throat line */}
        <line x1="77" y1="180" x2="124.5" y2="132.5" stroke="#dc2626" strokeWidth="3" />
        <circle cx="124.5" cy="132.5" r="4" fill="#dc2626" />
        <text x="134" y="126" fontSize="11.5" fontWeight="700" fill="#b91c1c">
          a = 0.707 · z
        </text>
        <text x="124" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Kenar z" : "Leg z"}
        </text>
        <text x="30" y="135" fontSize="11.5" fontWeight="700" fill="#0f172a">
          z
        </text>
      </g>

      <g transform="translate(345, 34)">
        <rect x="0" y="0" width="270" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="16" y="28" fontSize="12" fontWeight="700" fill="#0f172a">
          {isTr ? "Hesap (Eurocode 3, AWS D1.1)" : "Check (Eurocode 3, AWS D1.1)"}
        </text>
        <text x="16" y="58" fontSize="12" fontWeight="700" fill="#0284c7">
          a = 0.707 · z
        </text>
        <text x="16" y="84" fontSize="12" fontWeight="700" fill="#0284c7">
          A_w = Σ (a · L_eff)
        </text>
        <text x="16" y="110" fontSize="12" fontWeight="700" fill="#dc2626">
          {isTr ? "τ = F / A_w ≤ τ_em" : "τ = F / A_w ≤ τ_allow"}
        </text>
        <text x="16" y="144" fontSize="10.5" fill="#475569">
          {isTr ? "L_eff = L − 2a: dikişin iki ucu sayılmaz" : "L_eff = L − 2a: both ends of the bead are left out"}
        </text>
        <text x="16" y="166" fontSize="10.5" fill="#475569">
          {isTr ? "Kesintili dikiş dolguyu azaltır." : "A stitch weld needs less filler."}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function WeldCostLegSizeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Köşe kaynağı büyürse dayanım ve dolgu nasıl artar?" : "How strength and filler grow with the size of a fillet weld"}
      ariaLabel={
        isTr
          ? "Kaynak boğaz ölçüsünü 5 mm yerine 10 mm seçmenin taşıma kapasitesini 2 kat artırırken dolgu hacmi ve maliyeti 4 katına çıkarması"
          : "Bar comparison showing doubling weld size from 5 mm to 10 mm increases strength 2x while multiplying filler volume and arc time 4x"
      }
      caption={
        isTr
          ? "Kenar iki katına çıkınca dayanım 2 katına, dolgu metali ise 4 katına çıkar. Fazla dolgu daha çok ısı ve çarpılma demektir."
          : "Twice the leg means twice the strength but four times the filler metal. More filler means more heat and more distortion."
      }
    >
      {[
        { y: 36, size: "a = 3.5 mm (z = 5)", strW: 105, volW: 55, gain: "1×", cost: "1×", passes: isTr ? "Tek paso" : "1 pass" },
        { y: 104, size: "a = 5.0 mm (z = 7)", strW: 147, volW: 108, gain: "1.4×", cost: "2×", passes: isTr ? "1–2 paso" : "1–2 passes" },
        { y: 172, size: "a = 7.0 mm (z = 10)", strW: 210, volW: 220, gain: "2×", cost: "4×", passes: isTr ? "3 ve üzeri paso" : "3 passes or more" },
      ].map((r) => (
        <g key={r.size} transform={`translate(24, ${r.y})`}>
          <rect x="0" y="0" width="592" height="56" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="14" y="24" fontSize="11.5" fontWeight="700" fill="#0f172a">
            {r.size}
          </text>
          <text x="14" y="42" fontSize="10" fill="#64748b">
            {r.passes}
          </text>
          <text x="195" y="22" fontSize="10" fontWeight="600" fill="#0369a1">
            {isTr ? "Dayanım" : "Strength"}
          </text>
          <rect x="295" y="13" width="220" height="10" rx="4" fill="#e2e8f0" />
          <rect x="295" y="13" width={r.strW} height="10" rx="4" fill="#0284c7" />
          <text x="195" y="43" fontSize="10" fontWeight="600" fill="#b91c1c">
            {isTr ? "Dolgu metali" : "Filler metal"}
          </text>
          <rect x="295" y="34" width="220" height="10" rx="4" fill="#e2e8f0" />
          <rect x="295" y="34" width={r.volW} height="10" rx="4" fill="#dc2626" />
          <text x="550" y="23" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369a1">
            {r.gain}
          </text>
          <text x="550" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#b91c1c">
            {r.cost}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}

export function GalvanicCorrosionSeriesDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Deniz suyunda galvanik seri" : "Galvanic series in seawater"}
      ariaLabel={
        isTr
          ? "Magnezyum ve alüminyumdan paslanmaz çelik ve titanyuma doğru elektrot potansiyeli sıralaması"
          : "Electrode potential ladder from active anodes zinc and aluminum up to passive stainless steel and titanium"
      }
      caption={
        isTr
          ? "Değerler yaklaşıktır (doymuş kalomel elektroda göre). Aradaki fark 0,25 V'u geçerse soldaki metal belirgin biçimde hızlı aşınır."
          : "Approximate values against a saturated calomel electrode. If the gap exceeds 0.25 V, the metal on the left corrodes noticeably faster."
      }
    >
      <line x1="50" y1="135" x2="590" y2="135" stroke="#64748b" strokeWidth="3" />
      <text x="50" y="114" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "← Anot: önce aşınır" : "← Anode: corrodes first"}
      </text>
      <text x="590" y="114" textAnchor="end" fontSize="11" fontWeight="700" fill="#059669">
        {isTr ? "Katot: korunur →" : "Cathode: protected →"}
      </text>

      {[
        { x: 68, m: "Zn / Mg", v: "−1.05 V", c: "#dc2626" },
        { x: 162, m: "Al 6061", v: "−0.78 V", c: "#ea580c" },
        { x: 256, m: isTr ? "Çelik" : "Steel", v: "−0.65 V", c: "#d97706" },
        { x: 350, m: isTr ? "Pirinç" : "Brass", v: "−0.32 V", c: "#0284c7" },
        { x: 444, m: isTr ? "316L (pasif)" : "316L (passive)", v: "−0.08 V", c: "#059669" },
        { x: 540, m: "Ti-6Al-4V", v: "+0.05 V", c: "#047857" },
      ].map((n) => (
        <g key={n.m} transform={`translate(${n.x}, 135)`}>
          <circle cx="0" cy="0" r="8" fill={n.c} stroke="#ffffff" strokeWidth="2" />
          <text x="0" y="26" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">
            {n.m}
          </text>
          <text x="0" y="44" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748b">
            {n.v}
          </text>
        </g>
      ))}

      <rect x="50" y="198" width="540" height="48" rx="8" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
      <text x="320" y="219" textAnchor="middle" fontSize="11" fontWeight="700" fill="#9a3412">
        {isTr
          ? "Alan kuralı: küçük anot (Al cıvata) ile büyük katot (paslanmaz gövde) en kötü eşleşmedir."
          : "Area rule: a small anode (Al bolt) with a large cathode (stainless body) is the worst pair."}
      </text>
      <text x="320" y="236" textAnchor="middle" fontSize="10.5" fill="#7c2d12">
        {isTr
          ? "Önlem: yalıtkan burç ve pul, birbirine yakın alaşımlar veya kurban anot."
          : "Remedy: insulating sleeves and washers, alloys close to each other, or a sacrificial anode."}
      </text>
    </DiagramFrame>
  );
}

export function PittingPrenStainlessDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  const grades = [
    { y: 30, label: "304 (1.4301)", pren: 19, color: "#94a3b8", text: "#475569", note: isTr ? "İç ortam, tatlı su" : "Indoors, fresh water" },
    { y: 76, label: "316L (1.4404)", pren: 25, color: "#0284c7", text: "#0369a1", note: isTr ? "Kıyı havası, az klorür" : "Coastal air, low chloride" },
    { y: 122, label: isTr ? "Dubleks 2205 (1.4462)" : "Duplex 2205 (1.4462)", pren: 35, color: "#059669", text: "#047857", note: isTr ? "Klorürlü proses suyu" : "Process water with chloride" },
    { y: 168, label: isTr ? "Süper dubleks 2507 (1.4410)" : "Super duplex 2507 (1.4410)", pren: 42, color: "#047857", text: "#065f46", note: isTr ? "Sürekli deniz suyu" : "Constant seawater" },
  ];
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "PREN: paslanmaz çeliklerin çukurcuk direnci" : "PREN: pitting resistance of stainless steels"}
      ariaLabel={
        isTr
          ? "PREN değerleri: 304 için 19, 316L için 25, dubleks 2205 için 35, süper dubleks 2507 için 42; deniz suyu sınırı 40"
          : "PREN values: 19 for 304, 25 for 316L, 35 for duplex 2205 and 42 for super duplex 2507; limit for seawater 40"
      }
      caption={
        isTr
          ? "PREN = %Cr + 3,3 · %Mo + 16 · %N. Sürekli deniz suyunda en az 40 istenir (NORSOK M-001). Değer yalnız sıralama içindir; sıcaklık ve aralık korozyonu sınırı düşürür."
          : "PREN = %Cr + 3.3 · %Mo + 16 · %N. Constant contact with seawater calls for at least 40 (NORSOK M-001). The value only ranks steels; heat and crevices lower the limit."
      }
    >
      {grades.map((grade) => (
        <g key={grade.label} transform={`translate(24, ${grade.y})`}>
          <text x="0" y="16" fontSize="11" fontWeight="700" fill="#0f172a">
            {grade.label}
          </text>
          <rect x="185" y="4" width="200" height="16" rx="5" fill="#e2e8f0" />
          <rect x="185" y="4" width={grade.pren * 4} height="16" rx="5" fill={grade.color} />
          <text x="396" y="17" fontSize="12" fontWeight="700" fill={grade.text}>
            {grade.pren}
          </text>
          <text x="426" y="16" fontSize="10.5" fill="#475569">
            {grade.note}
          </text>
        </g>
      ))}
      <line x1="369" y1="22" x2="369" y2="212" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2" />
      <text x="369" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Deniz suyu sınırı: PREN 40" : "Limit for seawater: PREN 40"}
      </text>
    </DiagramFrame>
  );
}

export function CoatingThicknessStackDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Kaplama kalınlığı ve parçaya eklediği ölçü" : "Coating thickness and what it adds to the part"}
      ariaLabel={
        isTr
          ? "Elektro çinko, eloksal ve toz boyada mikron bazında kalınlık ve vida çapındaki 4 katı etki"
          : "Cross-section diagram showing how single-side coating thickness t multiplies by 4x on effective 60-degree pitch diameter"
      }
      caption={
        isTr
          ? "60° dişte t kalınlığındaki kaplama bölüm çapını 4 · t büyütür. Dişte 6g toleransının boşluğu kalın kaplamaya yetmez; 6e gibi daha geniş bir boşluk seçilir."
          : "On a 60° thread, a coating of thickness t enlarges the pitch diameter by 4 · t. The allowance of a 6g thread is too small for a thick coating; choose a larger one such as 6e."
      }
    >
      {[
        { y: 32, name: isTr ? "Elektrolitik çinko" : "Electroplated zinc", range: "5–15 µm", shift: isTr ? "Dişte bölüm çapı +20–60 µm" : "Pitch diameter +20–60 µm", color: "#0284c7" },
        { y: 76, name: isTr ? "Sert eloksal" : "Hard anodizing", range: "25–60 µm", shift: isTr ? "Her yüzeyde +12–30 µm" : "+12–30 µm on each side", color: "#334155" },
        { y: 120, name: isTr ? "Çinko lamel (ISO 10683)" : "Zinc flake (ISO 10683)", range: "8–12 µm", shift: isTr ? "Hidrojen kırılganlığı yapmaz" : "No hydrogen embrittlement", color: "#059669" },
        { y: 164, name: isTr ? "Sıcak daldırma galvaniz" : "Hot-dip galvanizing", range: "45–85 µm", shift: isTr ? "Somun dişi büyük açılır" : "Nut thread must be tapped oversize", color: "#dc2626" },
      ].map((c) => (
        <g key={c.name} transform={`translate(24, ${c.y})`}>
          <rect x="0" y="0" width="592" height="36" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.2" />
          <circle cx="18" cy="18" r="6" fill={c.color} />
          <text x="34" y="22" fontSize="11.5" fontWeight="700" fill="#0f172a">
            {c.name}
          </text>
          <text x="260" y="22" fontSize="11.5" fontWeight="700" fill={c.color}>
            {c.range}
          </text>
          <text x="375" y="22" fontSize="11" fill="#475569">
            {c.shift}
          </text>
        </g>
      ))}
      <rect x="24" y="214" width="592" height="38" rx="8" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.2" />
      <text x="320" y="237" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1e3a8a">
        {isTr
          ? "60° diş kuralı: Δd₂ = 4 · t. Örnek: 10 µm kaplama bölüm çapını 40 µm büyütür."
          : "60° thread rule: Δd₂ = 4 · t. Example: 10 µm of coating adds 40 µm to the pitch diameter."}
      </text>
    </DiagramFrame>
  );
}

export function SurfaceTreatmentComparisonDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      locale={locale}
      title={isTr ? "Kaplamaların tuz püskürtme deneyinde dayandığı süre (ISO 9227)" : "Hours that coatings withstand in the salt spray test (ISO 9227)"}
      ariaLabel={
        isTr
          ? "Karartma 24–48, elektrolitik çinko 96–144, sert eloksal 336, çinko-nikel 720, çinko lamel 1000 saat ve üzeri"
          : "Black oxide 24–48, electroplated zinc 96–144, hard anodizing 336, zinc-nickel 720, zinc flake 1000 hours and more"
      }
      caption={
        isTr
          ? "Tipik değerlerdir ve yalnız kaplamaları karşılaştırmaya yarar; dış ortamdaki ömrü vermez. 10.9 ve 12.9 cıvatada elektrolitik kaplama yerine çinko lamel seçin."
          : "Typical values, useful only for comparing coatings; they do not predict life outdoors. For 10.9 and 12.9 bolts, choose zinc flake instead of electroplating."
      }
    >
      {[
        { y: 34, label: isTr ? "Karartma veya fosfat, yağlı" : "Black oxide or phosphate, oiled", hrs: isTr ? "24–48 saat" : "24–48 h", w: 28, color: "#64748b" },
        { y: 78, label: isTr ? "Elektrolitik çinko, 8 µm" : "Electroplated zinc, 8 µm", hrs: isTr ? "96–144 saat" : "96–144 h", w: 72, color: "#0284c7" },
        { y: 122, label: isTr ? "Sert eloksal, gözenek kapatılmış" : "Hard anodizing, sealed", hrs: isTr ? "336 saat" : "336 h", w: 128, color: "#334155" },
        { y: 166, label: isTr ? "Çinko-nikel (%12–15 Ni)" : "Zinc-nickel (12–15% Ni)", hrs: isTr ? "720 saat" : "720 h", w: 215, color: "#059669" },
        { y: 210, label: isTr ? "Çinko lamel" : "Zinc flake", hrs: isTr ? "1000+ saat" : "1000+ h", w: 270, color: "#047857" },
      ].map((s) => (
        <g key={s.label} transform={`translate(24, ${s.y})`}>
          <text x="0" y="16" fontSize="11" fontWeight="700" fill="#0f172a">
            {s.label}
          </text>
          <rect x="245" y="4" width="280" height="16" rx="5" fill="#e2e8f0" />
          <rect x="245" y="4" width={s.w} height="16" rx="5" fill={s.color} />
          <text x="536" y="16" fontSize="11" fontWeight="700" fill={s.color}>
            {s.hrs}
          </text>
        </g>
      ))}
    </DiagramFrame>
  );
}
