// Small SVG drawing kit for the article figures. No dependencies.
export const W = 720;
export const H = 405;
export const C = {
  ink: "#0f172a", mid: "#475569", soft: "#94a3b8", line: "#cbd5e1", fill: "#f1f5f9", steel: "#dbe4ee",
  green: "#047857", greenBg: "#d1fae5", orange: "#c2410c", orangeBg: "#ffedd5", amber: "#f59e0b",
  blue: "#1d4ed8", blueBg: "#dbeafe", red: "#b91c1c", redBg: "#fee2e2", white: "#ffffff",
};

const r = (value) => Math.round(value * 100) / 100;
const esc = (value) => String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function attrs(object) {
  return Object.entries(object)
    .filter(([, value]) => value !== undefined && value !== null)
    .map(([key, value]) => ` ${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}="${typeof value === "number" ? r(value) : esc(value)}"`)
    .join("");
}

const stroke = (options = {}) => ({
  fill: options.fill ?? "none",
  stroke: options.stroke ?? C.ink,
  strokeWidth: options.width ?? 2,
  strokeDasharray: options.dash,
  strokeLinejoin: "round",
  strokeLinecap: options.cap ?? "round",
  opacity: options.opacity,
});

export const line = (x1, y1, x2, y2, options) => `<line${attrs({ x1, y1, x2, y2, ...stroke(options) })}/>`;
export const rect = (x, y, width, height, options = {}) => `<rect${attrs({ x, y, width, height, rx: options.r, ...stroke(options) })}/>`;
export const circle = (cx, cy, radius, options) => `<circle${attrs({ cx, cy, r: radius, ...stroke(options) })}/>`;
export const path = (d, options) => `<path${attrs({ d, ...stroke(options) })}/>`;
export const poly = (points, options = {}) =>
  path(`M${points.map(([x, y]) => `${r(x)} ${r(y)}`).join("L")}${options.open ? "" : "Z"}`, options);
export const curve = (points, options) => poly(points, { ...options, open: true });
export const group = (content, transform) => `<g transform="${transform}">${content}</g>`;

/** Text with _{sub} and ^{sup} parts. */
export function text(x, y, value, options = {}) {
  const size = options.size ?? 20;
  let shift = 0;
  const body = String(value)
    .split(/([_^]\{[^}]*\})/)
    .filter(Boolean)
    .map((part) => {
      const match = /^([_^])\{([^}]*)\}$/.exec(part);
      const target = match ? (match[1] === "_" ? size * 0.22 : -size * 0.36) : 0;
      const dy = target - shift;
      shift = target;
      const extra = `${dy ? ` dy="${r(dy)}"` : ""}${match ? ` font-size="${r(size * 0.72)}"` : ""}`;
      return `<tspan${extra}>${esc(match ? match[2] : part)}</tspan>`;
    })
    .join("");
  return `<text${attrs({
    x, y, fill: options.fill ?? C.ink, fontSize: size, fontWeight: options.bold ? 700 : options.weight ?? 500,
    textAnchor: options.anchor ?? "start", transform: options.rotate ? `rotate(${options.rotate} ${r(x)} ${r(y)})` : undefined,
    stroke: options.halo ? C.white : undefined, strokeWidth: options.halo ? 5 : undefined, paintOrder: options.halo ? "stroke" : undefined,
    strokeLinejoin: options.halo ? "round" : undefined,
  })}>${body}</text>`;
}

/** Several lines of text below each other. */
export const lines = (x, y, values, options = {}) =>
  values.map((value, index) => text(x, y + index * (options.gap ?? (options.size ?? 20) * 1.3), value, options)).join("");

function head(x, y, angle, size, color) {
  const a = angle + Math.PI;
  const p = (t, s) => [x + Math.cos(a + t) * s, y + Math.sin(a + t) * s];
  return poly([[x, y], p(0.38, size), p(-0.38, size)], { fill: color, stroke: color, width: 1 });
}

export function arrow(x1, y1, x2, y2, options = {}) {
  const color = options.stroke ?? C.ink;
  const size = options.head ?? 13;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const cut = size * 0.7;
  const [ax, ay] = options.both ? [x1 + Math.cos(angle) * cut, y1 + Math.sin(angle) * cut] : [x1, y1];
  return (
    line(ax, ay, x2 - Math.cos(angle) * cut, y2 - Math.sin(angle) * cut, { width: 3, cap: "butt", ...options, stroke: color }) +
    head(x2, y2, angle, size, color) +
    (options.both ? head(x1, y1, angle + Math.PI, size, color) : "")
  );
}

/** Arc arrow around (cx, cy); angles in degrees, clockwise positive (screen coordinates). */
export function arc(cx, cy, radius, from, to, options = {}) {
  const color = options.stroke ?? C.ink;
  const size = options.head ?? 13;
  const rad = (deg) => (deg * Math.PI) / 180;
  const sign = Math.sign(to - from);
  const end = to - sign * ((size * 0.7) / radius) * (180 / Math.PI);
  const p = (deg) => [cx + radius * Math.cos(rad(deg)), cy + radius * Math.sin(rad(deg))];
  const [x1, y1] = p(from);
  const [x2, y2] = p(options.plain ? to : end);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  const [hx, hy] = p(to);
  return (
    path(`M${r(x1)} ${r(y1)}A${r(radius)} ${r(radius)} 0 ${large} ${sign > 0 ? 1 : 0} ${r(x2)} ${r(y2)}`, { width: 3, cap: "butt", ...options, stroke: color, fill: "none" }) +
    (options.plain ? "" : head(hx, hy, rad(to) + (sign * Math.PI) / 2 - (sign * size * 0.35) / radius, size, color))
  );
}

/** Dimension line with end ticks and a label. */
export function dim(x1, y1, x2, y2, label, options = {}) {
  const color = options.stroke ?? C.mid;
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const nx = -Math.sin(angle);
  const ny = Math.cos(angle);
  const tick = (x, y) => line(x - nx * 7, y - ny * 7, x + nx * 7, y + ny * 7, { stroke: color, width: 1.5 });
  const offset = options.offset ?? -10;
  const mx = (x1 + x2) / 2 + nx * -offset * 0 + (options.dx ?? 0);
  const my = (y1 + y2) / 2 + (options.dy ?? offset);
  return (
    arrow(x1, y1, x2, y2, { stroke: color, width: 1.5, head: 9, both: true }) +
    (options.ticks === false ? "" : tick(x1, y1) + tick(x2, y2)) +
    text(mx, my, label, { size: 20, fill: options.color ?? C.ink, anchor: "middle", halo: options.halo, ...options.text })
  );
}

let patternId = 0;
/** Fill with thin diagonal lines, the usual mark for a cut section. */
export function hatch(shape, options = {}) {
  patternId += 1;
  const id = `h${patternId}`;
  const gap = options.gap ?? 9;
  return (
    `<defs><pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${options.angle ?? 45})">` +
    `<rect width="${gap}" height="${gap}" fill="${options.fill ?? C.fill}"/><line x1="0" y1="0" x2="0" y2="${gap}" stroke="${options.stroke ?? C.soft}" stroke-width="1.6"/></pattern></defs>` +
    shape.replace(/fill="[^"]*"/, `fill="url(#${id})"`)
  );
}

export function svg(content) {
  patternId = 0;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="Arial, Helvetica, 'Liberation Sans', sans-serif">` +
    `<rect width="${W}" height="${H}" fill="${C.white}"/>${content}</svg>\n`
  );
}

/** Number in the notation of the page: 1.234,5 in Turkish, 1,234.5 in English. */
export function number(value, locale, digits) {
  const fixed = digits === undefined ? String(value) : Number(value).toFixed(digits);
  const [whole, part] = fixed.split(".");
  const grouped = whole.length > 3 ? whole.replace(/\B(?=(\d{3})+(?!\d))/g, locale === "tr" ? "." : ",") : whole;
  return part ? `${grouped}${locale === "tr" ? "," : "."}${part}` : grouped;
}

/** Outline of an involute spur gear, 20 degree pressure angle, in pixels. */
export function gearPoints(cx, cy, module, teeth, phase = 0, options = {}) {
  const alpha = (20 * Math.PI) / 180;
  const pitch = (module * teeth) / 2;
  const base = pitch * Math.cos(alpha);
  const tip = pitch + module * (options.addendum ?? 1);
  const root = pitch - module * 1.25;
  const inv = (angle) => Math.tan(angle) - angle;
  const half = Math.PI / (2 * teeth) - (options.backlash ?? 0.02) / teeth + inv(alpha);
  const start = Math.max(base, root);
  const flank = [];
  for (let step = 0; step <= 8; step += 1) {
    const radius = start + ((tip - start) * step) / 8;
    flank.push([radius, half - inv(Math.acos(Math.min(1, base / radius)))]);
  }
  const points = [];
  for (let tooth = 0; tooth < teeth; tooth += 1) {
    const centre = phase + (2 * Math.PI * tooth) / teeth;
    const side = [[root, flank[0][1]], ...flank];
    const at = ([radius, angle], sign) => {
      const theta = centre + sign * angle;
      return [cx + radius * Math.cos(theta), cy + radius * Math.sin(theta)];
    };
    points.push(...side.map((point) => at(point, -1)), ...[...side].reverse().map((point) => at(point, 1)));
  }
  return points;
}
