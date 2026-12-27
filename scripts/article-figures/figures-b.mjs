import { C, arc, arrow, circle, curve, hatch, line, lines, path, poly, rect, text } from "./lib.mjs";

const bold = { bold: true };
const mid = { anchor: "middle" };
const PI = Math.PI;

export const standardNames = ({ s }) => {
  const parts = [
    ["DIN", 92, C.blue, [s("Almanya'da yayımlandı", "Published in Germany")]],
    ["EN", 216, C.orange, [s("Avrupa kabul etti", "Adopted in Europe")]],
    ["ISO", 338, C.green, [s("Uluslararası standart", "International standard")]],
    ["4017", 492, C.ink, s(["Tam diş altı", "köşe cıvata"], ["Full-thread", "hex bolt"])],
  ];
  return (
    parts
      .map(([name, x, color, labels], index) => {
        const y = 330 - index * 58;
        return (
          text(x, 100, name, { ...mid, ...bold, size: 58, fill: color }) +
          path(`M${x} 122L${x} ${y - 7}L${x + 22} ${y - 7}`, { stroke: color, width: 2.5 }) +
          lines(x + 32, y, labels, { size: 22, gap: 28 })
        );
      })
      .join("") + text(40, 385, s("Dört yazım, tek teknik içerik", "Different prefixes, same technical content"), { fill: C.mid })
  );
};

export const bearingLife = ({ s, n }) => {
  const x0 = 92;
  const y0 = 322;
  const w = 560;
  const h = 252;
  const X = (load) => x0 + ((load - 0.4) / 1.8) * w;
  const Y = (life) => y0 - (life / 8.2) * h;
  const loads = Array.from({ length: 141 }, (_, i) => 0.5 + (i / 140) * 1.7);
  const marks = [[0.5, 8, s("8 kat ömür", "8 × the life")], [1, 1, s("hesaptaki yük", "calculated load")], [2, 0.125, s("sekizde bir", "one eighth")]];
  return (
    [0, 2, 4, 6, 8].map((v) => line(x0, Y(v), x0 + w, Y(v), { stroke: C.line, width: 1 }) + text(x0 - 12, Y(v) + 7, n(v), { anchor: "end", fill: C.mid })).join("") +
    curve(loads.map((load) => [X(load), Y(load ** -3)]), { stroke: C.green, width: 5 }) +
    line(x0, y0, x0 + w, y0) +
    marks.map(([load, life, label], i) => circle(X(load), Y(life), 8, { fill: C.orange, stroke: C.white, width: 2.5 }) + text(X(load) + (i === 2 ? 0 : 16), Y(life) - (i === 0 ? -8 : 18), label, { ...bold, size: 22, fill: C.orange, halo: true, anchor: i === 2 ? "middle" : "start" })).join("") +
    [[0.5, s("yarısı", "half")], [1, "P"], [1.5, `${n(1.5)}·P`], [2, "2·P"]].map(([load, label]) => text(X(load), y0 + 28, label, { ...mid, fill: C.mid })).join("") +
    text(x0 + w / 2, y0 + 62, s("Rulmana gelen yük", "Load on the bearing"), { ...mid, ...bold }) +
    text(x0, 40, s("Bilyalı rulmanın ömrü (L_{10}, kat)", "Life of a ball bearing (L_{10}, relative)"), { ...bold, size: 22 })
  );
};

export const threadPitch = ({ s, n }) => {
  const k = 78; // px per mm
  const x0 = 62;
  const first = x0 + 0.625 * k; // the first crests of both threads are aligned
  const crest = (pitch, i) => first + i * pitch * k;
  const row = (y, pitch, count, color, fill) => {
    const height = 0.6134 * pitch * k;
    const begin = crest(pitch, -0.5);
    const pts = [[begin, y]];
    for (let i = 0; i < count; i += 1) pts.push([crest(pitch, i), y - height], [crest(pitch, i + 0.5), y]);
    return poly([...pts, [crest(pitch, count - 0.5), y + 26], [begin, y + 26]], { fill, stroke: color, width: 3 });
  };
  const yA = 150;
  const yB = 292;
  return (
    text(x0, 48, `M8 × ${n(1.25)}`, { ...bold, size: 24, fill: C.green }) +
    row(yA, 1.25, 5, C.green, C.greenBg) +
    text(x0, 356, `5/16-18: ${n(1.411)} mm`, { ...bold, size: 24, fill: C.orange }) +
    row(yB, 1.411, 5, C.orange, C.orangeBg) +
    [0, 1, 2, 3, 4]
      .map((i) => {
        const a = crest(1.25, i);
        const b = crest(1.411, i);
        return line(a, yA - 0.6134 * 1.25 * k - 6, a, yB - 0.6134 * 1.411 * k - 16, { stroke: C.soft, width: 1.5, dash: "5 5" }) + (i === 4 ? line(a, 206, b, 206, { stroke: C.red, width: 5, cap: "butt" }) + line(b, 196, b, yB - 0.6134 * 1.411 * k, { stroke: C.soft, width: 1.5, dash: "5 5" }) : "");
      })
      .join("") +
    text(640, 196, `${n(0.64)} mm`, { ...bold, fill: C.red, size: 22, anchor: "middle" }) +
    lines(700, 48, s(["4 turda yarım", "hatve kayar"], ["Half a pitch off", "after 4 turns"]), { anchor: "end", ...bold, fill: C.red, gap: 28 })
  );
};

export const shaftHub = ({ s, n }) => {
  const k = 2.05; // px per mm
  const cy = 160;
  const shaft = 20 * k;
  const hub = 40 * k;
  const keyed = () => {
    const cx = 122;
    const w = 12 * k;
    const h = 8 * k;
    const top = cy - shaft - 3 * k;
    return hatch(circle(cx, cy, hub, { width: 2.5 }), {}) + circle(cx, cy, shaft, { fill: C.white, width: 2.5 }) + rect(cx - w / 2, top, w, h, { fill: C.amber, width: 2.5 });
  };
  const press = () => {
    const cx = 334;
    const arrows = Array.from({ length: 8 }, (_, i) => {
      const a = (i * PI) / 4 + PI / 8;
      return arrow(cx + (shaft + 30) * Math.cos(a), cy + (shaft + 30) * Math.sin(a), cx + (shaft + 3) * Math.cos(a), cy + (shaft + 3) * Math.sin(a), { stroke: C.red, width: 3, head: 11 });
    }).join("");
    return circle(cx, cy, hub, { fill: C.fill, width: 2.5 }) + circle(cx, cy, shaft, { fill: C.white, width: 5, stroke: C.red }) + arrows;
  };
  const flange = () => {
    const cx = 576;
    const bolts = Array.from({ length: 6 }, (_, i) => {
      const a = (i * PI) / 3 + PI / 6;
      return circle(cx + 40 * k * Math.cos(a), cy + 40 * k * Math.sin(a), 8.5 * k, { fill: C.steel, width: 1.5 }) + circle(cx + 40 * k * Math.cos(a), cy + 40 * k * Math.sin(a), 5 * k, { fill: C.amber });
    }).join("");
    return circle(cx, cy, 53 * k, { fill: C.fill, width: 2.5 }) + circle(cx, cy, 40 * k, { stroke: C.soft, width: 1.5, dash: "10 4 3 4" }) + circle(cx, cy, shaft, { fill: C.white, width: 2.5 }) + bolts;
  };
  const label = (x, title, value) => text(x, 316, title, { ...mid, ...bold, size: 22 }) + text(x, 348, value, { ...mid, size: 22, fill: C.green, bold: true });
  return (
    keyed() + press() + flange() +
    label(122, s("Kama", "Key"), "228 N·m") +
    label(334, s("Sıkı geçme H7/s6", "Press fit H7/s6"), `238–${n(1455)} N·m`) +
    label(576, s("Flanş, 6 × M10", "Flange, 6 × M10"), "936 N·m") +
    text(360, 386, s("Mil 40 mm, göbek boyu 50 mm", "40 mm shaft, hub length 50 mm"), { ...mid, fill: C.mid })
  );
};

/** Smooth curve through points (monotone in x). */
function smooth(points, samples = 16) {
  const out = [];
  const slope = points.map((point, i) => {
    if (i === 0 || i === points.length - 1) return 0;
    const a = (point[1] - points[i - 1][1]) / (point[0] - points[i - 1][0]);
    const b = (points[i + 1][1] - point[1]) / (points[i + 1][0] - point[0]);
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  });
  slope[0] = ((points[1][1] - points[0][1]) / (points[1][0] - points[0][0])) * 1.4;
  slope[slope.length - 1] = ((points.at(-1)[1] - points.at(-2)[1]) / (points.at(-1)[0] - points.at(-2)[0])) * 1.05;
  for (let i = 0; i < points.length - 1; i += 1) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const h = x2 - x1;
    for (let j = i === 0 ? 0 : 1; j <= samples; j += 1) {
      const t = j / samples;
      out.push([x1 + h * t, (2 * t ** 3 - 3 * t ** 2 + 1) * y1 + (t ** 3 - 2 * t ** 2 + t) * h * slope[i] + (-2 * t ** 3 + 3 * t ** 2) * y2 + (t ** 3 - t ** 2) * h * slope[i + 1]]);
    }
  }
  return out;
}

export const motorCurve = ({ s, n }) => {
  const x0 = 78;
  const y0 = 326;
  const w = 560;
  const h = 256;
  const X = (speed) => x0 + (speed / 1500) * w;
  const Y = (torque) => y0 - (torque / 162) * h;
  const motor = smooth([[0, 113], [380, 85], [1250, 137], [1460, 49], [1500, 0]], 20);
  const fan = Array.from({ length: 41 }, (_, i) => (1470 * i) / 40).map((speed) => [X(speed), Y(39.2 * (speed / 1460) ** 2)]);
  const mark = (speed, torque, label, dx, dy, anchor) => circle(X(speed), Y(torque), 8, { fill: C.orange, stroke: C.white, width: 2.5 }) + text(X(speed) + dx, Y(torque) + dy, label, { ...bold, anchor, halo: true });
  return (
    [0, 50, 100, 150].map((v) => line(x0, Y(v), x0 + w, Y(v), { stroke: C.line, width: 1 }) + text(x0 - 10, Y(v) + 7, String(v), { anchor: "end", fill: C.mid })).join("") +
    curve(fan, { stroke: C.blue, width: 4 }) +
    curve(motor.map(([speed, torque]) => [X(speed), Y(torque)]), { stroke: C.green, width: 5 }) +
    line(x0, y0, x0 + w, y0) +
    mark(0, 113, s("Kalkış 113", "Starting 113"), 16, -12) + mark(380, 85, s("Çukur 85", "Pull-up 85"), 0, 32, "middle") +
    mark(1250, 137, s("Devrilme 137", "Breakdown 137"), 0, -16, "middle") + mark(1460, 49, s("Anma 49", "Rated 49"), -18, -8, "end") +
    text(X(760), Y(17) + 0, s("fan", "fan"), { ...bold, fill: C.blue }) +
    [0, 500, 1000, 1500].map((v) => text(X(v), y0 + 28, n(v), { ...mid, fill: C.mid })).join("") +
    text(x0 + w / 2, y0 + 62, s("Devir (d/dak)", "Speed (rpm)"), { ...mid, ...bold }) +
    text(x0, 40, s("Tork (N·m), 7,5 kW motor", "Torque (N·m), 7.5 kW motor"), { ...bold, size: 22 })
  );
};

export const safetyFactor = ({ s, n }) => {
  const x0 = 214;
  const unit = 80;
  const data = [[s("Akma", "Yield"), 5.4, C.soft], [s("Yorulma", "Fatigue"), 2.4, C.orange], [s("Burkulma", "Buckling"), 2.3, C.red]];
  return (
    text(36, 44, s("Aynı çubuk, üç farklı güvenlik katsayısı", "One bar, three safety factors"), { ...bold, size: 22 }) +
    text(36, 74, s("20 mm çap, 600 mm boy, S355, 20 kN", "20 mm diameter, 600 mm long, S355, 20 kN"), { fill: C.mid }) +
    data.map(([name, value, color], i) => {
      const y = 112 + i * 66;
      return text(x0 - 18, y + 31, name, { anchor: "end", ...bold, size: 22 }) + rect(x0, y, value * unit, 46, { fill: color, stroke: color, width: 0 }) + text(x0 + value * unit + 14, y + 32, n(value, 1), { ...bold, size: 26, fill: color === C.soft ? C.ink : color });
    }).join("") +
    line(x0, 100, x0, 316, { width: 2.5 }) + line(x0 + unit, 100, x0 + unit, 316, { stroke: C.ink, width: 2, dash: "7 5" }) +
    text(x0 + unit, 342, s("S = 1 sınır", "S = 1 limit"), { ...mid, ...bold }) +
    text(36, 382, s("Geçerli olan en küçüğüdür: 2,3", "The smallest one counts: 2.3"), { ...bold, size: 22, fill: C.red })
  );
};

export const zincLife = ({ s, n }) => {
  const x0 = 178;
  const w = 500;
  const X = (years) => x0 + (Math.log10(years) / 2) * w;
  const rows = [
    [s("Kuru iç mekân", "Dry indoor"), [11.4, 100], [71, 100]],
    [s("Şehir", "Town"), [3.8, 11.4], [23.8, 71]],
    [s("Kıyı, sanayi", "Coast, industry"), [1.9, 3.8], [11.9, 23.8]],
    [s("Deniz kenarı", "Sea front"), [1, 1.9], [6, 11.9]],
  ];
  return (
    text(24, 38, s("Çinko kaplamanın ömrü (yıl)", "Life of the zinc coating (years)"), { ...bold, size: 22 }) +
    rect(24, 54, 18, 18, { fill: C.orange, stroke: C.orange }) + text(50, 70, s("elektrolitik, 8 µm", "electroplated, 8 µm")) +
    rect(262, 54, 18, 18, { fill: C.green, stroke: C.green }) + text(288, 70, s("sıcak daldırma, 50 µm", "hot-dip, 50 µm")) +
    [1, 2, 5, 10, 20, 50, 100].map((v) => line(X(v), 92, X(v), 356, { stroke: C.line, width: 1.2 }) + text(X(v), 382, v === 100 ? "100+" : String(v), { ...mid, fill: C.mid })).join("") +
    rows.map(([name, a, b], i) => {
      const y = 100 + i * 66;
      return text(x0 - 14, y + 33, name, { anchor: "end", bold: true, size: 19 }) + rect(X(a[0]), y, X(a[1]) - X(a[0]), 22, { fill: C.orange, stroke: C.orange, width: 0 }) + rect(X(b[0]), y + 26, X(b[1]) - X(b[0]), 22, { fill: C.green, stroke: C.green, width: 0 });
    }).join("")
  );
};

export const gearboxDrive = ({ s, n }) => {
  const y = 172;
  return (
    line(36, 252, 684, 252, { stroke: C.soft }) +
    rect(40, y - 44, 150, 88, { fill: C.blueBg, r: 10, width: 2.5 }) + [0, 1, 2, 3].map((i) => line(66 + i * 28, y - 44, 66 + i * 28, y + 44, { stroke: C.blue, width: 1.5 })).join("") +
    rect(52, y + 44, 126, 36, { fill: C.fill, width: 1.5 }) +
    rect(190, y - 9, 44, 18, { fill: C.steel }) +
    rect(234, y - 66, 158, 146, { fill: C.greenBg, r: 10, width: 2.5 }) + circle(284, y, 24, { stroke: C.green, width: 2.5 }) + circle(340, y, 32, { stroke: C.green, width: 2.5 }) +
    rect(392, y - 14, 74, 28, { fill: C.steel }) +
    circle(546, y, 74, { fill: C.orangeBg, width: 2.5 }) + circle(546, y, 14, { fill: C.steel }) +
    line(546, y - 80, 700, y - 80, { width: 6 }) + line(546, y + 80, 700, y + 80, { width: 6 }) + path(`M546 ${y - 80}A80 80 0 0 0 546 ${y + 80}`, { width: 6 }) +
    arrow(600, y - 106, 672, y - 106, { stroke: C.orange, width: 4 }) + arc(546, y, 46, 205, 325, { stroke: C.orange }) +
    text(115, 66, s("Motor", "Motor"), { ...mid, ...bold, size: 22 }) + text(313, 66, s("Redüktör", "Gearbox"), { ...mid, ...bold, size: 22 }) + text(520, 66, s("Tambur", "Drum"), { ...mid, ...bold, size: 22 }) +
    lines(115, 300, [`${n(5.5)} kW`, `${n(1450)} ${s("d/dak", "rpm")}`, "36 N·m"], { ...mid, gap: 30, size: 21 }) +
    lines(313, 300, [`i = ${n(31.5)}`, `η = ${n(0.94)}`, `f_{B} ≥ ${n(1.4)}`], { ...mid, gap: 30, size: 21 }) +
    lines(560, 300, [`46 ${s("d/dak", "rpm")}`, s("gereken 800 N·m", "needs 800 N·m"), s("verilen 1.073 N·m", "gets 1,073 N·m")], { ...mid, gap: 30, size: 21 })
  );
};

export const reynolds = ({ s, n }) => {
  const R = 74;
  const pipe = (cy, profile, peak, title, sub, color) => {
    const x0 = 262;
    const mean = 108;
    const pts = Array.from({ length: 121 }, (_, i) => -Math.cos((i * PI) / 120)).map((rho) => [x0 + mean * profile(Math.abs(rho)), cy + rho * R]);
    return (
      rect(210, cy - R, 480, 2 * R, { fill: C.blueBg, stroke: C.blueBg, width: 0 }) +
      line(210, cy - R, 690, cy - R, { width: 4 }) + line(210, cy + R, 690, cy + R, { width: 4 }) +
      poly([[x0, cy - R], ...pts, [x0, cy + R]], { fill: C.white, stroke: color, width: 3 }) +
      [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75].map((rho) => arrow(x0, cy + rho * R, x0 + mean * profile(Math.abs(rho)), cy + rho * R, { stroke: color, width: 2, head: 9 })).join("") +
      line(x0 + mean, cy - R, x0 + mean, cy + R, { stroke: C.mid, width: 2, dash: "6 5" }) +
      text(516, cy + 8, peak, { ...bold, size: 22, fill: color }) +
      text(20, cy - 8, title, { ...bold, size: 22, fill: color }) + text(20, cy + 22, sub, { size: 20 })
    );
  };
  const power = (rho) => 1.2 * Math.max(0, 1 - rho * rho) ** 0.2; // mean over the section is 1
  return (
    pipe(98, (rho) => 2 * (1 - rho * rho), s("en yüksek: 2,0·v", "peak: 2.0·v"), s("Laminer", "Laminar"), "Re < 2300", C.green) +
    pipe(284, power, s("en yüksek: 1,2·v", "peak: 1.2·v"), s("Türbülanslı", "Turbulent"), "Re > 4000", C.orange) +
    text(370, 392, s("kesik çizgi: ortalama hız v", "dashed line: mean velocity v"), { ...mid, fill: C.mid })
  );
};

export const bearingFits = ({ s }) => {
  const y0 = 196;
  const k = 4.1;
  const x0 = 88;
  const data = [["g6", -25, -9], ["h6", -16, 0], ["j6", -5, 11], ["k5", 2, 13], ["k6", 2, 18], ["m6", 9, 25]];
  return (
    rect(x0, y0, 604, 12 * k, { fill: C.orangeBg, stroke: C.orangeBg, width: 0 }) +
    [30, 20, 10, 0, -10, -20, -30].map((v) => line(x0, y0 - v * k, 692, y0 - v * k, { stroke: v === 0 ? C.ink : C.line, width: v === 0 ? 2.5 : 1 }) + text(x0 - 10, y0 - v * k + 7, v > 0 ? `+${v}` : String(v).replace("-", "–"), { anchor: "end", fill: C.mid })).join("") +
    data.map(([name, low, high], i) => {
      const x = x0 + 30 + i * 96;
      const tight = low >= 0;
      return rect(x, y0 - high * k, 56, (high - low) * k, { fill: tight ? C.green : C.soft, stroke: C.white, width: 1.5 }) + text(x + 28, 348, name, { ...mid, ...bold, size: 24, fill: tight ? C.green : C.mid });
    }).join("") +
    text(24, 38, s("40 mm milde tolerans bölgeleri (µm)", "Tolerance zones on a 40 mm shaft (µm)"), { ...bold, size: 22 }) +
    text(680, y0 + 33, s("rulman deliği 0 / –12", "bearing bore 0 / –12"), { fill: C.orange, bold: true, anchor: "end" }) +
    text(x0, 386, s("Yeşil: her zaman sıkı geçer. Gri: boşluk kalabilir.", "Green: always tight. Gray: may be loose."), { fill: C.ink })
  );
};

export const shaftTorsion = ({ s }) => {
  const cx = 186;
  const cy = 200;
  const R = 122;
  const ray = (deg) => {
    const a = (deg * PI) / 180;
    const u = [Math.cos(a), Math.sin(a)];
    const v = [-u[1], u[0]];
    const size = 66;
    return (
      line(cx, cy, cx + u[0] * R, cy + u[1] * R, { stroke: C.mid, width: 2 }) +
      line(cx, cy, cx + u[0] * R + v[0] * size, cy + u[1] * R + v[1] * size, { stroke: C.orange, width: 2 }) +
      [0.25, 0.5, 0.75, 1].map((t) => arrow(cx + u[0] * R * t, cy + u[1] * R * t, cx + (u[0] * R + v[0] * size) * t, cy + (u[1] * R + v[1] * size) * t, { stroke: C.orange, width: 3, head: Math.min(12, 6 + 8 * t) })).join("")
    );
  };
  const x1 = 400;
  const x2 = 640;
  const y = 176;
  const h = 46;
  const twist = Array.from({ length: 31 }, (_, i) => [x1 + ((x2 - x1) * i) / 30, y + h * Math.sin((0.9 * i) / 30)]);
  return (
    circle(cx, cy, R, { fill: C.fill, width: 3 }) + ray(-90) + ray(90) + circle(cx, cy, 5, { fill: C.ink }) +
    text(cx + 11, cy + 7, s("merkezde 0", "0 at center"), { size: 19 }) +
    text(cx, 48, s("yüzeyde en büyük", "highest at the surface"), { ...mid, ...bold, fill: C.orange }) +
    text(cx, 368, "τ = 16·T / (π·d^{3})", { ...mid, ...bold, size: 24 }) +
    rect(x1, y - h, x2 - x1, 2 * h, { fill: C.steel, width: 2.5 }) + `<ellipse cx="${x1}" cy="${y}" rx="14" ry="${h}" fill="${C.fill}" stroke="${C.ink}" stroke-width="2.5"/><ellipse cx="${x2}" cy="${y}" rx="14" ry="${h}" fill="${C.fill}" stroke="${C.ink}" stroke-width="2.5"/>` +
    line(x1, y, x2, y, { stroke: C.soft, width: 2, dash: "7 5" }) + curve(twist, { stroke: C.blue, width: 4 }) +
    arc(x2 - 4, y + h * 0.39, 0.1, 0, 1, { plain: true, width: 0 }) + text(x2 - 34, y + 24, "θ", { ...bold, fill: C.blue, size: 26 }) +
    path(`M${x2 + 2} ${y - h - 26}A44 72 0 0 1 ${x2 + 2} ${y + h + 26}`, { stroke: C.red, width: 3.5 }) + arrow(x2 + 6, y + h + 25, x2 - 6, y + h + 29, { stroke: C.red, width: 3.5 }) +
    path(`M${x1 - 2} ${y + h + 26}A44 72 0 0 1 ${x1 - 2} ${y - h - 26}`, { stroke: C.red, width: 3.5 }) + arrow(x1 - 6, y - h - 25, x1 + 6, y - h - 29, { stroke: C.red, width: 3.5 }) +
    text(x1 - 34, 84, "T", { ...mid, ...bold, fill: C.red, size: 26 }) + text(x2 + 36, 288, "T", { ...mid, ...bold, fill: C.red, size: 26 }) +
    text((x1 + x2) / 2, 330, s("Dönme açısı", "Angle of twist"), { ...mid, ...bold, fill: C.blue }) + text((x1 + x2) / 2, 368, "θ = T·L / (G·J)", { ...mid, ...bold, size: 24 })
  );
};

export const crossPattern = ({ s }) => {
  const cx = 214;
  const cy = 202;
  const R = 122;
  const order = [1, 5, 3, 7, 2, 6, 4, 8]; // position (clockwise) of the bolt tightened first, second, ...
  const at = (position) => {
    const a = ((position - 1) * PI) / 4 - PI / 2;
    return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
  };
  const route = order.map(at);
  return (
    circle(cx, cy, 172, { fill: C.fill, width: 3 }) + circle(cx, cy, R, { stroke: C.soft, width: 1.5, dash: "10 4 3 4" }) + circle(cx, cy, 56, { fill: C.white, width: 3 }) +
    route.slice(0, -1).map(([x, y], i) => { const [x2, y2] = route[i + 1]; const a = Math.atan2(y2 - y, x2 - x); return arrow(x + 30 * Math.cos(a), y + 30 * Math.sin(a), x2 - 30 * Math.cos(a), y2 - 30 * Math.sin(a), { stroke: i < 3 ? C.orange : C.soft, width: i < 3 ? 3 : 1.8, head: i < 3 ? 13 : 10 }); }).join("") +
    order.map((position, index) => { const [x, y] = at(position); return circle(x, y, 27, { fill: index < 4 ? C.orangeBg : C.white, stroke: index < 4 ? C.orange : C.mid, width: 3 }) + text(x, y + 10, String(index + 1), { ...mid, ...bold, size: 28 }); }).join("") +
    text(424, 92, s("Sıkma sırası: çapraz", "Order: across the flange"), { ...bold, size: 23 }) +
    [[30, s("%30", "30%")], [60, s("%60", "60%")], [100, s("%100", "100%")]].map(([value, label], i) => {
      const y = 126 + i * 56;
      return rect(424, y, value * 1.9, 38, { fill: i === 2 ? C.green : C.greenBg, stroke: C.green, width: 1.5 }) + text(424 + value * 1.9 + 12, y + 27, label, { ...bold, size: 22 });
    }).join("") +
    lines(424, 322, s(["Üç kademede sıkın, sonra", "bir tur daha dolaşın."], ["Tighten in three stages,", "then go round once more."]), { gap: 28 })
  );
};

export const torqueShares = ({ s }) => {
  const x = 150;
  const top = 78;
  const headBolt =
    hatch(rect(40, top + 48, 230, 62, { width: 2.5 }), {}) + hatch(rect(40, top + 110, 230, 62, { width: 2.5 }), { angle: -45 }) +
    rect(x - 26, top + 48, 52, 190, { fill: C.greenBg, stroke: C.greenBg, width: 0 }) +
    rect(x - 26, top + 48, 52, 190, { width: 2.5 }) + rect(x - 48, top, 96, 48, { fill: C.steel, width: 2.5, r: 4 }) +
    rect(x - 48, top + 172, 96, 46, { fill: C.steel, width: 2.5 }) + rect(x - 26, top + 172, 52, 66, { fill: C.blueBg, width: 2.5 }) +
    [0, 1, 2, 3, 4].map((i) => line(x - 26, top + 178 + i * 12, x + 26, top + 184 + i * 12, { stroke: C.blue, width: 2 })).join("") +
    line(x - 48, top + 48, x - 28, top + 48, { stroke: C.orange, width: 8, cap: "butt" }) + line(x + 28, top + 48, x + 48, top + 48, { stroke: C.orange, width: 8, cap: "butt" }) +
    arrow(x, top + 120, x, top + 60, { stroke: C.green, width: 4 }) + arrow(x, top + 108, x, top + 164, { stroke: C.green, width: 4 }) +
    path(`M${x - 66} 44A72 18 0 0 1 ${x + 60} 40`, { stroke: C.ink, width: 3.5 }) + arrow(x + 58, 39, x + 72, 50, { stroke: C.ink, width: 3.5 });
  const rows = [[47, C.orange, s("başaltı sürtünmesi", "friction under the head"), top + 48], [39, C.blue, s("diş sürtünmesi", "friction in the thread"), top + 200], [14, C.green, s("cıvatayı geren pay", "stretches the bolt"), top + 128]];
  const order = [rows[0], rows[2], rows[1]];
  return (
    headBolt +
    order.map(([value, color, label], i) => {
      const y = 82 + i * 92;
      return rect(330, y, value * 5.4, 40, { fill: color, stroke: color, width: 0 }) + text(330 + value * 5.4 + 12, y + 30, s(`%${value}`, `${value}%`), { ...bold, size: 27, fill: color }) + text(330, y + 66, label, { size: 21 });
    }).join("") +
    text(330, 48, s("Tork nereye gider? (M12, μ = 0,12)", "Where the torque goes (M12, μ = 0.12)"), { ...bold, size: 20 }) +
    text(330, 372, s("Yalnız yedide biri işe yarar.", "Only one seventh does the work."), { fill: C.mid })
  );
};

export const torquePower = ({ s, n }) => {
  const x0 = 78;
  const y0 = 322;
  const w = 590;
  const h = 246;
  const X = (speed) => x0 + (speed / 3200) * w;
  const Y = (torque) => y0 - (torque / 125) * h;
  const data = [[730, 98.1, 8], [960, 74.6, 6], [1450, 49.4, 4], [2900, 24.7, 2]];
  return (
    [0, 25, 50, 75, 100, 125].map((v) => line(x0, Y(v), x0 + w, Y(v), { stroke: C.line, width: 1 }) + text(x0 - 10, Y(v) + 7, String(v), { anchor: "end", fill: C.mid })).join("") +
    curve(Array.from({ length: 80 }, (_, i) => 575 + (i * 2625) / 79).map((speed) => [X(speed), Y((9550 * 7.5) / speed)]), { stroke: C.green, width: 5 }) +
    line(x0, y0, x0 + w, y0) +
    data.map(([speed, torque, poles]) => line(X(speed), Y(torque), X(speed), y0, { stroke: C.soft, width: 1.5, dash: "5 5" }) + circle(X(speed), Y(torque), 8, { fill: C.orange, stroke: C.white, width: 2.5 }) + text(X(speed) + (speed === 2900 ? 0 : 14), Y(torque) - (speed === 2900 ? 18 : 8), `${n(torque)} N·m, ${poles} ${s("kutup", "poles")}`, { ...bold, anchor: speed === 2900 ? "middle" : "start", size: 20 })).join("") +
    [[730, "730"], [960, "960"], [1450, n(1450)], [2900, n(2900)]].map(([v, label]) => text(X(v) + (v === 730 ? -6 : v === 960 ? 8 : 0), y0 + 28, label, { ...mid, fill: C.mid })).join("") +
    text(x0 + w / 2, y0 + 62, s("Devir (d/dak)", "Speed (rpm)"), { ...mid, ...bold }) +
    text(x0, 40, s("Aynı 7,5 kW, farklı tork (N·m)", "Same 7.5 kW, different torque (N·m)"), { ...bold, size: 22 })
  );
};

/** Open belt or chain around two wheels, distances in mm. */
function drive(x, cy, k, r1, r2, distance, color) {
  const a = Math.asin((r2 - r1) / distance);
  const x2 = x + distance * k;
  const p = (cx, radius, angle) => [cx + radius * k * Math.cos(angle), cy + radius * k * Math.sin(angle)];
  const up = -PI / 2 - a;
  const down = PI / 2 + a;
  const [ax, ay] = p(x, r1, up);
  const [bx, by] = p(x2, r2, up);
  const [cx1, cy1] = p(x, r1, down);
  const [dx, dy] = p(x2, r2, down);
  return (
    line(ax, ay, bx, by, { stroke: color, width: 5 }) + line(cx1, cy1, dx, dy, { stroke: color, width: 5 }) +
    circle(x, cy, r1 * k, { fill: C.steel, stroke: color, width: 4 }) + circle(x2, cy, r2 * k, { fill: C.steel, stroke: color, width: 4 }) +
    circle(x, cy, 6, { fill: C.ink }) + circle(x2, cy, 8, { fill: C.ink })
  );
}

export const chainBelt = ({ s, n }) => {
  const k = 0.43;
  const x = 80;
  const side = (cy, value, label, color, title, sub) => {
    const length = value / 11;
    return (
      arrow(x, cy, x + length, cy, { stroke: C.red, width: 6, head: 18 }) + text(x + length + 10, cy + 8, label, { ...bold, fill: C.red, size: 22 }) +
      text(490, cy - 12, title, { ...bold, size: 22, fill: color }) + text(490, cy + 18, sub, { size: 20 })
    );
  };
  return (
    drive(x, 100, k, 58, 173, 700, C.green) + side(100, 690, "690 N", C.green, s("Zincir 12B", "Chain 12B"), s("19 ve 57 diş", "19 and 57 teeth")) +
    drive(x, 286, k, 62.5, 187.5, 700, C.orange) + side(286, 1160, `${n(1160)} N`, C.orange, s("V kayış SPZ", "V-belt SPZ"), s("125 ve 375 mm", "125 and 375 mm")) +
    text(490, 160, s("Kırmızı: mile", "Red: load on"), { fill: C.red }) + text(490, 186, s("gelen yük", "the shaft"), { fill: C.red }) +
    text(28, 394, s("5,5 kW, 1450 → 480 d/dak, eksenler arası 700 mm", "5.5 kW, 1450 → 480 rpm, shafts 700 mm apart"), { fill: C.mid })
  );
};

