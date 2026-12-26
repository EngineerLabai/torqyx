import type { Locale } from "@/utils/locale";
import { isToolAutomatedTested, type ToolStatus } from "@/tools/_shared/catalog";
import { formatToolVersionBadge, getToolVersionInfo } from "@/data/tool-documentation";

type BadgeStatus = ToolStatus | "beta";

type ToolBadgeProps = {
  status: BadgeStatus;
  toolId?: string;
  version?: string;
  verifiedAt?: string;
  hasAutomatedTests?: boolean;
  standard?: string;
  locale?: Locale;
  className?: string;
};

const buildTooltip = (status: BadgeStatus, locale: Locale, standard?: string) => {
  if (locale === "tr") {
    if (status === "experimental") {
      return "Bu araç ön değerlendirme amaçlıdır. Üretim kararlarından önce ek doğrulama yapın.";
    }
    return standard
      ? `İlgili standart: ${standard}. Sonucu kendi projenizin koşullarına göre ayrıca kontrol edin.`
      : "Kullanılan kaynaklar sayfanın altında yazılıdır. Sonucu kendi projenizin koşullarına göre ayrıca kontrol edin.";
  }

  if (status === "experimental") {
    return "This tool is intended for preliminary evaluation. Run an extra verification before production decisions.";
  }
  return standard
    ? `Related standard: ${standard}. Check the result against the conditions of your own project.`
    : "The sources are listed at the bottom of the page. Check the result against the conditions of your own project.";
};

export default function ToolBadge({
  status,
  toolId,
  version,
  verifiedAt,
  hasAutomatedTests,
  standard,
  locale = "tr",
  className = "",
}: ToolBadgeProps) {
  const normalizedStatus: ToolStatus = status === "experimental" ? "experimental" : "verified";
  const toneClass = {
    verified: "border-emerald-200 bg-emerald-50 text-emerald-700",
    experimental: "border-slate-300 bg-slate-100 text-slate-700",
  }[normalizedStatus];

  const versionInfo = getToolVersionInfo(toolId);
  const tested = hasAutomatedTests ?? isToolAutomatedTested(toolId);
  const label =
    normalizedStatus === "experimental"
      ? locale === "tr"
        ? "Deneysel ⚠️"
        : "Experimental ⚠️"
      : formatToolVersionBadge(locale, version ?? versionInfo.version, verifiedAt ?? versionInfo.verifiedAt, tested);
  const tooltip = buildTooltip(normalizedStatus, locale, standard);

  return (
    <span className={`group relative inline-flex ${className}`.trim()}>
      <button
        type="button"
        aria-label={tooltip}
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${toneClass}`.trim()}
      >
        {label}
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute left-1/2 top-[calc(100%+0.45rem)] z-40 hidden w-72 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-3 text-left text-[11px] leading-relaxed text-slate-600 shadow-lg group-hover:block group-focus-within:block"
      >
        {tooltip}
      </span>
    </span>
  );
}
