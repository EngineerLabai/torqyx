import { C, arc, arrow, circle, curve, dim, gearPoints, hatch, line, lines, path, poly, rect, text } from "./lib.mjs";

const bold = { bold: true };
const mid = { anchor: "middle" };
const PI = Math.PI;

/** Upper half of a bearing cut along the shaft. x, y is the top left corner, s is pixels per mm. */
function halfBearing(x, y, s, kind) {
  const p = (px, py) => `${(x + px * s).toFixed(2)} ${(y + py * s).toFixed(2)}`;
  const shell = { fill: C.steel, width: 2 };
  let out = "";
  if (kind === "ball") {
    const g = 6.6;
    const shoulder = 6.9;
    const dx = Math.sqrt(g * g - (10 - shoulder) ** 2);
    out += hatch(path(`M${p(0, 0)}L${p(20, 0)}L${p(20, shoulder)}L${p(10 + dx, shoulder)}A${g * s} ${g * s} 0 0 0 ${p(10 - dx, shoulder)}L${p(0, shoulder)}Z`, shell), { fill: C.steel });
    out += hatch(path(`M${p(0, 20)}L${p(20, 20)}L${p(20, 20 - shoulder)}L${p(10 + dx, 20 - shoulder)}A${g * s} ${g * s} 0 0 1 ${p(10 - dx, 20 - shoulder)}L${p(0, 20 - shoulder)}Z`, shell), { fill: C.steel, angle: -45 });
    out += circle(x + 10 * s, y + 10 * s, 6.35 * s, { fill: C.amber });
  } else {
    out += hatch(path(`M${p(0, 0)}L${p(20, 0)}L${p(20, 7.2)}L${p(16.2, 7.2)}L${p(16.2, 4)}L${p(3.8, 4)}L${p(3.8, 7.2)}L${p(0, 7.2)}Z`, shell), { fill: C.steel });
    out += hatch(rect(x, y + 16 * s, 20 * s, 4 * s, shell), { fill: C.steel, angle: -45 });
    out += rect(x + 4.1 * s, y + 4 * s, 11.8 * s, 12 * s, { fill: C.amber, r: 5 });
  }
  return out;
}

export const bearingChoice = ({ s, n }) => {
  const panel = (x, kind, title, contact, value, axial) =>
    rect(x - 40, 200, 240, 34, { fill: C.fill, stroke: C.soft }) +
    line(x - 52, 234, x + 212, 234, { stroke: C.soft, width: 1.5, dash: "16 5 3 5" }) +
    halfBearing(x, 40, 8, kind) +
    text(x + 80, 272, title, { ...bold, ...mid, size: 22 }) +
    lines(x + 80, 304, [contact, value, axial], { ...mid, size: 20, gap: 29 });
  return (
    panel(100, "ball", "6210", s("Nokta teması", "Point contact"), `C = ${n(37.1)} kN`, s("Eksenel yük: iki yönde", "Axial load: both ways")) +
    panel(460, "roller", "NU 210", s("Çizgi teması", "Line contact"), `C = ${n(73.5)} kN`, s("Eksenel yük: taşımaz", "Axial load: none"))
  );
};

export const pipeSizing = ({ s, n }) => {
  const data = [["DN65", 23100, 2.86], ["DN80", 10300, 2.08], ["DN100", 2800, 1.23], ["DN125", 1000, 0.82]];
  const y0 = 318;
  return (
    text(36, 40, s("Pompanın yıllık elektrik kaybı", "Electricity lost per year"), { ...bold, size: 22 }) +
    text(36, 68, s("40 m³/h su, 200 m boru, yılda 6.000 saat", "40 m³/h of water, 200 m of pipe, 6,000 hours"), { fill: C.mid }) +
    line(36, y0, 690, y0) +
    data
      .map(([name, value, speed], index) => {
        const x = 64 + index * 160;
        const height = (value / 23100) * 192;
        const best = name === "DN100";
        return (
          rect(x, y0 - height, 104, height, { fill: best ? C.green : C.soft, stroke: best ? C.green : C.soft, width: 0 }) +
          text(x + 52, y0 - height - 12, `${n(value)} kWh`, { ...mid, ...bold, fill: best ? C.green : C.ink }) +
          text(x + 52, y0 + 30, name, { ...mid, ...bold, size: 22 }) +
          text(x + 52, y0 + 58, `${n(speed, 2)} m/s`, { ...mid, fill: C.mid })
        );
      })
      .join("")
  );
};

export const boltLoosening = ({ s }) => {
  const hex = (cx, cy, radius, angle) =>
    Array.from({ length: 6 }, (_, index) => {
      const a = ((angle + index * 60) * PI) / 180;
      return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
    });
  const panel = (x, turned, title, cause, color) => {
    const cy = 172;
    const cx = x + 150;
    const turn = (-28 * PI) / 180;
    const direction = turned ? turn : 0;
    const on = (radius, angle) => [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
    const [ax, ay] = on(26, direction);
    const [bx, by] = on(turned ? 72 : 74, direction);
    return (
      rect(x, 40, 300, 262, { fill: C.fill, stroke: C.line, r: 10 }) +
      poly(hex(cx, cy, 84, turned ? 30 - 28 : 30), { fill: C.steel, width: 2.5 }) +
      circle(cx, cy, 47, { fill: C.white }) +
      circle(cx, cy, 40, { stroke: C.soft, width: 1.5 }) +
      line(ax, ay, bx, by, { stroke: color, width: 7, cap: "butt" }) +
      line(cx - 0, cy, cx + 26, cy, { stroke: C.white, width: 0 }) +
      line(cx + 88, cy, cx + 138, cy, { stroke: color, width: 7, cap: "butt" }) +
      (turned ? arc(cx, cy, 108, -2, -40, { stroke: C.red, width: 3.5 }) : "") +
      text(cx, 288, title, { ...mid, ...bold, size: 21, fill: color }) +
      lines(cx, 334, cause, { ...mid, gap: 27 })
    );
  };
  return (
    panel(30, false, s("Çizgi yerinde", "Line still straight"), s(["Somun dönmemiş: yüzeyler", "ezilmiş, ön yük azalmış"], ["Nut has not turned:", "surfaces settled, preload lost"]), C.green) +
    panel(390, true, s("Çizgi kaymış", "Line has shifted"), s(["Somun dönmüş: parçalar", "yana doğru kayıyor"], ["Nut has turned: the parts", "slip sideways"]), C.red)
  );
};

export const boltClasses = ({ s, n }) => {
  const data = [["8.8", 800, 640], ["10.9", 1040, 940], ["12.9", 1220, 1100]];
  const y0 = 330;
  const k = 0.2;
  return (
    text(36, 40, s("En küçük dayanım, MPa (ISO 898-1)", "Minimum strength, MPa (ISO 898-1)"), { ...bold, size: 22 }) +
    rect(36, 62, 18, 18, { fill: C.soft, stroke: C.soft }) + text(62, 78, s("Çekme", "Tensile")) +
    rect(150, 62, 18, 18, { fill: C.green, stroke: C.green }) + text(176, 78, s("Akma", "Yield")) +
    line(36, y0, 690, y0) +
    data
      .map(([name, tensile, yieldStrength], index) => {
        const x = 70 + index * 215;
        return (
          rect(x, y0 - tensile * k, 74, tensile * k, { fill: C.soft, stroke: C.soft, width: 0 }) +
          rect(x + 80, y0 - yieldStrength * k, 74, yieldStrength * k, { fill: C.green, stroke: C.green, width: 0 }) +
          text(x + 37, y0 - tensile * k - 10, n(tensile), { ...mid, ...bold }) +
          text(x + 117, y0 - yieldStrength * k - 10, n(yieldStrength), { ...mid, ...bold, fill: C.green }) +
          text(x + 77, y0 + 40, name, { ...mid, ...bold, size: 28 })
        );
      })
      .join("")
  );
};

/** Joint diagram: bolt and parts as two springs, 40 kN preload, 10 kN outside force, share 0.2. */
export const jointDiagram = ({ s, n }) => {
  const x0 = 78;
  const y0 = 330;
  const kn = 5.6;
  const top = y0 - 40 * kn;
  const bolt = 255; // length of the bolt side in px for 40 kN
  const parts = bolt / 4; // stiffness ratio 4:1 gives a share of 0.2
  const apex = x0 + bolt;
  const shift = (bolt * 2) / 40;
  const xs = apex + shift;
  const yb = y0 - 42 * kn;
  const yp = y0 - 32 * kn;
  return (
    arrow(x0, y0, x0, 44, { width: 2.5 }) +
    arrow(x0, y0, 470, y0, { width: 2.5 }) +
    text(x0 + 14, 58, s("Kuvvet", "Force"), bold) +
    text(470, y0 + 30, s("Uzama ve ezilme", "Stretch and compression"), { anchor: "end", ...bold }) +
    line(x0, y0, xs + 14, y0 - (42 + 14 * (2 / shift)) * kn, { stroke: C.blue, width: 4 }) +
    line(apex, top, apex + parts, y0, { stroke: C.orange, width: 4 }) +
    line(x0, top, apex, top, { stroke: C.soft, width: 1.5, dash: "6 5" }) +
    text(x0 - 10, top + 7, "40", { anchor: "end" }) +
    circle(apex, top, 6, { fill: C.ink }) +
    line(xs, yb, xs, yp, { stroke: C.red, width: 5, cap: "butt" }) +
    text(172, 214, s("cıvata", "bolt"), { fill: C.blue, ...bold, anchor: "end" }) +
    text(402, 296, s("parçalar", "parts"), { fill: C.orange, ...bold }) +
    line(xs + 6, (yb + yp) / 2, 440, 112, { stroke: C.soft, width: 1.5 }) +
    lines(448, 100, [s("Ön yük: 40 kN", "Preload: 40 kN"), s("Dış kuvvet: 10 kN", "Outside force: 10 kN")], { gap: 29, ...bold }) +
    lines(448, 172, [s("Cıvataya binen: +2 kN", "Added to the bolt: +2 kN"), s("Kalan baskı: 32 kN", "Clamp force left: 32 kN")], { gap: 29, fill: C.red, ...bold }) +
    text(448, 242, `Φ = ${n(0.2)}`, { fill: C.mid })
  );
};

export const darcy = ({ s }) => {
  const y = 262;
  const tube = (x, top) =>
    rect(x - 13, top, 26, y - top, { fill: C.blueBg, stroke: C.blueBg, width: 0 }) +
    line(x - 13, 58, x - 13, y, { width: 2.5 }) + line(x + 13, 58, x + 13, y, { width: 2.5 }) +
    line(x - 13, top, x + 13, top, { stroke: C.blue, width: 3 });
  return (
    rect(40, y, 640, 62, { fill: C.blueBg, stroke: C.blueBg, width: 0 }) +
    tube(150, 92) + tube(560, 190) +
    line(40, y, 137, y, { width: 3 }) + line(163, y, 547, y, { width: 3 }) + line(573, y, 680, y, { width: 3 }) +
    line(40, y + 62, 680, y + 62, { width: 3 }) +
    line(163, 92, 640, 92, { stroke: C.soft, dash: "7 5", width: 1.5 }) +
    line(163, 95, 547, 188, { stroke: C.blue, dash: "3 6", width: 2.5 }) +
    dim(620, 92, 620, 190, "", { ticks: false }) + line(573, 190, 640, 190, { stroke: C.soft, dash: "7 5", width: 1.5 }) +
    text(632, 148, "h_{f}", { ...bold, size: 24 }) +
    text(205, 84, s("Basınç hat boyunca düşer", "Pressure falls along the pipe"), { fill: C.mid }) +
    arrow(200, y + 31, 300, y + 31, { stroke: C.blue, width: 4 }) + text(312, y + 38, "v", { ...bold, fill: C.blue, size: 24 }) +
    dim(420, y + 3, 420, y + 59, "", { ticks: false }) + text(432, y + 38, "D", { ...bold, size: 24 }) +
    dim(150, 362, 560, 362, "L", { offset: -8, text: { ...bold, size: 24 } })
  );
};

/** Hexagon head bolt from the side, s pixels per mm. */
function sideBolt(x, y, s, { d, k, e, length, thread, pitch }) {
  const radius = (d / 2) * s;
  const x1 = x + k * s;
  const end = x1 + length * s;
  const start = end - thread * s;
  const chamfer = 1.2 * s;
  let out = rect(x, y - (e / 2) * s, k * s, e * s, { fill: C.steel, width: 2.5, r: 4 });
  out += line(x, y - (e / 4) * s, x1, y - (e / 4) * s, { width: 1.5 }) + line(x, y + (e / 4) * s, x1, y + (e / 4) * s, { width: 1.5 });
  out += poly([[x1, y - radius], [end - chamfer, y - radius], [end, y - radius + chamfer], [end, y + radius - chamfer], [end - chamfer, y + radius], [x1, y + radius]], { fill: C.white, width: 2.5 });
  const depth = 0.61 * pitch * s;
  for (let px = start; px < end - chamfer; px += pitch * s) {
    out += line(px, y - radius, px + (pitch * s) / 2, y + radius, { stroke: C.green, width: 1.8 });
  }
  out += line(start, y - radius + depth, end - chamfer, y - radius + depth, { stroke: C.green, width: 1.2 });
  out += line(start, y + radius - depth, end - chamfer, y + radius - depth, { stroke: C.green, width: 1.2 });
  return { out, x1, start, end };
}

export const din931 = ({ s }) => {
  const scale = 5.6;
  const common = { d: 12, k: 7.5, e: 20.8, length: 65, pitch: 1.75 };
  const a = sideBolt(40, 96, scale, { ...common, thread: 30 });
  const b = sideBolt(40, 292, scale, { ...common, thread: 63 });
  return (
    a.out + b.out +
    dim(a.x1, 178, a.start, 178, s("düz 35 mm", "plain 35 mm"), { dy: 28 }) +
    dim(a.start, 178, a.end, 178, s("diş 30 mm", "thread 30 mm"), { dy: 28 }) +
    lines(486, 80, ["DIN 931 / ISO 4014", s("Yarım diş", "Partial thread"), s("Kesme yükünde", "For shear load")], { gap: 29, ...bold }) +
    lines(486, 276, ["DIN 933 / ISO 4017", s("Tam diş", "Full thread"), s("Kısa boy, dişli delik", "Short, tapped holes")], { gap: 29, ...bold }) +
    text(40, 388, "M12 × 65", { fill: C.mid })
  );
};

export const loadRatings = ({ s }) => {
  const ground = 250;
  const race = (x, dent) =>
    hatch(
      path(
        dent
          ? `M${x} ${ground}L${x + 82} ${ground}Q${x + 135} ${ground + 40} ${x + 188} ${ground}L${x + 270} ${ground}L${x + 270} ${ground + 46}L${x} ${ground + 46}Z`
          : `M${x} ${ground}L${x + 270} ${ground}L${x + 270} ${ground + 46}L${x} ${ground + 46}Z`,
        { width: 2.5 },
      ),
      { fill: C.steel },
    );
  const flake = path(`M205 ${ground}L214 ${ground + 13}L232 ${ground + 9}L244 ${ground + 15}L258 ${ground}Z`, { fill: C.white, width: 2 });
  return (
    race(45, false) + flake +
    circle(150, ground - 76, 74, { fill: C.amber, width: 2.5 }) +
    arc(150, ground - 76, 46, 200, 340, { stroke: C.ink }) +
    arrow(150, 40, 150, 92, { stroke: C.red, width: 4 }) + text(164, 62, "P", { ...bold, fill: C.red, size: 24 }) +
    race(405, true) +
    circle(540, ground - 55, 74, { fill: C.amber, width: 2.5 }) +
    arrow(540, 40, 540, 112, { stroke: C.red, width: 6, head: 17 }) + text(558, 62, "P_{0}", { ...bold, fill: C.red, size: 24 }) +
    text(180, 332, s("C: dönerken ömür", "C: life while turning"), { ...mid, ...bold, size: 22 }) +
    text(180, 362, s("Yüzey yorulur ve pullanır", "Surface tires and flakes"), mid) +
    text(540, 332, s("C_{0}: dururken iz", "C_{0}: dent at rest"), { ...mid, ...bold, size: 22 }) +
    text(540, 362, s("İz, bilya çapının 10.000'de biri", "Dent: 1/10,000 of the ball"), mid)
  );
};

export const gearModule = ({ s }) => {
  const m = 54;
  const teeth = 30;
  const cx = 300;
  const cy = 170 + (m * teeth) / 2;
  const pitch = (m * teeth) / 2;
  const ring = (radius, from, to, options) =>
    curve(Array.from({ length: 41 }, (_, i) => {
      const a = ((from + ((to - from) * i) / 40) * PI) / 180;
      return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)];
    }), options);
  const step = 360 / teeth;
  const px = (radius, deg) => [cx + radius * Math.cos((deg * PI) / 180), cy + radius * Math.sin((deg * PI) / 180)];
  const outline = gearPoints(cx, cy, m, teeth, -PI / 2);
  const [p1x, p1y] = px(pitch, -90 - step);
  const [p2x, p2y] = px(pitch, -90);
  const label = (y, value, color) => text(556, y, value, { fill: color, ...bold });
  return (
    `<defs><clipPath id="c"><rect x="24" y="40" width="516" height="330"/></clipPath></defs><g clip-path="url(#c)">` +
    poly(outline, { fill: C.steel, width: 3 }) +
    ring(pitch + m, -115, -65, { stroke: C.soft, width: 2, dash: "8 6" }) +
    ring(pitch, -115, -65, { stroke: C.green, width: 3, dash: "14 5 3 5" }) +
    ring(pitch - 1.25 * m, -115, -65, { stroke: C.soft, width: 2, dash: "8 6" }) +
    "</g>" +
    label(134, s("diş üstü", "tip circle"), C.mid) + label(192, s("bölüm dairesi", "pitch circle"), C.green) + label(262, s("diş dibi", "root circle"), C.mid) +
    dim(492, 128, 492, 180, "m", { ticks: false, dx: 24, dy: 7, text: { ...bold, size: 22 }, halo: true }) +
    dim(492, 182, 492, 248, `1${s(",", ".")}25·m`, { ticks: false, dx: -44, dy: 10, text: { ...bold, size: 20 }, halo: true }) +
    line(p1x, p1y, p1x - 6, 70, { stroke: C.mid, width: 1.5 }) + line(p2x, p2y, p2x, 70, { stroke: C.mid, width: 1.5 }) +
    dim(p1x - 5, 78, p2x, 78, "p = π·m", { ticks: false, offset: -12, text: { ...bold, size: 22 } }) +
    text(300, 346, s("Dişler tam oranlı: z = 30, 20°", "True shape: z = 30, 20°"), { ...mid, fill: C.mid, halo: true })
  );
};

export const gearLife = ({ s, n }) => {
  const x0 = 84;
  const y0 = 322;
  const w = 560;
  const h = 250;
  const X = (load) => x0 + ((load - 1) / 0.5) * w;
  const Y = (life) => y0 - life * h;
  const points = Array.from({ length: 51 }, (_, i) => 1 + i / 100).map((load) => [X(load), Y(load ** -6.61)]);
  const marks = [[1.1, 53], [1.2, 30], [1.25, 23], [1.5, 7]];
  return (
    [0, 0.25, 0.5, 0.75, 1].map((v) => line(x0, Y(v), x0 + w, Y(v), { stroke: C.line, width: 1 }) + text(x0 - 10, Y(v) + 7, s(`%${v * 100}`, `${v * 100}%`), { anchor: "end", fill: C.mid })).join("") +
    curve(points, { stroke: C.green, width: 5 }) +
    marks.map(([load, value], i) => circle(X(load), Y(load ** -6.61), 8, { fill: C.orange, stroke: C.white, width: 2.5 }) + text(X(load) + (i === 3 ? -4 : 14), Y(load ** -6.61) - 14, s(`%${value}`, `${value}%`), { ...bold, size: 22, fill: C.orange, anchor: i === 3 ? "end" : "start" })).join("") +
    line(x0, y0, x0 + w, y0) +
    [1, 1.1, 1.2, 1.3, 1.4, 1.5].map((load) => text(X(load), y0 + 28, load === 1 ? "0" : s(`+%${Math.round((load - 1) * 100)}`, `+${Math.round((load - 1) * 100)}%`), { ...mid, fill: C.mid })).join("") +
    text(x0 + w / 2, y0 + 62, s("Hesaba katılmayan ek yük", "Extra load left out of the calculation"), { ...mid, ...bold }) +
    text(x0, 40, s("Dişli yüzeyinin kalan ömrü", "Surface life left"), { ...bold, size: 22 })
  );
};

export const gearRatio = ({ s, n }) => {
  const m = 7;
  const z1 = 20;
  const z2 = 40;
  const cy = 176;
  const c1 = 150;
  const c2 = c1 + (m * (z1 + z2)) / 2;
  return (
    poly(gearPoints(c1, cy, m, z1, 0, { backlash: 0.06 }), { fill: C.greenBg, width: 2 }) +
    poly(gearPoints(c2, cy, m, z2, PI + PI / z2, { backlash: 0.06 }), { fill: C.blueBg, width: 2 }) +
    circle(c1, cy, (m * z1) / 2, { stroke: C.green, width: 1.5, dash: "10 4 3 4" }) +
    circle(c2, cy, (m * z2) / 2, { stroke: C.blue, width: 1.5, dash: "10 4 3 4" }) +
    circle(c1, cy, 14, { fill: C.white }) + circle(c2, cy, 22, { fill: C.white }) +
    arc(c1, cy, 40, 200, 330, { stroke: C.green }) + arc(c2, cy, 76, 330, 200, { stroke: C.blue }) +
    text(c1, 276, "z_{1} = 20", { ...mid, ...bold, size: 22, fill: C.green }) +
    lines(c1, 306, [`${n(1450)} ${s("d/dak", "rpm")}`, "50 N·m"], { ...mid, gap: 27 }) +
    text(c2, 352, "z_{2} = 40", { ...mid, ...bold, size: 22, fill: C.blue }) +
    text(c2, 382, `725 ${s("d/dak", "rpm")}, 98 N·m`, mid) +
    text(618, 162, "i = 40 / 20", { ...mid, ...bold, size: 24 }) + text(618, 196, "= 2", { ...mid, ...bold, size: 24 }) +
    text(618, 236, s("devir yarıya", "half the speed"), { ...mid, fill: C.mid }) + text(618, 262, s("tork iki kata", "twice the torque"), { ...mid, fill: C.mid })
  );
};

export const spurHelical = ({ s }) => {
  const R = 104;
  const width = 128;
  const cy = 172;
  const gear = (x, beta) => {
    const teeth = 26;
    let out = rect(x - 54, cy - 22, width + 108, 44, { fill: C.fill }) + rect(x, cy - R, width, 2 * R, { fill: C.steel, width: 2.5 });
    const twist = (Math.tan((beta * PI) / 180) * width) / R;
    for (let i = -teeth; i <= teeth; i += 1) {
      const a0 = (i * 2 * PI) / teeth;
      const pts = Array.from({ length: 13 }, (_, k) => [x + (width * k) / 12, a0 + (twist * k) / 12]).filter(([, a]) => Math.abs(a) <= PI / 2);
      if (pts.length > 1) out += curve(pts.map(([px, a]) => [px, cy + R * Math.sin(a)]), { stroke: i === 0 ? C.orange : C.mid, width: i === 0 ? 7 : 2, cap: "butt" });
    }
    return out;
  };
  return (
    gear(108, 0) + gear(470, 20) +
    arrow(470 + width + 54, cy, 470 + width + 112, cy, { stroke: C.red, width: 5, head: 17 }) +
    text(470 + width + 84, cy - 22, "F_{a}", { ...bold, ...mid, fill: C.red, size: 24 }) +
    text(172, 316, s("Düz dişli", "Spur gear"), { ...mid, ...bold, size: 22 }) +
    lines(172, 346, [s("Diş bir anda kavrar", "Teeth engage at once"), s("Eksenel kuvvet yok", "No axial force")], { ...mid, gap: 27 }) +
    text(534, 316, s("Helisel dişli", "Helical gear"), { ...mid, ...bold, size: 22 }) +
    lines(534, 346, [s("Diş kademeli kavrar", "Teeth engage gradually"), "F_{a} = F_{t} · tan β"], { ...mid, gap: 27 })
  );
};

export const involute = ({ s }) => {
  const cx = 190;
  const cy = 262;
  const rb = 104;
  // The string starts at the right end of the base circle and unwinds counter-clockwise on the page.
  const at = (phi) => [cx + rb * (Math.cos(phi) + phi * Math.sin(phi)), cy - rb * (Math.sin(phi) - phi * Math.cos(phi))];
  const tangent = (phi) => [cx + rb * Math.cos(phi), cy - rb * Math.sin(phi)];
  const points = Array.from({ length: 80 }, (_, i) => at((i / 79) * 2.05));
  const strings = [0.55, 1.05, 1.55, 2.0];
  const last = strings[strings.length - 1];
  return (
    circle(cx, cy, rb, { fill: C.fill, width: 3 }) + circle(cx, cy, 4, { fill: C.ink }) +
    strings.map((phi) => { const [ax, ay] = tangent(phi); const [bx, by] = at(phi); return line(ax, ay, bx, by, { stroke: phi === last ? C.orange : C.soft, width: phi === last ? 3.5 : 2 }) + circle(ax, ay, 4, { fill: C.white, stroke: C.mid }) + circle(bx, by, 5, { fill: C.green, stroke: C.green }); }).join("") +
    curve(points, { stroke: C.green, width: 5 }) +
    line(cx, cy, ...tangent(last), { stroke: C.mid, width: 2, dash: "7 5" }) +
    text(cx - 62, cy - 26, "r_{b}", { ...bold, size: 24 }) +
    text(cx, cy + 58, s("temel daire", "base circle"), { ...mid, ...bold }) +
    text(428, 212, s("evolvent", "involute"), { ...bold, fill: C.green, size: 26 }) +
    text(300, 56, s("gergin ip", "tight string"), { ...bold, fill: C.orange, size: 22 }) +
    lines(428, 262, s(["İpin ucu bu eğriyi çizer.", "İp her konumda temel", "daireye teğettir."], ["The end of the string", "draws the curve. The string", "always touches the circle."]), { gap: 28, fill: C.mid })
  );
};

export const spreadsheet = ({ s, n }) => {
  const x = 40;
  const y = 40;
  const cols = [46, 214, 218, 162];
  const rowsData = [
    ["1", s("Kuvvet", "Force"), "25", "kN"],
    ["2", s("Alan", "Area"), "314", "mm²"],
    ["3", s("Gerilme", "Stress"), "=C1/C2", n(0.08, 2)],
    ["4", s("Gerilme", "Stress"), "=C1*1000/C2", `${n(79.6)} MPa`],
  ];
  const starts = cols.map((_, i) => x + cols.slice(0, i).reduce((a, b) => a + b, 0));
  const total = cols.reduce((a, b) => a + b, 0);
  const rowH = 54;
  let out = rect(x, y, total, 38, { fill: C.steel, stroke: C.line, width: 1.5 });
  ["", "B", "C", "D"].forEach((name, i) => { out += text(starts[i] + cols[i] / 2, y + 27, name, { ...mid, fill: C.mid }); });
  rowsData.forEach((row, index) => {
    const top = y + 38 + index * rowH;
    const bg = index === 2 ? C.redBg : index === 3 ? C.greenBg : C.white;
    out += rect(x, top, cols[0], rowH, { fill: C.steel, stroke: C.line, width: 1.5 });
    row.forEach((value, i) => {
      if (i > 0) out += rect(starts[i], top, cols[i], rowH, { fill: bg, stroke: C.line, width: 1.5 });
      const strong = index > 1 && i === 3;
      out += text(i === 0 ? starts[0] + cols[0] / 2 : starts[i] + 14, top + 35, value, { size: 22, anchor: i === 0 ? "middle" : "start", fill: i === 0 ? C.mid : strong ? (index === 2 ? C.red : C.green) : C.ink, bold: strong });
    });
  });
  const cross = y + 38 + 2 * rowH + rowH / 2;
  const right = starts[3] + 124;
  out += line(right, cross - 9, right + 18, cross + 9, { stroke: C.red, width: 4 }) + line(right, cross + 9, right + 18, cross - 9, { stroke: C.red, width: 4 });
  return (
    out +
    text(x, 336, s("Üçüncü satır da düzgün bir sayı gösteriyor,", "Row 3 shows a tidy number too,"), { size: 21 }) +
    text(x, 366, s("ama kN çevrilmediği için 1000 kat küçük.", "but without converting kN it is 1,000 times too small."), { size: 21 })
  );
};

export const hydraulicCylinder = ({ s, n }) => {
  const y = 130;
  const bore = 120; // 50 mm
  const rod = (36 / 50) * bore;
  const wall = 16;
  const x = 60;
  const len = 360;
  const piston = x + 150;
  const cy = y + bore / 2;
  return (
    rect(x, y, piston - x, bore, { fill: C.blueBg, stroke: C.blueBg, width: 0 }) +
    rect(piston + 38, y, x + len - piston - 38, bore, { fill: C.orangeBg, stroke: C.orangeBg, width: 0 }) +
    hatch(rect(x - 20, y - wall, len + 40, wall, {}), {}) + hatch(rect(x - 20, y + bore, len + 40, wall, {}), {}) +
    hatch(rect(x - 20, y, 20, bore, {}), {}) +
    hatch(rect(x + len, y, 20, (bore - rod) / 2, {}), {}) + hatch(rect(x + len, cy + rod / 2, 20, (bore - rod) / 2, {}), {}) +
    rect(piston, y, 38, bore, { fill: C.mid, width: 2.5 }) +
    rect(piston + 38, cy - rod / 2, 420, rod, { fill: C.white, width: 2.5 }) +
    arrow(x + 24, cy - 28, piston - 8, cy - 28, { stroke: C.blue, width: 4 }) + arrow(x + 24, cy + 28, piston - 8, cy + 28, { stroke: C.blue, width: 4 }) +
    arrow(x + len - 10, y + 9, piston + 46, y + 9, { stroke: C.orange, width: 3.5, head: 12 }) + arrow(x + len - 10, y + bore - 9, piston + 46, y + bore - 9, { stroke: C.orange, width: 3.5, head: 12 }) +
    text(x + 62, cy + 8, "D = 50", { ...mid, ...bold }) + text(560, cy + 8, "d = 36", { ...mid, ...bold }) +
    text(40, 64, s("160 bar basınçta", "At 160 bar"), { ...bold, size: 22 }) +
    text(40, 318, s("İtme: tüm piston alanı", "Push: the whole piston"), { ...bold, fill: C.blue, size: 22 }) +
    text(40, 348, `${n(1963)} mm² → ${n(31.4)} kN`, { size: 22 }) +
    text(390, 318, s("Çekme: mil düşülür", "Pull: minus the rod"), { ...bold, fill: C.orange, size: 22 }) +
    text(390, 348, `946 mm² → ${n(15.1)} kN`, { size: 22 })
  );
};
