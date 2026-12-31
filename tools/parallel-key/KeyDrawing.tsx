import { useId } from "react";
import type { Locale } from "@/utils/locale";
import { formatNumber } from "@/utils/number-format";
import type { KeyForm } from "@/lib/parallel-key-strength";
import { getParallelKeyCopy } from "./copy";

type KeyDrawingProps = {
  locale: Locale;
  shaftDiameter: number;
  keyWidth: number;
  keyHeight: number;
  shaftDepth: number;
  keyLength: number;
  loadedLength: number;
  keyForm: KeyForm;
  className?: string;
};

const INK = "#334155";
const RED = "#b91c1c";
const BLUE = "#0369a1";
/** White edge that keeps a label readable where it crosses a line. */
const HALO = { stroke: "#ffffff", strokeWidth: 3, paintOrder: "stroke" } as const;

function Arrow({ x1, y1, x2, y2, color = INK }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (x: number, y: number, direction: number) => {
    const point = (spread: number) =>
      `${(x - direction * 5 * Math.cos(angle) + spread * Math.sin(angle)).toFixed(1)},${(y - direction * 5 * Math.sin(angle) - spread * Math.cos(angle)).toFixed(1)}`;
    return <polygon points={`${x.toFixed(1)},${y.toFixed(1)} ${point(2)} ${point(-2)}`} fill={color} />;
  };
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="1" />
      {head(x1, y1, -1)}
      {head(x2, y2, 1)}
    </g>
  );
}

/** Section and top view of the key, drawn to the scale of the entered shaft. */
export default function KeyDrawing(props: KeyDrawingProps) {
  const { locale, shaftDiameter, keyWidth, keyHeight, shaftDepth, keyLength, loadedLength, keyForm } = props;
  const copy = getParallelKeyCopy(locale).drawing;
  const hatchId = useId();
  const show = (value: number) => formatNumber(value, locale, { maximumFractionDigits: 1 });
  const flank = keyHeight - shaftDepth;

  // Section: the shaft is always drawn with the same radius.
  const radius = 118;
  const scale = radius / (shaftDiameter / 2);
  const centerX = 160;
  const surfaceY = 86;
  const width = keyWidth * scale;
  const left = centerX - width / 2;
  const right = centerX + width / 2;
  const top = surfaceY - flank * scale;
  const bottom = surfaceY + shaftDepth * scale;
  const clearance = Math.max(2.5, 0.3 * scale);
  // Where the shaft surface meets the flank of the key.
  const drop = radius - Math.sqrt(Math.max(0, radius * radius - (width / 2) * (width / 2)));

  // Top view: the whole key is always 250 wide.
  const viewLeft = 35;
  const viewWidth = 250;
  const viewScale = viewWidth / keyLength;
  const viewHeight = Math.min(56, Math.max(16, keyWidth * viewScale));
  const viewTop = 262;
  const straightLeft = keyForm === "A" ? viewLeft + keyWidth * viewScale * 0.5 : viewLeft;
  const loadedWidth = loadedLength * viewScale;
  const cornerRadius = keyForm === "A" ? Math.min(viewHeight, keyWidth * viewScale) / 2 : 1.5;

  return (
    <svg
      viewBox="0 0 320 350"
      role="img"
      aria-label={copy.label({
        d: show(shaftDiameter),
        b: show(keyWidth),
        h: show(keyHeight),
        t1: show(shaftDepth),
        flank: show(flank),
        length: show(keyLength),
        loaded: show(loadedLength),
      })}
      className={`mx-auto h-auto w-full max-w-[400px] select-none font-sans ${props.className ?? ""}`}
    >
      <defs>
        <pattern id={hatchId} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="7" height="7" fill="#f1f5f9" />
          <line x1="0" y1="0" x2="0" y2="7" stroke="#cbd5e1" strokeWidth="1.2" />
        </pattern>
        <clipPath id={`${hatchId}-section`}>
          <rect x="28" y="24" width="264" height="176" rx="6" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${hatchId}-section)`}>
        <rect x="28" y="24" width="264" height="176" fill={`url(#${hatchId})`} />
        <circle cx={centerX} cy={surfaceY + radius} r={radius} fill="#dbe4ee" stroke={INK} strokeWidth="1.5" />
        <rect
          x={left}
          y={top - clearance}
          width={width}
          height={flank * scale + clearance + drop}
          fill="#ffffff"
          stroke={INK}
          strokeWidth="1"
        />
        <rect x={left} y={top} width={width} height={keyHeight * scale} fill="#fcd9a0" stroke={INK} strokeWidth="1.5" />
        <line x1={left} y1={surfaceY} x2={right} y2={surfaceY} stroke={BLUE} strokeWidth="1.8" strokeDasharray="5 3" />
        <line x1={right} y1={top} x2={right} y2={surfaceY} stroke={RED} strokeWidth="4" />
        <line x1={left} y1={surfaceY} x2={left} y2={bottom} stroke={RED} strokeWidth="4" />
      </g>
      <rect x="28" y="24" width="264" height="176" rx="6" fill="none" stroke="#94a3b8" strokeWidth="1" />

      <g fontSize="12" fill={INK}>
        <text x="38" y="42" fontWeight="600">
          {copy.hub}
        </text>
        <text x={centerX} y="188" textAnchor="middle" fontWeight="600">
          {copy.shaft} d = {show(shaftDiameter)} mm
        </text>

        <Arrow x1={left} y1={14} x2={right} y2={14} />
        <line x1={left} y1={9} x2={left} y2={top - clearance} stroke="#94a3b8" strokeWidth="0.7" />
        <line x1={right} y1={9} x2={right} y2={top - clearance} stroke="#94a3b8" strokeWidth="0.7" />
        <text x={right + 8} y="18" fontWeight="600">
          b = {show(keyWidth)}
        </text>

        <line x1={left - 30} y1={top} x2={left} y2={top} stroke="#94a3b8" strokeWidth="0.7" />
        <line x1={left - 30} y1={bottom} x2={left} y2={bottom} stroke="#94a3b8" strokeWidth="0.7" />
        <Arrow x1={left - 24} y1={top} x2={left - 24} y2={bottom} />
        <text x={left - 30} y={(top + bottom) / 2 + 4} textAnchor="end" fontWeight="600" {...HALO}>
          h = {show(keyHeight)}
        </text>

        <line x1={right} y1={bottom} x2={right + 24} y2={bottom} stroke="#94a3b8" strokeWidth="0.7" />
        <line x1={right} y1={surfaceY} x2={right + 24} y2={surfaceY} stroke="#94a3b8" strokeWidth="0.7" />
        <Arrow x1={right + 18} y1={surfaceY} x2={right + 18} y2={bottom} />
        <text x={right + 25} y={(surfaceY + bottom) / 2 + 4} fontWeight="600" {...HALO}>
          t₁ = {show(shaftDepth)}
        </text>

        <g fill={RED} fontWeight="700">
          <line x1={right + 3} y1={(top + surfaceY) / 2} x2={right + 22} y2="56" stroke={RED} strokeWidth="1" />
          <text x={right + 25} y="50" {...HALO}>
            h − t₁ = {show(flank)}
          </text>
          <text x={right + 25} y="64" fontWeight="500" fontSize="11" {...HALO}>
            {copy.flank}
          </text>
        </g>
      </g>

      <g fontSize="12" fill={INK}>
        <text x="28" y="226" fontWeight="600">
          {copy.topView}
        </text>
        <rect
          x={viewLeft}
          y={viewTop}
          width={viewWidth}
          height={viewHeight}
          rx={cornerRadius}
          fill="#fcd9a0"
          stroke={INK}
          strokeWidth="1.5"
        />
        <rect x={straightLeft} y={viewTop} width={loadedWidth} height="4" fill={RED} />
        <line x1={straightLeft} y1="246" x2={straightLeft} y2={viewTop} stroke={RED} strokeWidth="0.7" />
        <line x1={straightLeft + loadedWidth} y1="246" x2={straightLeft + loadedWidth} y2={viewTop} stroke={RED} strokeWidth="0.7" />
        <Arrow x1={straightLeft} y1={251} x2={straightLeft + loadedWidth} y2={251} color={RED} />
        <text x={straightLeft + loadedWidth / 2} y="245" textAnchor="middle" fontWeight="700" fill={RED}>
          l<tspan dy="3" fontSize="9">tr</tspan>
          <tspan dy="-3"> = {show(loadedLength)} mm</tspan>
        </text>
        <Arrow x1={viewLeft} y1={viewTop + viewHeight + 12} x2={viewLeft + viewWidth} y2={viewTop + viewHeight + 12} />
        <text x={viewLeft + viewWidth / 2} y={viewTop + viewHeight + 28} textAnchor="middle" fontWeight="600">
          L = {show(keyLength)} mm
        </text>
      </g>
    </svg>
  );
}
