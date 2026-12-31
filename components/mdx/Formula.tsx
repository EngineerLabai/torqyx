import type { ReactNode } from "react";

type FormulaProps = {
  label?: string;
  children: ReactNode;
};

export default function Formula({ label, children }: FormulaProps) {
  return (
    <figure className="rounded-r-xl border-l-4 border-emerald-500 bg-slate-50 px-4 py-3">
      {label ? <figcaption className="mb-1 text-sm font-medium text-slate-600">{label}</figcaption> : null}
      <pre className="whitespace-pre-wrap break-words font-sans text-base leading-8 text-slate-900">{children}</pre>
    </figure>
  );
}
