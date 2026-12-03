import DiagramFrame, { type DiagramProps } from "./DiagramFrame";

export function MachinabilityToolCoatingsDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "CNC Malzeme İşlenebilirliği ve Kaplama Seçim Matrisi" : "CNC Machinability Index & Carbide Coating Selection"}
      ariaLabel={
        isTr
          ? "Alüminyum, otomat çeliği, 42CrMo4, AISI 316 ve Ti-6Al-4V malzemelerinin göreli işlenebilirlik skorları ve önerilen kaplamalar"
          : "Relative machinability bar chart comparing aluminum, free-cutting steel, 42CrMo4, 316SS, and Ti-6Al-4V with recommended coatings"
      }
      caption={
        isTr
          ? "İşlenebilirlik indeksi düştükçe kesme hızı (Vc) kısılmalı, kesici geometrisi pozitifleştirilmeli ve termal bariyerli PVD kaplama (AlTiN/TiAlN) seçilmelidir."
          : "As machinability drops, lower cutting speed (Vc), use positive rake geometries, and switch to thermal-barrier PVD AlTiN or uncoated sharp carbide."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { y: 36, label: "Al 6061-T6 (Uncoated / DLC)", pct: 92, color: "#059669", speed: "Vc: 300–600 m/min" },
        { y: 80, label: "11SMn30 (TiCN / TiN)", pct: 78, color: "#10b981", speed: "Vc: 180–280 m/min" },
        { y: 124, label: "42CrMo4 QT (CVD TiCN+Al₂O₃)", pct: 52, color: "#0284c7", speed: "Vc: 130–200 m/min" },
        { y: 168, label: "AISI 316L (PVD TiAlN)", pct: 36, color: "#d97706", speed: "Vc: 90–140 m/min" },
        { y: 212, label: "Ti-6Al-4V (Sharp Uncoated / AlTiN)", pct: 22, color: "#dc2626", speed: "Vc: 40–70 m/min" },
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

export function CuttingSpeedSurfaceRaDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "İlerleme (f) ve Uç Radyüsü (r_ε) ile Teorik Yüzey Pürüzlülüğü" : "Feed Rate (f) & Nose Radius (r_ε) Effect on Surface Roughness Ra"}
      ariaLabel={
        isTr
          ? "İlerleme f arttıkça pürüzlülüğün karesel arttığını ve büyük uç radyüsünün Ra değerini düşürdüğünü gösteren eğri"
          : "Quadratic curve showing how doubling feed quadruples theoretical surface roughness while larger tool nose radius reduces Ra"
      }
      caption={
        isTr
          ? "Teorik Ra ≈ f² / (32 · r_ε) bağıntısı gereği ilerlemeyi yarıya indirmek yüzey kalitesini 4 kat iyileştirir."
          : "By Ra ≈ f² / (32 · r_ε), halving feed rate f reduces surface roughness peaks by 4× without changing insert grade."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <line x1="72" y1="220" x2="430" y2="220" stroke="#475569" strokeWidth="1.5" />
      <line x1="72" y1="30" x2="72" y2="220" stroke="#475569" strokeWidth="1.5" />
      <text x="250" y="248" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        {isTr ? "İlerleme f [mm/dev]" : "Feed rate f [mm/rev]"}
      </text>
      <text x="24" y="125" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155" transform="rotate(-90 24 125)">
        Ra [µm]
      </text>
      {/* r = 0.4 mm (steeper) */}
      <path d="M 72 216 Q 230 198 405 46" fill="none" stroke="#dc2626" strokeWidth="3" />
      <text x="342" y="55" fontSize="10.5" fontWeight="700" fill="#dc2626">
        r_ε = 0.4 mm
      </text>
      {/* r = 0.8 mm */}
      <path d="M 72 216 Q 240 205 405 112" fill="none" stroke="#0284c7" strokeWidth="3" />
      <text x="342" y="102" fontSize="10.5" fontWeight="700" fill="#0369a1">
        r_ε = 0.8 mm
      </text>
      {/* r = 1.2 mm */}
      <path d="M 72 216 Q 250 210 405 152" fill="none" stroke="#059669" strokeWidth="3" />
      <text x="342" y="144" fontSize="10.5" fontWeight="700" fill="#047857">
        r_ε = 1.2 mm
      </text>

      <g transform="translate(450, 38)">
        <rect x="0" y="0" width="168" height="175" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="84" y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Kinemati̇k Formül" : "Kinematic Equation"}
        </text>
        <text x="84" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0284c7">
          Ra ≈ f² / (32 · r_ε)
        </text>
        <text x="14" y="88" fontSize="10" fill="#334155">
          {isTr ? "• Kaba: f = 0.30 mm/dev" : "• Rough: f = 0.30 mm/rev"}
        </text>
        <text x="14" y="108" fontSize="10" fill="#334155">
          {isTr ? "• Finiş: f = 0.08–0.12" : "• Finish: f = 0.08–0.12"}
        </text>
        <text x="14" y="138" fontSize="10" fontWeight="600" fill="#b45309">
          {isTr ? "Uyarı: Büyük r_ε ince" : "Note: Large r_ε raises"}
        </text>
        <text x="14" y="154" fontSize="10" fontWeight="600" fill="#b45309">
          {isTr ? "cidarda tırlama yapar." : "chatter on thin walls."}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function FilletWeldThroatStressDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Köşe Kaynağı Etkin Boğaz Kalınlığı (a = 0.707 · z)" : "Fillet Weld Effective Throat Thickness (a = 0.707 · z)"}
      ariaLabel={
        isTr
          ? "45 derece boğaz düzlemi a ve bacak ölçüsü z arasındaki geometrik ilişki ve kaynak kesme gerilmesi"
          : "Right-triangle fillet weld cross-section defining leg size z and 45-degree effective throat thickness a"
      }
      caption={
        isTr
          ? "Eşit bacaklı köşe kaynağında mukavemet bacak ölçüsü (z) yerine en dar kesit olan boğaz kalınlığına (a = z · cos 45°) göre hesaplanır."
          : "Fillet weld strength is governed across the minimum 45° throat plane a = 0.707 × z rather than leg length z."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {/* Base plate & vertical plate */}
      <g transform="translate(55, 25)">
        <rect x="20" y="180" width="250" height="28" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
        <rect x="45" y="25" width="32" height="155" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
        {/* Fillet weld triangle */}
        <polygon points="77,180 77,85 172,180" fill="#fde68a" stroke="#b45309" strokeWidth="2.5" />
        {/* Throat line */}
        <line x1="77" y1="180" x2="124.5" y2="132.5" stroke="#dc2626" strokeWidth="3" />
        <circle cx="124.5" cy="132.5" r="4" fill="#dc2626" />
        <text x="112" y="148" fontSize="11.5" fontWeight="700" fill="#b91c1c">
          a = 0.707·z
        </text>
        <text x="124" y="198" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">
          {isTr ? "Bacak z" : "Leg z"}
        </text>
        <text x="18" y="135" fontSize="11.5" fontWeight="700" fill="#0f172a">
          z
        </text>
      </g>

      <g transform="translate(345, 34)">
        <rect x="0" y="0" width="270" height="200" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <text x="16" y="28" fontSize="12" fontWeight="700" fill="#0f172a">
          {isTr ? "Eurocode 3 / AWS D1.1 Tahkiki" : "Eurocode 3 / AWS D1.1 Check"}
        </text>
        <text x="16" y="58" fontSize="12" fontWeight="700" fill="#0284c7">
          a = 0.707 · z   [mm]
        </text>
        <text x="16" y="84" fontSize="12" fontWeight="700" fill="#0284c7">
          A_w = Σ (a · L_eff)
        </text>
        <text x="16" y="110" fontSize="12" fontWeight="700" fill="#dc2626">
          τ = F / (a · L_eff) ≤ τ_allow
        </text>
        <text x="16" y="144" fontSize="10.5" fill="#475569">
          {isTr ? "• Başlangıç/bitiş krateri: L_eff = L − 2a" : "• Crater deduction: L_eff = L − 2a"}
        </text>
        <text x="16" y="166" fontSize="10.5" fill="#475569">
          {isTr ? "• Süreksiz dikiş maliyeti yarıya indirir." : "• Intermittent stitch welds cut cost 50%."}
        </text>
      </g>
    </DiagramFrame>
  );
}

export function WeldCostLegSizeDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Bacak Ölçüsü (z) Artışının Kaynak Hacmi ve Maliyete Karesel Etkisi" : "Quadratic Impact of Leg Size (z) on Weld Volume & Cost"}
      ariaLabel={
        isTr
          ? "Kaynak boğaz ölçüsünü 5 mm yerine 10 mm seçmenin taşıma kapasitesini 2 kat artırırken dolgu hacmi ve maliyeti 4 katına çıkarması"
          : "Bar comparison showing doubling weld size from 5 mm to 10 mm increases strength 2x while multiplying filler volume and arc time 4x"
      }
      caption={
        isTr
          ? "Bacak ölçüsü iki katına çıkarıldığında dayanım 2× artar ancak dolgu metali hacmi (z²/2), ısı girdisi ve çarpılma riski 4× büyür."
          : "Doubling leg size doubles load capacity (linear in a), yet quadruples weld metal area (z²/2), heat input, and thermal distortion."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { y: 36, size: "a = 3.5 mm (z = 5)", strW: 100, volW: 55, cost: "1×", passes: isTr ? "Tek paso" : "1 pass" },
        { y: 104, size: "a = 5.0 mm (z = 7)", strW: 143, volW: 110, cost: "2×", passes: isTr ? "Tek / Çift" : "1–2 passes" },
        { y: 172, size: "a = 7.0 mm (z = 10)", strW: 200, volW: 220, cost: "4×", passes: isTr ? "Çok pasolu (3+)" : "Multi-pass (3+)" },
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
            {isTr ? "Dayanım (2×)" : "Strength (∝ z)"}
          </text>
          <rect x="295" y="13" width="220" height="10" rx="4" fill="#e2e8f0" />
          <rect x="295" y="13" width={r.strW} height="10" rx="4" fill="#0284c7" />
          <text x="195" y="43" fontSize="10" fontWeight="600" fill="#b91c1c">
            {isTr ? "Dolgu / Maliyet (4×)" : "Volume / Cost (∝ z²)"}
          </text>
          <rect x="295" y="34" width="220" height="10" rx="4" fill="#e2e8f0" />
          <rect x="295" y="34" width={r.volW} height="10" rx="4" fill="#dc2626" />
          <text x="550" y="35" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b91c1c">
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
      title={isTr ? "Deniz Suyunda Galvanik Seri: Anodik Korozyon Riski" : "Galvanic Series in Seawater: Dissimilar Metal Coupling Risk"}
      ariaLabel={
        isTr
          ? "Magnezyum ve alüminyumdan paslanmaz çelik ve titanyuma doğru elektrot potansiyeli sıralaması"
          : "Electrode potential ladder from active anodes zinc and aluminum up to passive stainless steel and titanium"
      }
      caption={
        isTr
          ? "İki metal arasındaki potansiyel farkı 250 mV üzerine çıktığında aktif metal (ör. alüminyum gövde) anot olarak hızla aşınır."
          : "Coupling metals separated by >250 mV accelerates sacrificial attack on the more active anode (e.g., aluminum housing with SS bolts)."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      <line x1="50" y1="135" x2="590" y2="135" stroke="#64748b" strokeWidth="3" />
      <text x="50" y="114" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "← ANOT (Aktif / Önce Aşınır)" : "← ANODIC (Active / Corrodes first)"}
      </text>
      <text x="590" y="114" textAnchor="end" fontSize="11" fontWeight="700" fill="#059669">
        {isTr ? "KATOT (Soy / Korunur) →" : "CATHODIC (Noble / Protected) →"}
      </text>

      {[
        { x: 68, m: "Zn / Mg", v: "-1.05 V", c: "#dc2626" },
        { x: 162, m: "Al 6061", v: "-0.78 V", c: "#ea580c" },
        { x: 256, m: "C-Steel", v: "-0.65 V", c: "#d97706" },
        { x: 350, m: isTr ? "Pirinç" : "Brass", v: "-0.32 V", c: "#0284c7" },
        { x: 444, m: "316L (Pas.)", v: "-0.08 V", c: "#059669" },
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
          ? "Kritik Kural: Küçük Anot (Al cıvata) + Büyük Katot (Paslanmaz gövde) hızlı delinme yapar!"
          : "Area Rule: Small Anode + Large Cathode drives rapid localized pitting; isolate with PTFE/EPDM washers."}
      </text>
      <text x="320" y="236" textAnchor="middle" fontSize="10.5" fill="#7c2d12">
        {isTr
          ? "Çözüm: Yalıtkan burç/pul, uyumlu alaşım çifti veya kurban anot kullanımı."
          : "Mitigation: Insulating sleeves, compatible fastener alloys, or zinc sacrificial anodes."}
      </text>
    </DiagramFrame>
  );
}

export function PittingPrenStainlessDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Paslanmaz Çeliklerde PREN İndeksi ve Çukurcuk (Pitting) Direnci" : "Stainless Steel PREN Index & Chloride Pitting Threshold"}
      ariaLabel={
        isTr
          ? "AISI 304, AISI 316L, Dubleks 2205 ve Süper Dubleks 2507 alaşımlarının PREN puanları"
          : "PREN pitting resistance comparison chart from AISI 304 (19) through 316L (24) to Duplex 2205 (35) and Super Duplex (42)"
      }
      caption={
        isTr
          ? "PREN = %Cr + 3.3·%Mo + 16·%N ≥ 32 sınırı, sıcak klorürlü ortamlarda ve deniz suyunda çukurcuk korozyonuna karşı temel güvencedir."
          : "PREN = %Cr + 3.3×%Mo + 16×%N ≥ 32 marks the engineering threshold for warm chloride and seawater pitting resistance."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { y: 34, label: "AISI 304 (18Cr-8Ni)", pren: 19, color: "#94a3b8", note: isTr ? "İç ortam, tatlı su" : "Indoor, fresh water" },
        { y: 80, label: "AISI 316L (17Cr-12Ni-2Mo)", pren: 25, color: "#0284c7", note: isTr ? "Kıyı, kimyasal proses" : "Coastal, light process" },
        { y: 126, label: "Duplex 2205 (22Cr-3Mo-0.17N)", pren: 35, color: "#059669", note: isTr ? "Deniz suyu, klorür ≥32!" : "Seawater, warm brine ≥32!" },
        { y: 172, label: "Super Duplex 2507 (25Cr-4Mo)", pren: 42, color: "#047857", note: isTr ? "Offshore, yüksek Cl⁻ + ısı" : "Offshore, harsh chloride" },
      ].map((g) => (
        <g key={g.label} transform={`translate(24, ${g.y})`}>
          <text x="0" y="16" fontSize="11" fontWeight="700" fill="#0f172a">
            {g.label}
          </text>
          <rect x="215" y="4" width="220" height="16" rx="5" fill="#e2e8f0" />
          <rect x="215" y="4" width={g.pren * 4.6} height="16" rx="5" fill={g.color} />
          <text x="446" y="16" fontSize="11" fontWeight="700" fill={g.color}>
            PREN {g.pren}
          </text>
          <text x="508" y="16" fontSize="10" fill="#475569">
            {g.note}
          </text>
        </g>
      ))}
      <line x1="386" y1="24" x2="386" y2="215" stroke="#dc2626" strokeDasharray="5 3" strokeWidth="2" />
      <text x="386" y="238" textAnchor="middle" fontSize="11" fontWeight="700" fill="#dc2626">
        {isTr ? "Deniz Suyu Eşiği: PREN ≥ 32" : "Seawater Threshold: PREN ≥ 32"}
      </text>
    </DiagramFrame>
  );
}

export function CoatingThicknessStackDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Yüzey Kaplama Kalınlığı ve Diş / Geçme Toleransı Etkisi" : "Coating Thickness Buildup & Thread Pitch Diameter Shift"}
      ariaLabel={
        isTr
          ? "Elektro çinko, eloksal ve toz boyada mikron bazında kalınlık ve vida çapındaki 4 katı etki"
          : "Cross-section diagram showing how single-side coating thickness t multiplies by 4x on effective 60-degree pitch diameter"
      }
      caption={
        isTr
          ? "60° metrik vidada kaplama kalınlığı (t), yan yüzey açısı nedeniyle bölüm çapında 4·t büyüme yaratır; M6–M12 vidalarda H7/6g sıkışabilir."
          : "On 60° ISO threads, coating thickness t increases pitch diameter by 4×t (d₂ + 4t), risking galling unless 6e allowance is kept."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { y: 32, name: isTr ? "Elektro Çinko (Cr³⁺)" : "Zinc Electroplate", range: "5 – 15 µm", shift: "+20 – 60 µm", color: "#0284c7" },
        { y: 76, name: isTr ? "Sert Eloksal (Type III)" : "Hard Anodize (50% build)", range: "25 – 60 µm", shift: "+12 – 30 µm / side", color: "#334155" },
        { y: 120, name: isTr ? "Çinko Lamel (Geomet)" : "Zinc Flake (ISO 10683)", range: "8 – 12 µm", shift: isTr ? "Hidrojen kırılganlığı YOK" : "Zero H₂ embrittlement", color: "#059669" },
        { y: 164, name: isTr ? "Sıcak Daldırma Galvaniz" : "Hot-Dip Galvanized", range: "45 – 85 µm", shift: isTr ? "Özel fazla çap somun!" : "Requires tapped oversize!", color: "#dc2626" },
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
          ? "60° Vida Kuralı: Δd₂ = 4 · t   (ör. 10 µm kaplama = 40 µm diş boşluğu tüketimi)"
          : "60° Thread Rule: Δd₂ = 4 × t   (e.g., 10 µm plate consumes 40 µm pitch clearance)"}
      </text>
    </DiagramFrame>
  );
}

export function SurfaceTreatmentComparisonDiagram({ locale }: DiagramProps) {
  const isTr = locale === "tr";
  return (
    <DiagramFrame
      title={isTr ? "Tuz Püskürtme (ISO 9227) Dayanımı ve Maliyet Dengesi" : "Salt Spray Corrosion Resistance (ISO 9227) vs. Relative Cost"}
      ariaLabel={
        isTr
          ? "Siyah fosfat, elektro çinko, çinko-nikel, çinko lamel ve sert eloksal için kızıl pas öncesi saat değerleri"
          : "Comparison of hours to red rust from black oxide and zinc electroplate up to zinc-nickel and Geomet zinc-flake coatings"
      }
      caption={
        isTr
          ? "10.9 ve 12.9 yüksek mukavemetli cıvatalarda asit temizlikli elektro kaplama hidrojen kırılganlığı riski taşır; çinko lamel (Geomet) tercih edilmelidir."
          : "For property class 10.9/12.9 high-strength steel, non-electrolytic zinc flake prevents hydrogen embrittlement while delivering 720–1000 h protection."
      }
    >
      <rect x="0" y="0" width="640" height="270" fill="#ffffff" />
      {[
        { y: 34, label: isTr ? "Karartma / Fosfat + Yağ" : "Black Oxide / Phosphate", hrs: "24–48 h", w: 28, color: "#64748b" },
        { y: 78, label: isTr ? "Elektro Çinko Cr³⁺ (8 µm)" : "Electroplated Zn Cr³⁺", hrs: "96–144 h", w: 72, color: "#0284c7" },
        { y: 122, label: isTr ? "Sert Eloksal + Sızdırmazlık" : "Sealed Hard Anodize", hrs: "336 h", w: 128, color: "#334155" },
        { y: 166, label: "Zn-Ni (12–15% Ni)", hrs: "720 h", w: 215, color: "#059669" },
        { y: 210, label: isTr ? "Çinko Lamel (Geomet / Dacromet)" : "Zinc Flake (Geomet)", hrs: "1000+ h", w: 270, color: "#047857" },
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
