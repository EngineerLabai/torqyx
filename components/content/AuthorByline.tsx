import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  CANONICAL_AUTHOR,
  getAuthorBylinePrefix,
  getAuthorName,
} from "@/config/author";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";

type AuthorBylineProps = {
  locale: Locale;
  publishedDate?: string;
  lastUpdated?: string;
  className?: string;
};

/** Compact canonical author byline linked to the About page, with optional dates. */
export default function AuthorByline({
  locale,
  publishedDate,
  lastUpdated,
  className = "",
}: AuthorBylineProps) {
  const isTurkish = locale === "tr";
  const aboutHref = withLocalePrefix(CANONICAL_AUTHOR.aboutPath, locale);

  return (
    <div
      className={`flex flex-wrap items-center gap-2 text-xs text-slate-600 ${className}`.trim()}
    >
      <div className="flex items-center gap-1.5 font-medium text-slate-800">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>{getAuthorBylinePrefix(locale)}</span>
        <Link
          href={aboutHref}
          className="font-semibold text-slate-900 underline-offset-2 hover:text-brand hover:underline"
        >
          {getAuthorName(locale)}
        </Link>
      </div>
      {publishedDate ? (
        <>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">
            {isTurkish ? `Yayın: ${publishedDate}` : `Published: ${publishedDate}`}
          </span>
        </>
      ) : null}
      {lastUpdated ? (
        <>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">
            {isTurkish ? `Son güncelleme: ${lastUpdated}` : `Updated: ${lastUpdated}`}
          </span>
        </>
      ) : null}
    </div>
  );
}
