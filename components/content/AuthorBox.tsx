import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  CANONICAL_AUTHOR,
  getAuthorName,
  getAuthorShortBio,
} from "@/config/author";
import type { Locale } from "@/utils/locale";
import { withLocalePrefix } from "@/utils/locale-path";

type AuthorBoxProps = {
  locale: Locale;
};

/** End-of-article canonical author box linking to the About page. */
export default function AuthorBox({ locale }: AuthorBoxProps) {
  const isTurkish = locale === "tr";
  const aboutHref = withLocalePrefix(CANONICAL_AUTHOR.aboutPath, locale);

  return (
    <aside className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 text-sm text-slate-700">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-semibold text-slate-900">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          <span>{getAuthorName(locale)}</span>
        </div>
        <Link
          href={aboutHref}
          className="text-xs font-semibold text-brand underline-offset-2 hover:underline"
        >
          {isTurkish ? "Hakkımızda" : "About us"}
        </Link>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-slate-600 md:text-sm">
        {getAuthorShortBio(locale)}
      </p>
    </aside>
  );
}
