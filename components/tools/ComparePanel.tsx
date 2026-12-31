"use client";

import type { ComponentType } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { useAnalytics } from "@/hooks/useAnalytics";
import { getMessages } from "@/utils/messages";
import FormulaText from "@/components/tools/FormulaText";
import { buildReportRows, withUnit, type ReportField } from "@/tools/_shared/report";
import type {
  ToolCompareScenario,
  ToolCompareVisualizationProps,
  ToolInputProps,
} from "@/tools/_shared/types";

type ScenarioState<TInput> = {
  id: "a" | "b" | "c";
  title: "A" | "B" | "C";
  label: string;
  input: TInput;
};

type ComparePanelProps<TInput, TResult> = {
  toolId: string;
  initialInput: TInput;
  baseInput?: TInput;
  calculate: (input: TInput) => TResult;
  InputSection: ComponentType<ToolInputProps<TInput>>;
  /** The result lines of the report; the table compares the same values. */
  fields: ReportField<TResult>[];
  CompareVisualizationSection?: ComponentType<ToolCompareVisualizationProps<TInput, TResult>>;
};

const SCENARIO_IDS: Array<ScenarioState<unknown>["id"]> = ["a", "b", "c"];
const SCENARIO_TITLES: Record<ScenarioState<unknown>["id"], ScenarioState<unknown>["title"]> = {
  a: "A",
  b: "B",
  c: "C",
};
const SCENARIO_COLORS: Record<ScenarioState<unknown>["id"], string> = {
  a: "#10b981",
  b: "#0ea5e9",
  c: "#f59e0b",
};
const safeDecode = <TInput,>(value: string | null): TInput | null => {
  if (!value) return null;
  try {
    return JSON.parse(decodeURIComponent(value)) as TInput;
  } catch {
    return null;
  }
};

const safeEncode = <TInput,>(value: TInput) => {
  try {
    return encodeURIComponent(JSON.stringify(value));
  } catch {
    return "";
  }
};

const getError = (result: unknown) => {
  const { error } = (result ?? {}) as { error?: string };
  return error ?? "";
};

export default function ComparePanel<TInput, TResult>({
  toolId,
  initialInput,
  baseInput,
  calculate,
  InputSection,
  fields,
  CompareVisualizationSection,
}: ComparePanelProps<TInput, TResult>) {
  const { locale } = useLocale();
  const messages = getMessages(locale);
  const copy = messages.components.comparePanel;
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { track } = useAnalytics();
  const [shareMessage, setShareMessage] = useState("");
  const didInit = useRef(false);
  const defaultInput = baseInput ?? initialInput;

  const [scenarios, setScenarios] = useState<Array<ScenarioState<TInput>>>(() => [
    { id: "a", title: "A", label: "", input: defaultInput },
    { id: "b", title: "B", label: "", input: defaultInput },
  ]);

  useEffect(() => {
    if (didInit.current) return;
    const sharedA = safeDecode<TInput>(searchParams?.get("a") ?? null);
    const sharedB = safeDecode<TInput>(searchParams?.get("b") ?? null);
    const sharedC = safeDecode<TInput>(searchParams?.get("c") ?? null);
    const base = defaultInput;
    const nextScenarios: Array<ScenarioState<TInput>> = [
      { id: "a", title: "A", label: "", input: sharedA ?? base },
      { id: "b", title: "B", label: "", input: sharedB ?? base },
    ];
    if (sharedC) {
      nextScenarios.push({ id: "c", title: "C", label: "", input: sharedC });
    }
    Promise.resolve().then(() => setScenarios(nextScenarios));
    didInit.current = true;
  }, [searchParams, defaultInput]);

  const scenarioResults = useMemo(
    () =>
      scenarios.map<ToolCompareScenario<TInput, TResult>>((scenario) => ({
        ...scenario,
        result: calculate({ ...scenario.input, locale }),
        color: SCENARIO_COLORS[scenario.id],
      })),
    [scenarios, calculate, locale],
  );

  const rows = useMemo(() => {
    const columns = scenarioResults.map(({ result }) =>
      getError(result) ? [] : buildReportRows(fields, result, locale),
    );
    return fields
      .map((field) => {
        const cells = columns.map((column) => column.find((row) => row.key === field.key));
        return { key: field.key, label: field.label[locale], cells };
      })
      .filter((row) => row.cells.some(Boolean));
  }, [fields, scenarioResults, locale]);
  const errors = scenarioResults.map(({ result }) => getError(result));

  const handleScenarioChange = (id: ScenarioState<TInput>["id"], nextInput: TInput) => {
    setScenarios((prev) =>
      prev.map((scenario) => (scenario.id === id ? { ...scenario, input: nextInput } : scenario)),
    );
  };

  const handleLabelChange = (id: ScenarioState<TInput>["id"], nextLabel: string) => {
    setScenarios((prev) =>
      prev.map((scenario) => (scenario.id === id ? { ...scenario, label: nextLabel } : scenario)),
    );
  };

  const handleAddScenario = () => {
    setScenarios((prev) => {
      if (prev.length >= 3) return prev;
      const nextId = SCENARIO_IDS[prev.length] as ScenarioState<TInput>["id"];
      return [
        ...prev,
        { id: nextId, title: SCENARIO_TITLES[nextId], label: "", input: prev[0]?.input ?? defaultInput },
      ];
    });
  };

  const handleRemoveScenario = () => {
    setScenarios((prev) => (prev.length > 2 ? prev.slice(0, prev.length - 1) : prev));
  };

  const handleReset = () => {
    setScenarios((prev) =>
      prev.map((scenario) => ({
        ...scenario,
        label: "",
        input: defaultInput,
      })),
    );
  };

  const handleShare = async () => {
    if (!pathname) return;
    const params = new URLSearchParams(searchParams?.toString() ?? "");
    const scenarioMap = new Map(scenarios.map((scenario) => [scenario.id, scenario]));
    SCENARIO_IDS.forEach((id) => {
      const scenario = scenarioMap.get(id as ScenarioState<TInput>["id"]);
      if (!scenario) {
        params.delete(id);
        return;
      }
      const encoded = safeEncode(scenario.input);
      if (encoded) {
        params.set(id, encoded);
      } else {
        params.delete(id);
      }
    });
    const query = params.toString();
    const url = query
      ? `${window.location.origin}${pathname}?${query}`
      : `${window.location.origin}${pathname}`;

    try {
      await navigator.clipboard.writeText(url);
      track("copy_link", {
        page: pathname ?? "/",
        element: "compare-panel-share-button",
      });
      setShareMessage(copy.shareSuccess);
    } catch {
      setShareMessage(copy.shareFail);
    }

    window.setTimeout(() => setShareMessage(""), 2000);
  };

  const headingFor = (scenario: { title: string; label?: string }) =>
    scenario.label ? `${scenario.title}${copy.separator}${scenario.label}` : scenario.title;

  return (
    <section
      className="space-y-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
      data-tool-id={toolId}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-slate-900">{copy.title}</h2>
          <p className="text-xs text-slate-500">{copy.description}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleAddScenario}
            disabled={scenarios.length >= 3}
            aria-label={copy.add}
            className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700 transition hover:border-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {copy.add}
          </button>
          <button
            type="button"
            onClick={handleRemoveScenario}
            disabled={scenarios.length <= 2}
            aria-label={copy.remove}
            className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-slate-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {copy.remove}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label={copy.reset}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-semibold text-slate-700 transition hover:border-slate-300"
          >
            {copy.reset}
          </button>
          <button
            type="button"
            onClick={handleShare}
            aria-label={copy.share}
            className="rounded-full border border-slate-900 bg-slate-900 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-slate-800"
          >
            {copy.share}
          </button>
          {shareMessage ? <span className="text-[11px] text-slate-500">{shareMessage}</span> : null}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold text-white"
                  style={{ backgroundColor: SCENARIO_COLORS[scenario.id] }}
                >
                  {scenario.title}
                </span>
                <div className="text-xs font-semibold text-slate-700">{copy.scenario}</div>
              </div>
              <input
                type="text"
                value={scenario.label}
                onChange={(event) => handleLabelChange(scenario.id, event.target.value)}
                placeholder={copy.label}
                aria-label={`${copy.scenario} ${scenario.title} ${copy.label}`}
                className="w-full min-w-[140px] rounded-lg border border-slate-200 px-3 py-1 text-[11px] text-slate-700 outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-300 sm:w-auto"
              />
            </div>
            <div className="mt-4">
              <InputSection input={scenario.input} onChange={(next) => handleScenarioChange(scenario.id, next)} />
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{copy.tableTitle}</h3>
        {rows.length === 0 ? (
          <p className="mt-2 text-xs text-slate-500">{copy.emptyMetrics}</p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm text-slate-600">
              <thead>
                <tr>
                  <th className="pb-2 text-slate-500">{copy.metricLabel}</th>
                  {scenarioResults.map((scenario) => (
                    <th key={scenario.id} className="pb-2 text-slate-700">
                      {headingFor(scenario)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {errors.some(Boolean) ? (
                  <tr className="border-t border-slate-200">
                    <td className="py-2 font-medium text-slate-600">{locale === "tr" ? "Hata" : "Error"}</td>
                    {scenarioResults.map((scenario, index) => (
                      <td key={scenario.id} className="py-2 text-red-700">
                        {errors[index] || "-"}
                      </td>
                    ))}
                  </tr>
                ) : null}
                {rows.map((row) => (
                  <tr key={row.key} className="border-t border-slate-200">
                    <td className="py-2 pr-3 font-medium text-slate-600">
                      <FormulaText text={row.label} prose />
                    </td>
                    {scenarioResults.map((scenario, index) => {
                      const cell = row.cells[index];
                      return (
                        <td key={scenario.id} className="py-2 pr-3 font-semibold text-slate-900">
                          {cell ? withUnit(cell) : "-"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {CompareVisualizationSection ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <CompareVisualizationSection scenarios={scenarioResults} />
        </div>
      ) : null}
    </section>
  );
}
