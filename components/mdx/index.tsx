import type { AnchorHTMLAttributes, HTMLAttributes } from "react";
import Callout from "./Callout";
import Formula from "./Formula";
import StepList from "./StepList";
import Table from "./Table";
import MdxImage from "./Image";
import ToolLink from "./ToolLink";
import Confidence from "./Confidence";
import GuideDiagram, { type GuideDiagramVariant } from "@/components/content/diagrams/GuideDiagram";
import type { Locale } from "@/utils/locale";
import { localePath } from "@/utils/locale-path";

const mergeClassName = (base: string, extra?: string) => (extra ? `${base} ${extra}` : base);

const createAnchor =
  (locale?: Locale) => {
  const LocalizedAnchor = ({ className, href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href?.startsWith("http://") || href?.startsWith("https://");
    const isProtocolRelative = href?.startsWith("//");
    const shouldLocalize = Boolean(locale && href && href.startsWith("/") && !isProtocolRelative);
    const resolvedHref = shouldLocalize && locale ? localePath(locale, href ?? "") : href;
    return (
      <a
        href={resolvedHref}
        className={mergeClassName("text-emerald-700 underline decoration-emerald-300 underline-offset-4 hover:decoration-emerald-700", className)}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        {...props}
      />
    );
  };

  LocalizedAnchor.displayName = "LocalizedAnchor";
  return LocalizedAnchor;
};

const Paragraph = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
  <p className={mergeClassName("text-[15px] leading-relaxed text-slate-700 md:text-base", className)} {...props} />
);

const UnorderedList = ({ className, ...props }: HTMLAttributes<HTMLUListElement>) => (
  <ul className={mergeClassName("list-disc space-y-2 pl-5 text-[15px] text-slate-700 md:text-base", className)} {...props} />
);

const OrderedList = ({ className, ...props }: HTMLAttributes<HTMLOListElement>) => (
  <ol className={mergeClassName("list-decimal space-y-2 pl-5 text-[15px] text-slate-700 md:text-base", className)} {...props} />
);

const ListItem = ({ className, ...props }: HTMLAttributes<HTMLLIElement>) => (
  <li className={mergeClassName("text-[15px] text-slate-700 md:text-base", className)} {...props} />
);

const HeadingTwo = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className={mergeClassName("mt-10 text-2xl font-semibold text-slate-900 md:text-3xl", className)} {...props} />
);

const HeadingThree = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={mergeClassName("mt-8 text-xl font-semibold text-slate-900", className)} {...props} />
);

const HeadingFour = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h4 className={mergeClassName("mt-6 text-lg font-semibold text-slate-900", className)} {...props} />
);

const Blockquote = ({ className, ...props }: HTMLAttributes<HTMLQuoteElement>) => (
  <blockquote
    className={mergeClassName(
      "rounded-2xl border-l-4 border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-600 md:text-base",
      className,
    )}
    {...props}
  />
);

const InlineCode = ({ className, ...props }: HTMLAttributes<HTMLElement>) => {
  const isBlock = className?.includes("language-");
  const baseClass = isBlock
    ? "text-slate-100"
    : "rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800";
  return <code className={mergeClassName(baseClass, className)} {...props} />;
};

/** Text blocks on this site hold calculation steps, not program code, so they read like the rest of the text. */
const Pre = ({ className, ...props }: HTMLAttributes<HTMLPreElement>) => (
  <pre
    className={mergeClassName(
      "whitespace-pre-wrap break-words rounded-r-xl border-l-4 border-slate-300 bg-slate-50 px-4 py-3 font-sans text-base leading-8 text-slate-900 [&>code]:bg-transparent [&>code]:p-0 [&>code]:font-sans [&>code]:text-base [&>code]:text-slate-900",
      className,
    )}
    {...props}
  />
);

export const getMdxComponents = (locale?: Locale) => ({
  Callout,
  Formula,
  StepList,
  Table,
  ToolLink,
  Confidence,
  GuideDiagram: ({ variant }: { variant: GuideDiagramVariant }) => <GuideDiagram variant={variant} locale={locale} />,
  Image: MdxImage,
  img: MdxImage,
  table: Table,
  a: createAnchor(locale),
  p: Paragraph,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  h2: HeadingTwo,
  h3: HeadingThree,
  h4: HeadingFour,
  blockquote: Blockquote,
  code: InlineCode,
  pre: Pre,
});

export const mdxComponents = getMdxComponents();

export default mdxComponents;
