import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxSerializeOptions } from "@/lib/mdx/plugins";
import { getMdxComponents } from "./index";
import type { Locale } from "@/utils/locale";

type MDXRendererProps = {
  source: string;
  locale?: Locale;
};

export default function MDXRenderer({ source, locale }: MDXRendererProps) {
  return (
    <MDXRemote
      source={source}
      components={getMdxComponents(locale)}
      options={mdxSerializeOptions}
    />
  );
}
