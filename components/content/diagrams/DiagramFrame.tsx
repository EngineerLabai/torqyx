import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import FormulaText from "@/components/tools/FormulaText";
import { formatFormula } from "@/lib/formula-text";
import type { Locale } from "@/utils/locale";

export type DiagramProps = {
  locale: Locale;
};

type DiagramFrameProps = {
  locale: Locale;
  title: string;
  caption: string;
  ariaLabel: string;
  viewBox?: string;
  children: ReactNode;
};

type SvgElement = ReactElement<{ children?: ReactNode; fontSize?: string | number }>;

/** Turkish pages write 0,4 instead of 0.4. Standard (D17.1) and material numbers (1.4301) stay as they are. */
const localizeDecimals = (text: string, locale: Locale) =>
  locale === "tr" ? text.replace(/(^|[^A-Za-z0-9.])(?!\d\.\d{4}(?!\d))(\d+)\.(\d)/g, "$1$2,$3") : text;

/** Prints `K_w` or `(C/P)^3` in a label with a real subscript or superscript. */
function formatLabel(label: SvgElement, locale: Locale): ReactNode {
  const children = Children.toArray(label.props.children);
  if (children.some((child) => isValidElement(child))) return label;

  const size = Number(label.props.fontSize ?? 11);
  const parts = formatFormula(localizeDecimals(children.join(""), locale));
  if (parts.every((part) => typeof part === "string")) {
    return cloneElement(label, undefined, parts.join(""));
  }

  let offset = 0;
  const spans = parts.map((part, index) => {
    const target = typeof part === "string" ? 0 : part.tag === "sub" ? size * 0.25 : size * -0.4;
    const dy = Number((target - offset).toFixed(2));
    offset = target;
    return typeof part === "string" ? (
      <tspan key={index} dy={dy}>
        {part}
      </tspan>
    ) : (
      <tspan key={index} dy={dy} fontSize={size * 0.75}>
        {part.text}
      </tspan>
    );
  });
  return cloneElement(label, undefined, spans);
}

function formatDiagram(node: ReactNode, locale: Locale): ReactNode {
  return Children.map(node, (child) => {
    if (!isValidElement(child)) return child;
    const element = child as SvgElement;
    if (element.type === "text") return formatLabel(element, locale);
    if (element.props.children === undefined) return element;
    return cloneElement(element, undefined, formatDiagram(element.props.children, locale));
  });
}

/**
 * Shared frame for the drawings in the guides. On a phone the drawing keeps a readable size and scrolls sideways.
 */
export default function DiagramFrame({
  locale,
  title,
  caption,
  ariaLabel,
  viewBox = "0 0 640 270",
  children,
}: DiagramFrameProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-3 shadow-sm sm:p-4">
      <div className="mb-2 text-xs font-semibold text-slate-700">
        <FormulaText text={title} prose />
      </div>
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-2">
        <svg
          viewBox={viewBox}
          role="img"
          aria-label={ariaLabel}
          className="h-auto w-full min-w-[560px] select-none font-sans sm:min-w-0"
        >
          {formatDiagram(children, locale)}
        </svg>
      </div>
      <p className="mt-1.5 text-[11px] text-slate-500 sm:hidden">
        {locale === "tr" ? "Şemayı yana kaydırarak tamamını görebilirsiniz." : "Swipe sideways to see the whole drawing."}
      </p>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-600">
        <FormulaText text={caption} prose />
      </figcaption>
    </figure>
  );
}
