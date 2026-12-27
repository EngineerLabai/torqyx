import { C, arrow, circle, curve, dim, hatch, line, lines, path, rect, text } from "./lib.mjs";

const bold = { bold: true };
const mid = { anchor: "middle" };

/** Minimum yield strength against bar diameter, EN 10083-2 and EN 10083-3, quenched and tempered. */
export const shaftSteels = ({ s, n }) => {
  const x0 = 84;
  const y0 = 318;
  const X = (d) => x0 + (d / 160) * 590;
  const Y = (value) => y0 - (value / 1000) * 244;
  const steps = (values) => values.flatMap(([from, to, value]) => [[X(from), Y(value)], [X(to), Y(value)]]);
  const alloy = [[0, 16, 900], [16, 40, 750], [40, 100, 650], [100, 160, 550]];
  const plain = [[0, 16, 490], [16, 40, 430], [40, 100, 370]];
  const values = (list, color) => list.map(([from, to, value]) => text((X(from) + X(to)) / 2, Y(value) - 10, n(value), { ...mid, ...bold, fill: color, size: 20 })).join("");
  return (
    [0, 250, 500, 750, 1000].map((v) => line(x0, Y(v), X(160), Y(v), { stroke: C.line, width: 1 }) + text(x0 - 10, Y(v) + 7, n(v), { anchor: "end", fill: C.mid })).join("") +
    curve(steps(alloy), { stroke: C.green, width: 5 }) + curve(steps(plain), { stroke: C.orange, width: 5 }) +
    values(alloy, C.green) + values(plain, C.orange) +
    text(X(128), Y(550) + 34, "42CrMo4", { ...mid, ...bold, fill: C.green, size: 24 }) + text(X(70), Y(370) + 36, "C45", { ...mid, ...bold, fill: C.orange, size: 24 }) +
    text(X(130), Y(300) + 30, s("C45 için değer yok", "no value for C45"), { ...mid, fill: C.mid }) +
    line(x0, y0, X(160), y0) +
    [0, 16, 40, 100, 160].map((v) => line(X(v), y0, X(v), y0 + 7, { width: 1.5 }) + text(X(v), y0 + 29, String(v), { ...mid, fill: C.mid })).join("") +
    text(x0 + 295, y0 + 64, s("Mil çapı (mm)", "Shaft diameter (mm)"), { ...mid, ...bold }) +
    text(x0, 40, s("En küçük akma dayanımı (MPa), ıslah edilmiş", "Minimum yield strength (MPa), Q&T"), { ...bold, size: 22 })
  );
};

export const life6205 = ({ s, n }) => {
  const x0 = 128;
  const X = (hours) => x0 + (hours / 64000) * 500;
  const data = [[0.8, 61600], [1.0, 31540], [1.2, 18250], [1.5, 9345], [2.0, 3943]];
  return (
    text(24, 40, s("6205 rulmanın ömrü, 1450 d/dak (saat)", "Life of a 6205 bearing at 1450 rpm (hours)"), { ...bold, size: 22 }) +
    data.map(([load, hours], i) => {
      const y = 66 + i * 54;
      const good = hours >= 20000;
      return text(x0 - 14, y + 27, `${n(load, 1)} kN`, { anchor: "end", ...bold, size: 21 }) + rect(x0, y, X(hours) - x0, 38, { fill: good ? C.green : C.soft, stroke: good ? C.green : C.soft, width: 0 }) + text(i === 0 ? X(hours) - 12 : i === 2 ? X(20000) + 12 : X(hours) + 12, y + 27, n(hours), { ...bold, size: 21, anchor: i === 0 ? "end" : "start", fill: i === 0 ? C.white : C.ink, halo: i > 1 });
    }).join("") +
    line(X(20000), 58, X(20000), 340, { stroke: C.red, width: 3, dash: "8 6" }) +
    text(X(20000), 368, s("hedef 20.000 saat", "target 20,000 hours"), { ...mid, ...bold, fill: C.red }) +
    line(x0, 58, x0, 340, { width: 2.5 })
  );
};

export const cantilever = ({ s, n }) => {
  const x0 = 96;
  const x1 = 596;
  const y = 128;
  const h = 44;
  const bend = Array.from({ length: 31 }, (_, i) => i / 30).map((t) => [x0 + (x1 - x0) * t, y + h / 2 + 34 * ((3 * t * t - t ** 3) / 2)]);
  const base = 262;
  return (
    hatch(rect(x0 - 40, 62, 40, 190, { width: 2.5 }), {}) +
    rect(x0, y, x1 - x0, h, { fill: C.steel, width: 2.5 }) +
    curve(bend, { stroke: C.blue, width: 3.5, dash: "10 6" }) +
    arrow(x1 - 4, 46, x1 - 4, y - 2, { stroke: C.red, width: 5, head: 17 }) + text(x1 + 12, 72, "F = 5 kN", { ...bold, fill: C.red, size: 22 }) +
    dim(x0, 100, x1 - 4, 100, "L = 400 mm", { ticks: false, offset: -12, text: { ...bold, size: 22 } }) +
    line(x1 + 6, y + h / 2, x1 + 46, y + h / 2, { stroke: C.soft, width: 1.5 }) + line(x1 + 6, y + h / 2 + 34, x1 + 46, y + h / 2 + 34, { stroke: C.soft, width: 1.5 }) +
    text(x1 + 14, y + h / 2 + 60, `${n(1.63)} mm`, { ...bold, fill: C.blue, size: 21 }) +
    path(`M${x0} ${base}L${x1 - 4} ${base}L${x0} ${base + 72}Z`, { fill: C.orangeBg, stroke: C.orange, width: 3 }) +
    text(x0 + 12, base + 28, s("Eğilme momenti", "Bending moment"), { ...bold, fill: C.orange, size: 21 }) +
    text(x0, 366, s("Kökte M = F·L, gerilme 160 MPa (30 × 50 mm)", "At the root M = F·L, stress 160 MPa (30 × 50 mm)"), { ...bold, size: 21 })
  );
};

export const dn50 = ({ s, n }) => {
  const x0 = 92;
  const y0 = 320;
  const X = (flow) => x0 + (flow / 21) * 580;
  const Y = (loss) => y0 - (loss / 1360) * 248;
  // Bore 53.1 mm (EN 10255 medium series), roughness 0.046 mm.
  const data = [[5, 93], [10, 337], [15, 723], [20, 1250]];
  // Fit through the calculated points, exponent about 1.87.
  const points = Array.from({ length: 60 }, (_, i) => 1 + (i * 19.4) / 59).map((flow) => [X(flow), Y(337 * (flow / 10) ** (flow < 10 ? 1.852 : 1.892))]);
  return (
    [0, 300, 600, 900, 1200].map((v) => line(x0, Y(v), X(21), Y(v), { stroke: C.line, width: 1 }) + text(x0 - 10, Y(v) + 7, n(v), { anchor: "end", fill: C.mid })).join("") +
    curve(points, { stroke: C.green, width: 5 }) +
    data.map(([flow, loss]) => circle(X(flow), Y(loss), 8, { fill: C.orange, stroke: C.white, width: 2.5 }) + text(X(flow) - 14, Y(loss) - 12, n(loss), { ...bold, size: 22, fill: C.orange, anchor: "end", halo: true })).join("") +
    line(x0, y0, X(21), y0) + [0, 5, 10, 15, 20].map((v) => text(X(v), y0 + 28, String(v), { ...mid, fill: C.mid })).join("") +
    text(x0 + 290, y0 + 62, s("Debi (m³/h)", "Flow (m³/h)"), { ...mid, ...bold }) +
    text(x0, 40, s("DN50 çelik boruda kayıp (Pa/m), 20 °C su", "Loss in DN50 steel pipe (Pa/m), water at 20 °C"), { ...bold, size: 22 })
  );
};

/** Tolerance zones of hole and shaft around the nominal size, deviations in µm. */
const zones = ({ s }, { name, hole, shaft, low, high, unit, notes }) => {
  const y0 = name === "g6" ? 214 : 268;
  const k = 4.3;
  const box = (x, [bottom, top], color, label) => rect(x, y0 - top * k, 150, (top - bottom) * k, { fill: color, stroke: color, width: 0 }) + text(x + 75, y0 - ((top + bottom) / 2) * k + 8, label, { ...mid, ...bold, size: 24, fill: C.white });
  const value = (v) => (v > 0 ? `+${v}` : v < 0 ? `–${-v}` : "0");
  const side = (x, [bottom, top], anchor) => text(x, y0 - top * k + (top - bottom < 6 ? 0 : 7), value(top), { anchor, fill: C.mid }) + text(x, y0 - bottom * k + 7, value(bottom), { anchor, fill: C.mid });
  return (
    text(24, 40, s(`Ø50 H7/${name}: tolerans bölgeleri (µm)`, `Ø50 H7/${name}: tolerance zones (µm)`), { ...bold, size: 22 }) +
    box(96, hole, C.blue, "H7") + box(262, shaft, C.green, name) +
    line(96, y0, 412, y0, { width: 2.5 }) + side(86, hole, "end") + side(422, shaft, "start") +
    text(171, 364, s("delik", "hole"), { ...mid, ...bold, fill: C.blue, size: 21 }) + text(337, 364, s("mil", "shaft"), { ...mid, ...bold, fill: C.green, size: 21 }) +
    lines(486, 118, [notes, s(`en az ${low} µm`, `at least ${low} µm`), s(`en çok ${high} µm`, `at most ${high} µm`)], { ...bold, size: 22, gap: 36 }) +
    lines(486, 254, unit, { gap: 28, fill: C.mid })
  );
};

export const fitG6 = (t) =>
  zones(t, { name: "g6", hole: [0, 25], shaft: [-25, -9], low: 9, high: 50, notes: t.s("Boşluk:", "Clearance:"), unit: t.s(["Mil her zaman", "delikten küçük:", "elle kayar"], ["The shaft is always", "smaller: it slides", "by hand"]) });
export const fitP6 = (t) =>
  zones(t, { name: "p6", hole: [0, 25], shaft: [26, 42], low: 1, high: 42, notes: t.s("Sıkılık:", "Interference:"), unit: t.s(["Mil her zaman", "delikten büyük:", "presle takılır"], ["The shaft is always", "larger: it is", "pressed in"]) });

export const m12Torque = ({ s, n }) => {
  const x0 = 252;
  const data = [["0.16", s("kadmiyum", "cadmium"), 101], ["0.18", s("yağlanmış", "lubricated"), 113], ["0.20", s("çinko kaplı", "zinc plated"), 126], ["0.30", s("kaplamasız, kuru", "plain, dry"), 189]];
  return (
    text(24, 40, s("M12 10.9: aynı 52,5 kN ön yük için tork", "M12 10.9: torque for the same 52.5 kN preload"), { ...bold, size: 22 }) +
    data.map(([factor, surface, torque], i) => {
      const y = 70 + i * 68;
      return text(x0 - 16, y + 21, `K = ${s(factor.replace(".", ","), factor)}`, { anchor: "end", ...bold, size: 21 }) + text(x0 - 16, y + 45, surface, { anchor: "end", fill: C.mid, size: 19 }) + rect(x0, y, torque * 1.9, 50, { fill: i === 2 ? C.green : C.soft, stroke: i === 2 ? C.green : C.soft, width: 0 }) + text(x0 + torque * 1.9 + 12, y + 34, `${n(torque)} N·m`, { ...bold, size: 22 });
    }).join("") +
    line(x0, 62, x0, 336, { width: 2.5 }) +
    text(24, 378, s("Yüzey bilinmeden tork değeri bir şey söylemez.", "Without the surface, a torque value says nothing."), { size: 21 })
  );
};

export const stainlessClasses = ({ s, n }) => {
  const data = [["A2-70", 700, 450], ["A4-80", 800, 600], ["8.8", 800, 640]];
  const y0 = 326;
  const k = 0.27;
  return (
    text(36, 40, s("En küçük dayanım (MPa)", "Minimum strength (MPa)"), { ...bold, size: 22 }) +
    rect(408, 24, 18, 18, { fill: C.soft, stroke: C.soft }) + text(434, 40, s("Çekme", "Tensile")) +
    rect(550, 24, 18, 18, { fill: C.green, stroke: C.green }) + text(576, 40, s("Akma", "Yield")) +
    line(36, y0, 690, y0) +
    data.map(([name, tensile, yieldStrength], index) => {
      const x = 70 + index * 215;
      return (
        rect(x, y0 - tensile * k, 74, tensile * k, { fill: C.soft, stroke: C.soft, width: 0 }) + rect(x + 80, y0 - yieldStrength * k, 74, yieldStrength * k, { fill: C.green, stroke: C.green, width: 0 }) +
        text(x + 37, y0 - tensile * k - 10, n(tensile), { ...mid, ...bold }) + text(x + 117, y0 - yieldStrength * k - 10, n(yieldStrength), { ...mid, ...bold, fill: C.green }) +
        text(x + 77, y0 + 36, name, { ...mid, ...bold, size: 26 }) + text(x + 77, y0 + 64, index === 0 ? s("paslanmaz 304", "stainless 304") : index === 1 ? s("paslanmaz 316", "stainless 316") : s("karbonlu çelik", "carbon steel"), { ...mid, fill: C.mid })
      );
    }).join("")
  );
};
