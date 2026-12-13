"use client";

import { useEffect, useMemo, useRef, useState, useCallback, Suspense, type ComponentProps } from "react";
import dynamic from "next/dynamic";
import { usePathname, useSearchParams } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import ToolDocTabs from "@/components/tools/ToolDocTabs";
import ToolActions from "@/components/tools/ToolActions";
import ToolDataActions from "@/components/tools/ToolDataActions";
import ToolTrustPanel from "@/components/tools/ToolTrustPanel";
import ToolMethodNotes from "@/components/tools/ToolMethodNotes";
import AccessBadge from "@/components/tools/AccessBadge";
import ToolBadge from "@/components/tools/ToolBadge";
import InfoTooltip from "@/components/ui/InfoTooltip";
import { useLocale } from "@/components/i18n/LocaleProvider";
import AdvisorPanel from "@/src/components/tools/AdvisorPanel";
import { getAdvisorInsights } from "@/src/lib/advisor/engine";
import { useFeatureGate } from "@/hooks/useFeatureGate";
import { useUnitSystem } from "@/contexts/UnitSystemContext";
import { getToolPdfConverter } from "@/lib/pdf/reportConverters";
import type { ReportData } from "@/lib/pdf/types";
import { formatMessage, getMessages } from "@/utils/messages";
import { resolveLocalizedValue } from "@/utils/locale-values";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildShareUrl, decodeToolState, encodeToolState } from "@/utils/tool-share";
import { warnIfEnglishLabelsInTurkish } from "@/utils/ui-labels";
import { getToolById, type ToolDefinition, type ToolInputDefinition, type ToolInputOption } from "@/tools/registry";
import { getToolMethodNotes } from "@/lib/tool-method-notes";
import { toolCatalog, getToolCopy } from "@/tools/_shared/catalog";
import { categoryLabels } from "@/src/lib/i18n/categoryLabels";
import AdSense from "@/components/ads/AdSense";
import { ADSENSE_PUBLISHER_ID } from "@/config/adsense";
import { isToolAdEligible } from "@/utils/tool-ad-eligibility";

type GenericToolPageProps = {
  toolId: string;
  initialDocs?: ComponentProps<typeof ToolDocTabs>["initialDocs"];
};

const PdfExportButton = dynamic(() => import("@/components/pdf/PdfExportButton"), {
  ssr: false,
});

function buildGenericPdfReportData(
  tool: ToolDefinition<GenericToolInputs, Record<string, unknown>> | null,
  normalizedInputs: Record<string, unknown> | null,
  gatedResults: Record<string, unknown> | null,
  localizedTitle: string,
  unitSystem: "SI" | "Imperial" | "Mixed",
): ReportData | null {
  if (!tool || !normalizedInputs || !gatedResults) return null;
  try {
    const converter = getToolPdfConverter<Record<string, unknown>, Record<string, unknown>>(tool.id);
    return converter(normalizedInputs, gatedResults, tool.id, localizedTitle, unitSystem);
  } catch {
    return null;
  }
}

type ChartModule = typeof import("chart.js");
type ChartInstance = import("chart.js").Chart;

let chartModulePromise: Promise<ChartModule> | null = null;
let chartRegistered = false;

const loadChartModule = async () => {
  chartModulePromise ??= import("chart.js");
  const chartModule = await chartModulePromise;

  if (!chartRegistered) {
    chartModule.Chart.register(
      chartModule.LineController,
      chartModule.LineElement,
      chartModule.PointElement,
      chartModule.LinearScale,
      chartModule.CategoryScale,
      chartModule.Tooltip,
      chartModule.Legend,
      chartModule.BarController,
      chartModule.BarElement,
    );
    chartRegistered = true;
  }

  return chartModule;
};

const getDefaultValues = (inputs: ToolInputDefinition[]) =>
  inputs.reduce<Record<string, string>>((acc, input) => {
    acc[input.key] = String(input.default ?? "");
    return acc;
  }, {});

type GenericToolInputs = Record<string, unknown>;

const formatKey = (value: string) =>
  value
    .replace(/[_-]+/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^./, (char) => char.toUpperCase());

const isPrimitive = (value: unknown) =>
  value === null ||
  value === undefined ||
  typeof value === "string" ||
  typeof value === "number" ||
  typeof value === "boolean";

function GenericToolSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-6 p-6 animate-pulse" role="status">
      <div className="h-8 w-48 rounded-lg bg-slate-200" />
      <div className="h-4 w-96 max-w-full rounded bg-slate-100" />
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="h-64 rounded-2xl border border-slate-200 bg-slate-50" />
        <div className="h-64 rounded-2xl border border-slate-200 bg-slate-50" />
      </div>
    </div>
  );
}

function SearchParamsLoader({
  tool,
  onApplyShared,
}: {
  tool: ToolDefinition<GenericToolInputs, Record<string, unknown>> | null;
  onApplyShared: (normalized: Record<string, string>) => void;
}) {
  const searchParams = useSearchParams();
  const hasHydrated = useRef(false);

  useEffect(() => {
    if (!tool || hasHydrated.current) return;
    const raw = searchParams?.get("input") ?? null;
    const shared = decodeToolState<Record<string, string | number>>(raw);
    if (shared) {
      const defaults = getDefaultValues(tool.inputs);
      const normalized: Record<string, string> = { ...defaults };
      Object.entries(shared).forEach(([key, value]) => {
        normalized[key] = String(value);
      });
      onApplyShared(normalized);
    }
    hasHydrated.current = true;
  }, [searchParams, tool, onApplyShared]);

  return null;
}

export default function GenericToolPage(props: GenericToolPageProps) {
  return (
    <Suspense fallback={<GenericToolSkeleton />}>
      <GenericToolPageContent {...props} />
    </Suspense>
  );
}

function GenericToolPageContent({ toolId, initialDocs }: GenericToolPageProps) {
  const { locale } = useLocale();
  const { system } = useUnitSystem();
  const messages = getMessages(locale);
  const copy = messages.components.genericToolPage;
  const toolPageCopy = messages.components.toolPage;
  const validationCopy = messages.components.toolValidation;
  const calcFailedCopy = copy.calcFailed;
  const common = messages.common;
  const tool = getToolById(toolId) as ToolDefinition<GenericToolInputs, Record<string, unknown>> | null;
  const catalogEntry = tool ? toolCatalog.find((item) => item.id === tool.id) ?? null : null;
  const catalogCopy = catalogEntry ? getToolCopy(catalogEntry, locale) : null;
  const localizedTitle = catalogCopy?.title ?? tool?.title ?? toolId;
  const localizedDescription = catalogCopy?.description ?? tool?.description ?? "";
  const access = catalogEntry?.access ?? "free";
  const status = catalogEntry?.status ?? "verified";
  const validationStandard = catalogEntry?.validationStandard;
  const accessLabel = messages.common.access?.[access] ?? messages.common.access?.free ?? "";
  const [values, setValues] = useState<Record<string, string>>(() => getDefaultValues(tool?.inputs ?? []));
  const chartRef = useRef<ChartInstance | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pathname = usePathname();

  const handleApplyShared = useCallback((normalized: Record<string, string>) => {
    setValues(normalized);
  }, []);

  useEffect(() => {
    if (!tool) return;
    Promise.resolve().then(() => setValues(getDefaultValues(tool.inputs)));
  }, [tool]);

  const { errors, normalizedInputs } = validateInputs(tool?.inputs ?? [], values, validationCopy, locale);

  let results: Record<string, unknown> | null = null;
  let calcError = "";
  if (normalizedInputs && tool) {
    try {
      results = tool.calculate(normalizedInputs, locale);
    } catch {
      results = null;
      calcError = calcFailedCopy;
    }
  }

  const chartConfig = (() => {
    if (!results || !normalizedInputs || !tool?.chartConfig) return null;
    try {
      return tool.chartConfig(results, normalizedInputs, locale);
    } catch {
      return null;
    }
  })();

  const formula = tool ? resolveLocalizedValue(tool.formula, locale) ?? tool.formulaDisplay : "";
  const assumptions = tool ? resolveLocalizedValue(tool.assumptions, locale) : undefined;
  const references = tool ? resolveLocalizedValue(tool.references, locale) : undefined;
  const methodNotes = tool ? getToolMethodNotes(tool.id, locale) : null;
  const categoryLabelMap = categoryLabels(locale);
  const localizedCategories = tool
    ? tool.categories.map((category) => categoryLabelMap[category] ?? category)
    : [];

  const encodedState = useMemo(() => encodeToolState(values), [values]);
  const toolAccessGate = useFeatureGate("tool_access", { toolId: tool?.id });
  const dailyCalculationGate = useFeatureGate("daily_calculations", {
    autoConsume: Boolean(tool && normalizedInputs && results),
    consumeKey: tool && normalizedInputs && results ? `${tool.id}:${encodedState}` : null,
  });
  const dailyLimitReached = !dailyCalculationGate.isLoading && !dailyCalculationGate.hasAccess;
  const gatedResults = dailyLimitReached ? null : results;
  const shareUrl = useMemo(() => {
    if (!pathname) return "";
    return buildShareUrl(pathname, values);
  }, [pathname, values]);
  const reportBase = tool ? withLocalePrefix(`/tools/${tool.id}/report`, locale) : "";
  const reportUrl = encodedState ? `${reportBase}?input=${encodedState}` : reportBase;
  const pdfReportData = buildGenericPdfReportData(
    tool,
    normalizedInputs,
    gatedResults,
    localizedTitle,
    system,
  );

  const showAdvisor = tool?.id === "torque-power";
  const advisorInsights =
    showAdvisor && tool
      ? getAdvisorInsights(tool.id, normalizedInputs, {
          locale,
          reportUrl: gatedResults ? reportUrl : undefined,
        })
      : [];

  useEffect(() => {
    if (!chartConfig || !canvasRef.current) {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
      return;
    }

    const ctx = canvasRef.current.getContext("2d");
    if (!ctx) return;

    let cancelled = false;

    void (async () => {
      const { Chart } = await loadChartModule();
      if (cancelled) return;

      if (chartRef.current) {
        chartRef.current.destroy();
      }

      chartRef.current = new Chart(ctx, {
        type: chartConfig.type ?? "line",
        data: {
          labels: chartConfig.labels,
          datasets: chartConfig.datasets.map((dataset) => ({
            ...dataset,
            data: dataset.data.map((value) => (value === null ? NaN : value)),
          })),
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: true, labels: { boxWidth: 10, boxHeight: 10 } },
          },
          scales: {
            x: {
              title: chartConfig.xLabel ? { display: true, text: chartConfig.xLabel } : undefined,
              ticks: { color: "#64748b", font: { size: 10 } },
              grid: { color: "rgba(148, 163, 184, 0.2)" },
            },
            y: {
              title: chartConfig.yLabel ? { display: true, text: chartConfig.yLabel } : undefined,
              ticks: { color: "#64748b", font: { size: 10 } },
              grid: { color: "rgba(148, 163, 184, 0.2)" },
            },
          },
        },
      });
    })();

    return () => {
      cancelled = true;
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, [chartConfig]);

  useEffect(() => {
    if (!tool) return;
    warnIfEnglishLabelsInTurkish("GenericToolPage", locale, {
      title: localizedTitle,
      categories: tool.categories.map((category) => categoryLabels(locale)[category] ?? category),
    });
  }, [localizedTitle, locale, tool]);

  if (!tool) {
    const notFoundCopy = messages.pages.notFound;
    return (
      <PageShell>
        <section className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-rose-100 bg-rose-50 px-3 py-1 text-[11px] text-rose-700 md:text-xs">
              <span className="font-semibold">404</span>
            </div>
            <h1 className="text-balance text-2xl font-semibold leading-snug text-slate-900 md:text-4xl">
              {notFoundCopy.title}
            </h1>
            <p className="text-[15px] leading-relaxed text-slate-700 md:text-base">
              {notFoundCopy.description}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={withLocalePrefix("/tools", locale)}
                className="rounded-full bg-emerald-600 px-5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                {notFoundCopy.primaryCta}
              </a>
              <a href={withLocalePrefix("/", locale)} className="text-xs font-semibold text-slate-500 hover:text-slate-700">
                {notFoundCopy.secondaryCta}
              </a>
            </div>
          </div>
        </section>
      </PageShell>
    );
  }

  if (!toolAccessGate.isLoading && !toolAccessGate.hasAccess) {
    return (
      <PageShell>
        <section className="rounded-2xl border border-slate-200 bg-white p-5 text-sm text-slate-700 shadow-sm">
          {locale === "tr"
            ? "Bu araç şu anda kullanılamıyor. Lütfen araç kütüphanesinden başka bir hesaplayıcı seçin."
            : "This tool is currently unavailable. Please choose another calculator from the tool library."}
        </section>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <Suspense fallback={null}>
        <SearchParamsLoader tool={tool} onApplyShared={handleApplyShared} />
      </Suspense>
      {isToolAdEligible(tool.id, locale) ? <AdSense publisherId={ADSENSE_PUBLISHER_ID} /> : null}
      <ToolDocTabs slug={tool.id} initialDocs={initialDocs}>
        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {accessLabel ? <AccessBadge access={access} label={accessLabel} /> : null}
            <ToolBadge toolId={tool.id} status={status} standard={validationStandard} locale={locale} />
            {localizedCategories.map((category) => (
              <span
                key={category}
                className="rounded-full bg-slate-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white"
              >
                {category}
              </span>
            ))}
            {tool.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-semibold text-emerald-700"
              >
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-lg font-semibold text-slate-900">{localizedTitle}</h1>
            <InfoTooltip
              label={toolPageCopy.howItWorksLabel}
              content={toolPageCopy.howItWorksDescription}
            />
          </div>
          <p className="mt-2 text-xs text-slate-600">{localizedDescription}</p>
        </section>

        <section className="grid min-w-0 gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{copy.inputs}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {tool.inputs.map((input) => (
                <InputField
                  key={input.key}
                  input={input}
                  value={values[input.key] ?? ""}
                  error={errors[input.key]}
                  onChange={(next) => setValues((prev) => ({ ...prev, [input.key]: next }))}
                  locale={locale}
                />
              ))}
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm">
            <h2 className="mb-3 text-sm font-semibold text-slate-900">{copy.results}</h2>
            {normalizedInputs && gatedResults ? (
              <>
                <div className="space-y-2">
                  {Object.entries(gatedResults)
                    .filter(([, value]) => isPrimitive(value))
                    .map(([key, value]) => (
                    <ResultRow key={key} label={formatKey(key)} value={formatValue(value, locale, common)} />
                  ))}
                </div>
                {pdfReportData ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
                    <PdfExportButton toolId={tool?.id ?? toolId} reportData={pdfReportData} variant="default" size="sm" />
                  </div>
                ) : null}
              </>
            ) : dailyLimitReached ? (
              <p className="text-[11px] text-red-600">
                {locale === "tr"
                  ? "Günlük hesap limiti doldu. Lütfen daha sonra tekrar deneyin."
                  : "Daily calculation limit reached. Please try again later."}
              </p>
            ) : (
              <p className="text-[11px] text-red-600">{calcError || copy.resultEmpty}</p>
            )}
          </div>
        </section>

        {normalizedInputs && gatedResults ? (
          <ToolDataActions
            toolSlug={tool.id}
            toolTitle={localizedTitle}
            inputs={values}
            outputs={gatedResults}
            reportUrl={reportUrl}
          />
        ) : null}

        {showAdvisor ? <AdvisorPanel insights={advisorInsights} /> : null}

        <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm">
          <div className="space-y-2">
            <h2 className="text-sm font-semibold text-slate-900">{copy.actionsTitle}</h2>
            <p className="text-[11px] text-slate-500">{copy.actionsDescription}</p>
          </div>
          <div className="mt-3">
            <ToolActions shareUrl={shareUrl} reportUrl={reportUrl} />
          </div>
        </section>

        <ToolTrustPanel formula={formula} assumptions={assumptions} references={references} />
        {methodNotes ? <ToolMethodNotes notes={methodNotes} /> : null}

        {!dailyLimitReached && chartConfig ? (
          <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 text-xs shadow-sm">
            <h2 className="mb-2 text-sm font-semibold text-slate-900">{copy.chart}</h2>
            <div className="h-64 w-full">
              <canvas ref={canvasRef} role="img" aria-label={copy.chart} className="h-full w-full" />
            </div>
          </section>
        ) : (
          !dailyLimitReached &&
          tool.chartConfig && (
            <section className="min-w-0 rounded-2xl border border-dashed border-slate-200 bg-white p-5 text-xs text-slate-500">
              {copy.chartEmpty}
            </section>
          )
        )}
      </ToolDocTabs>
    </PageShell>
  );
}

function validateInputs(
  inputs: ToolInputDefinition[],
  values: Record<string, string>,
  copy: Record<string, string>,
  locale: "tr" | "en" = "tr",
) {
  const errors: Record<string, string> = {};
  const normalized: Record<string, unknown> = {};

  for (const input of inputs) {
    const localizedLabel = locale === "en" && input.labelEn ? input.labelEn : input.label;
    const label = input.unit ? `${localizedLabel} (${input.unit})` : localizedLabel;
    const rawValue = values[input.key] ?? "";

    if (input.type === "select") {
      if (!String(rawValue).trim()) {
        errors[input.key] = formatMessage(copy.required, { field: label });
        continue;
      }

      const option = findOption(input.options, rawValue);
      if (option === null) {
        errors[input.key] = formatMessage(copy.invalidOption, { field: label });
        continue;
      }

      normalized[input.key] = option;
      continue;
    }

    const parsed = Number(rawValue);
    if (String(rawValue).trim().length === 0) {
      errors[input.key] = formatMessage(copy.required, { field: label });
      continue;
    }

    if (!Number.isFinite(parsed)) {
      errors[input.key] = formatMessage(copy.invalidNumber, { field: label });
      continue;
    }

    if (typeof input.min === "number" && parsed < input.min) {
      errors[input.key] = formatMessage(copy.min, {
        field: label,
        min: input.unit ? `${input.min} ${input.unit}` : input.min,
      });
      continue;
    }

    if (typeof input.max === "number" && parsed > input.max) {
      errors[input.key] = formatMessage(copy.max, {
        field: label,
        max: input.unit ? `${input.max} ${input.unit}` : input.max,
      });
      continue;
    }

    normalized[input.key] = parsed;
  }

  return {
    errors,
    normalizedInputs: Object.keys(errors).length > 0 ? null : (normalized as GenericToolInputs),
  };
}

function findOption(options: ToolInputOption[] | undefined, value: unknown) {
  if (!options || options.length === 0) return null;
  const match = options.find((option) => String(option.value) === String(value));
  return match ? match.value : null;
}

function InputField({
  input,
  value,
  error,
  onChange,
  locale,
}: {
  input: ToolInputDefinition;
  value: string;
  error?: string;
  onChange: (next: string) => void;
  locale: "tr" | "en";
}) {
  const localizedLabel = locale === "en" && input.labelEn ? input.labelEn : input.label;
  const localizedHelp = locale === "en" && input.helpEn ? input.helpEn : input.help;
  const label = input.unit ? `${localizedLabel} (${input.unit})` : localizedLabel;
  const ariaLabel = input.unit ? `${localizedLabel} ${input.unit}` : localizedLabel;

  if (input.type === "select") {
    return (
      <label className="min-w-0 space-y-1">
        <span className="block text-[11px] font-medium text-slate-700">{label}</span>
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
          aria-label={ariaLabel}
        >
          {(input.options ?? []).map((option) => (
            <option key={`${input.key}-${option.value}`} value={String(option.value)}>
              {option.label}
            </option>
          ))}
        </select>
        {localizedHelp ? <span className="text-[10px] text-slate-500">{localizedHelp}</span> : null}
        {error ? <span className="text-[10px] text-red-600">{error}</span> : null}
      </label>
    );
  }

  if (input.type === "slider") {
    const displayValue = value || String(input.min ?? 0);
    return (
      <label className="min-w-0 space-y-1">
        <span className="block text-[11px] font-medium text-slate-700">{label}</span>
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={input.min}
            max={input.max}
            step={input.step ?? 1}
            value={displayValue}
            onChange={(event) => onChange(event.target.value)}
            className="w-full accent-emerald-500"
            aria-label={ariaLabel}
          />
          <span className="min-w-[48px] text-[11px] font-semibold text-slate-700">
            {displayValue}
            {input.unit ? ` ${input.unit}` : ""}
          </span>
        </div>
        {localizedHelp ? <span className="text-[10px] text-slate-500">{localizedHelp}</span> : null}
        {error ? <span className="text-[10px] text-red-600">{error}</span> : null}
      </label>
    );
  }

  return (
    <label className="min-w-0 space-y-1">
      <span className="block text-[11px] font-medium text-slate-700">{label}</span>
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        min={input.min}
        max={input.max}
        step={input.step ?? "any"}
        className="w-full rounded-lg border border-slate-300 px-2 py-1.5 text-xs outline-none focus:border-slate-900 focus:ring-1 focus:ring-slate-900/40"
        aria-label={ariaLabel}
        inputMode={locale === "en" ? "decimal" : "numeric"}
      />
      {localizedHelp ? <span className="text-[10px] text-slate-500">{localizedHelp}</span> : null}
      {error ? <span className="text-[10px] text-red-600">{error}</span> : null}
    </label>
  );
}

function ResultRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-1.5">
      <span className="min-w-0 text-[11px] text-slate-600">{label}</span>
      <span className="min-w-0 break-all text-right font-mono text-[11px] font-semibold text-slate-900">{value}</span>
    </div>
  );
}

function formatValue(value: unknown, locale: "tr" | "en", common: { yes: string; no: string }) {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") {
    return value ? common.yes : common.no;
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return "-";
    return value.toLocaleString(locale === "en" ? "en-US" : "tr-TR", { maximumFractionDigits: 4 });
  }
  return String(value);
}
