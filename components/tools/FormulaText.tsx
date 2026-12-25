import { Fragment } from "react";
import { formatFormula, formatProse } from "@/lib/formula-text";

type FormulaTextProps = {
  text: string;
  /** Set for a sentence or label that only mentions symbols (`Ön yük F_i`); the rest stays as written. */
  prose?: boolean;
};

/** Prints plain-text notation (`T_out = η * T_in`) with real subscripts, superscripts and symbols. */
export default function FormulaText({ text, prose = false }: FormulaTextProps) {
  const parts = prose ? formatProse(text) : formatFormula(text);
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <Fragment key={index}>{part}</Fragment>
        ) : part.tag === "sub" ? (
          <sub key={index}>{part.text}</sub>
        ) : (
          <sup key={index}>{part.text}</sup>
        ),
      )}
    </>
  );
}
