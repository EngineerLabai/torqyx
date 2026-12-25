import { formatFormula, formatProse, looksLikeFormula, type FormulaPart } from "@/lib/formula-text";

type HastNode = {
  type: string;
  tagName?: string;
  name?: string | null;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

type Mode = "prose" | "code" | "formula";

const text = (value: string): HastNode => ({ type: "text", value });

const toNodes = (parts: FormulaPart[]): HastNode[] =>
  parts.map((part) =>
    typeof part === "string"
      ? text(part)
      : { type: "element", tagName: part.tag, properties: {}, children: [text(part.text)] },
  );

const isKatex = (node: HastNode) =>
  Array.isArray(node.properties?.className) && node.properties.className.includes("katex");

const modeOf = (node: HastNode, inherited: Mode): Mode => {
  if (node.name === "Formula") return "formula";
  return node.tagName === "code" ? "code" : inherited;
};

const formatValue = (value: string, mode: Mode): HastNode[] => {
  if (mode === "prose") return toNodes(formatProse(value));
  if (mode === "code" && !looksLikeFormula(value)) return [text(value)];
  // `A = ... | B = ...` in a formula block means separate formulas: give each its own line.
  return toNodes(formatFormula(mode === "formula" ? value.trim().replace(/[ \t]+\|[ \t]+/g, "\n") : value));
};

const walk = (node: HastNode, inherited: Mode) => {
  if (!node.children || isKatex(node)) return;
  const mode = modeOf(node, inherited);
  if (node.name === "Formula") {
    // MDX wraps the block's text in <p>, whose dark text color is unreadable on the formula background.
    node.children = node.children.flatMap((child) => (child.tagName === "p" ? child.children ?? [] : [child]));
  }
  node.children = node.children.flatMap((child) => {
    if (child.type === "text") return formatValue(child.value ?? "", mode);
    walk(child, mode);
    return [child];
  });
};

/** Renders plain-text formula notation in MDX (`f_D * v^2`, `Delta P`) as real notation. */
export default function rehypeFormulaText() {
  return (tree: HastNode) => walk(tree, "prose");
}
