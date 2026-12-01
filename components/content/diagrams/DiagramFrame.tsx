import type { ReactNode } from "react";
import type { Locale } from "@/utils/locale";

export type DiagramProps = {
  locale: Locale;
};

type DiagramFrameProps = {
  title: string;
  caption: string;
  ariaLabel: string;
  viewBox?: string;
  children: ReactNode;
};

/**
 * Shared accessible responsive SVG frame for engineering guide schematics.
 */
export default function DiagramFrame({
  title,
  caption,
  ariaLabel,
  viewBox = "0 0 640 270",
  children,
}: DiagramFrameProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 p-4 shadow-sm">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-700">
        <span>{title}</span>
        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-medium text-slate-500 ring-1 ring-slate-200">
          SVG
        </span>
      </div>
      <div className="w-full overflow-x-auto rounded-xl border border-slate-200/80 bg-white p-2">
        <svg
          viewBox={viewBox}
          role="img"
          aria-label={ariaLabel}
          className="h-auto w-full min-w-[320px] select-none font-sans"
        >
          {children}
        </svg>
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-600">{caption}</figcaption>
    </figure>
  );
}
