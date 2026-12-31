import { describe, expect, it } from "vitest";
import { formatFormula, formatProse } from "@/lib/formula-text";
import { buildToolReport, withUnit, type ToolReport, type ToolReportFields } from "@/tools/_shared/report";
import { buildGenericReport, toolRegistry } from "@/tools/registry";
import { buildOwnPageReport, reportTools } from "@/tools/report-tools";
import { toolPageRegistry } from "@/tools/tool-page-tools";

type Values = Record<string, unknown>;

const flat = (parts: ReturnType<typeof formatFormula>) => parts.map((part) => (typeof part === "string" ? part : part.text)).join("");

const reportOf = (id: string, input: Values, locale: "tr" | "en"): ToolReport => {
  const tool = toolPageRegistry.find((item) => item.id === id);
  if (!tool) throw new Error(`unknown calculator ${id}`);
  const values = { ...(tool.initialInput as Values), ...input, locale };
  const result = (tool.calculate as unknown as (values: Values) => Values)(values);
  return buildToolReport(tool.report as unknown as ToolReportFields<Values, Values>, values, result, locale);
};

const rowsOf = (report: ToolReport) => Object.fromEntries([...report.inputs, ...report.results].map((row) => [row.key, withUnit(row)]));

const checkReport = (report: ToolReport, locale: "tr" | "en") => {
  const rows = [...report.inputs, ...report.results];
  expect(report.inputs.length).toBeGreaterThan(0);
  expect(report.results.length).toBeGreaterThan(0);
  for (const row of rows) {
    // A code name such as `shaftDiameter` or a raw 94.6969696969697 must never reach a report.
    expect(row.label, row.key).not.toMatch(/^[a-z]+[A-Z]/);
    expect(row.value, row.key).not.toMatch(/undefined|NaN|null|true|false|\d[.,]\d{5,}/);
    if (locale === "en") expect(`${row.label} ${row.value} ${row.unit}`, row.key).not.toMatch(/[çğışöüÇĞİŞÖÜ]/);
  }
  for (const step of report.steps) {
    const text = flat(formatFormula(step.text));
    expect(text).not.toMatch(/undefined|NaN|null|[_^\\*]|\d[.,]\d{8,}/);
    expect(flat(formatProse(step.label))).not.toMatch(/[_^\\]/);
    if (locale === "en") expect(`${step.label} ${text}`).not.toMatch(/[çğışöüÇĞİŞÖÜ]/);
  }
};

describe("reports of the calculators", () => {
  for (const locale of ["tr", "en"] as const) {
    for (const tool of toolPageRegistry) {
      it(`${tool.id} (${locale}) has names, units and steps for a reader`, () => {
        const report = reportOf(tool.id, {}, locale);
        checkReport(report, locale);
        expect(report.steps.length).toBeGreaterThan(0);
      });
    }

    it(`calculators with a page of their own (${locale})`, () => {
      for (const tool of reportTools) {
        const inputs = Object.fromEntries(tool.inputs.map((input) => [input.key, input.default]));
        const report = buildOwnPageReport(tool, inputs, locale);
        expect(report, tool.id).not.toBeNull();
        checkReport(report as ToolReport, locale);
      }
    });

    it(`generic calculators (${locale})`, () => {
      for (const tool of toolRegistry) {
        const inputs = Object.fromEntries(tool.inputs.map((input) => [input.key, input.default]));
        checkReport(buildGenericReport(tool as never, inputs, tool.calculate(inputs as never, locale), locale), locale);
      }
    });
  }

  it("writes numbers the way the page language does", () => {
    expect(rowsOf(reportOf("parallel-key", {}, "tr"))).toMatchObject({
      isSafe: "Kama bu yükü taşır",
      keyWidth: "12 × 8 mm",
      pressure: "94,7 MPa",
      torqueCapacity: "211 N·m",
      applicationFactor: "1,25",
    });
    expect(rowsOf(reportOf("bolt-calculator", {}, "en"))).toMatchObject({ grade: "8.8", torque: "25.5 N·m", preloadFactor: "0.75" });
    // The property class is a name and keeps its dot.
    expect(rowsOf(reportOf("bolt-calculator", {}, "tr"))).toMatchObject({ grade: "8.8", torque: "25,5 N·m" });
    expect(rowsOf(reportOf("pipe-pressure-loss", { mu: "0.000018" }, "tr")).mu).toBe("0,000018 Pa·s");
    expect(rowsOf(reportOf("shaft-torsion", {}, "tr")).thetaDeg).toBe("1,801°");
  });

  it("leaves out lines that play no part", () => {
    const byTorque = rowsOf(reportOf("parallel-key", {}, "tr"));
    expect(byTorque).toHaveProperty("torque");
    expect(byTorque).not.toHaveProperty("power");
    const byPower = rowsOf(reportOf("parallel-key", { loadMode: "power" }, "tr"));
    expect(byPower).toHaveProperty("power");
    expect(byPower).not.toHaveProperty("torque");
    expect(rowsOf(reportOf("fillet-weld", {}, "tr"))).not.toHaveProperty("stress");
    expect(rowsOf(reportOf("fillet-weld", { fillet: "4" }, "tr"))).toMatchObject({ stress: "44,20 MPa", isSafe: "Yeterli" });
  });

  it("repeats the hand calculation in the steps", () => {
    const steps = (id: string, input: Values = {}) => reportOf(id, input, "tr").steps.map((step) => flat(formatFormula(step.text)));
    expect(steps("parallel-key")).toEqual([
      "Td = KA · T = 1,25 · 200 = 250 N·m",
      "Ft = 2000 · Td / d = 2000 · 250 / 40 = 12.500 N",
      "ltr = L − b = 56 − 12 = 44 mm",
      "p = Ft / ((h − t₁) · ltr) = 12.500 / (3 · 44) = 94,7 MPa ≤ pem = 100 MPa",
      "τ = Ft / (b · ltr) = 12.500 / (12 · 44) = 23,7 MPa ≤ τem = 148 MPa",
      "ltr ≥ 41,7 mm ⇒ L = 56 mm",
    ]);
    expect(steps("pipe-pressure-loss").at(-1)).toContain("= 159.159 Pa = 1,592 bar");
    expect(steps("hydraulic-cylinder")).toContain("F1 = p · A1 = 16 · 5.027 = 80.425 N");
    expect(steps("bearing-life", { bearingType: "roller" })[0]).toContain("L10 = (C / P)p = (25 / 10)10/3 = 21,21");
    expect(steps("bearing-life")).toHaveLength(2);
    expect(steps("bearing-life", { a1: "0.64" }).at(-1)).toContain("Lnah = a1 · L10h = 0,64 · 174 = 111");
  });
});
