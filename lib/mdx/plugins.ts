import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import type { serialize } from "next-mdx-remote/serialize";
import rehypeFormulaText from "@/lib/mdx/rehype-formula-text";
import remarkBlockFormula from "@/lib/mdx/remark-block-formula";

type SerializeOptions = NonNullable<Parameters<typeof serialize>[1]>;

/** Shared by page MDX and tool documentation so that both compile the same way. */
export const mdxSerializeOptions: SerializeOptions = {
  // The library's default (`true`) silently drops props such as `steps={[...]}` and `references={[...]}`,
  // which left step lists and source lists empty. All MDX here is our own, and dangerous calls stay blocked.
  blockJS: false,
  mdxOptions: {
    remarkPlugins: [remarkGfm, remarkMath, remarkBlockFormula],
    // `strict: false`: units and Turkish letters inside formulas are intentional, not worth a warning each.
    rehypePlugins: [rehypeSlug, [rehypeKatex, { strict: false }], rehypeFormulaText],
  },
};
