import Link from "next/link";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";
import { authors } from "@/config/authors";
import { ShieldCheck, Award } from "lucide-react";

type EditorialTrustLineProps = {
  locale: Locale;
  publishedDate?: string;
  lastUpdated?: string;
};

/** Links content authorship and editorial verification policy for readers and crawlers (E-E-A-T). */
export default function EditorialTrustLine({ locale, publishedDate, lastUpdated }: EditorialTrustLineProps) {
  const isTurkish = locale === "tr";
  const primaryAuthor = authors[0];
  const authorHref = withLocalePrefix(`/yazar/${primaryAuthor?.slug ?? "torqyx-muhendislik"}`, locale);
  const editorialHref = withLocalePrefix("/editoryal-politika", locale);
  const authorLabel = primaryAuthor
    ? primaryAuthor.name.includes("[DOLDUR")
      ? isTurkish
        ? primaryAuthor.title
        : primaryAuthor.titleEn
      : primaryAuthor.name
    : isTurkish
      ? "TORQYX Mühendislik"
      : "TORQYX Engineering";

  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 bg-slate-50/80 px-3.5 py-2 text-xs text-slate-600">
      <div className="flex items-center gap-1.5 font-medium text-slate-800">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span>{isTurkish ? "Yazar:" : "Author:"}</span>
        <Link href={authorHref} className="font-semibold text-slate-900 underline-offset-2 hover:text-brand hover:underline">
          {authorLabel}
        </Link>
      </div>
      <span className="text-slate-300">|</span>
      <div className="flex items-center gap-1.5">
        <Award className="h-3.5 w-3.5 text-primary-600" />
        <Link
          href={editorialHref}
          className="font-semibold text-primary-700 underline-offset-2 hover:underline"
        >
          {isTurkish ? "Editoryal Politika" : "Editorial Policy"}
        </Link>
      </div>
      {publishedDate && (
        <>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">
            {isTurkish ? `Yayın: ${publishedDate}` : `Published: ${publishedDate}`}
          </span>
        </>
      )}
      {lastUpdated && (
        <>
          <span className="text-slate-300">|</span>
          <span className="text-slate-500">
            {isTurkish ? `Son güncelleme: ${lastUpdated}` : `Updated: ${lastUpdated}`}
          </span>
        </>
      )}
    </div>
  );
}
