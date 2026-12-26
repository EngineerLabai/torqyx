"use client";

import Link from "next/link";
import ToolFavoriteButton from "@/components/tools/ToolFavoriteButtonLazy";
import AccessBadge from "@/components/tools/AccessBadge";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { localePath } from "@/utils/locale-path";
import { getMessages } from "@/utils/messages";
import { toolCatalog } from "@/tools/_shared/catalog";
import { categoryLabels } from "@/src/lib/i18n/categoryLabels";

type ActionCardProps = {
  title: string;
  description: string;
  href: string;
  badge?: string;
  ctaLabel?: string;
  toolId?: string;
};

export default function ActionCard({
  title,
  description,
  href,
  badge,
  ctaLabel = "Detayları Gör",
  toolId,
}: ActionCardProps) {
  const { locale } = useLocale();
  const messages = getMessages(locale);
  const resolvedHref = localePath(locale, href);
  const access = toolId ? toolCatalog.find((tool) => tool.id === toolId)?.access : null;
  const accessLabel = access ? messages.common.access?.[access] : null;
  const categoryMap = categoryLabels(locale);
  const resolvedBadge = badge ? categoryMap[badge] ?? badge : undefined;
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-sm transition hover:border-slate-300 hover:shadow-md">
      <div className="space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="min-w-[60%] flex-1 break-words text-base font-semibold leading-snug text-slate-900">{title}</h3>
          <div className="flex flex-wrap items-center gap-2">
            {access && accessLabel ? <AccessBadge access={access} label={accessLabel} /> : null}
            {resolvedBadge ? (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                {resolvedBadge}
              </span>
            ) : null}
            {toolId ? <ToolFavoriteButton toolId={toolId} toolTitle={title} size="sm" /> : null}
          </div>
        </div>
        <p className="break-words text-sm leading-relaxed text-slate-600">{description}</p>
      </div>
      <div className="mt-4">
        <Link href={resolvedHref} className="btn-cta tap-target block w-full rounded-md text-center text-xs font-semibold">
          {ctaLabel}
        </Link>
      </div>
    </article>
  );
}
