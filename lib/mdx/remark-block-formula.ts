type MdastNode = {
  type: string;
  value?: string;
  position?: { start: { offset?: number } };
  data?: Record<string, unknown>;
  children?: MdastNode[];
};

const fullSize = (source: MdastNode, tex: string): MdastNode => {
  const value = `\\displaystyle ${tex.trim()}`;
  return {
    type: "blockFormula",
    data: { hName: "span", hProperties: { className: ["block-formula"] } },
    children: [{ ...source, value, data: { ...source.data, hChildren: [{ type: "text", value }] } }],
  };
};

/**
 * remark-math treats `$$ ... $$` on a single line as inline math, which gives tiny fractions.
 * Such a formula is drawn at full size here. Formulas separated by `\qquad` become separate parts,
 * so that on a phone the next one moves to a new line instead of breaking in the middle.
 */
export default function remarkBlockFormula() {
  return (tree: MdastNode, file: { value: unknown }) => {
    const source = String(file.value);
    const walk = (node: MdastNode) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        const start = child.position?.start.offset;
        if (child.type === "inlineMath" && start !== undefined && source.startsWith("$$", start)) {
          return (child.value ?? "").split("\\qquad").map((tex) => fullSize(child, tex));
        }
        walk(child);
        return [child];
      });
    };
    walk(tree);
  };
}
