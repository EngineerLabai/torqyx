import type { ReportCalculationStep, ReportData } from "@/lib/pdf/types";

/**
 * Hesaplama sonuçlarını PDF rapor formatına dönüştüren interface
 */
export interface ToReportDataConverter<TInput, TResult> {
  (input: TInput, result: TResult, toolId: string, toolName: string, unitSystem: 'SI' | 'Imperial' | 'Mixed'): ReportData;
}

type ResultWithAuditTrail = {
  auditTrail?: ReportCalculationStep[] | (() => ReportCalculationStep[] | null);
};

const getCalculationSteps = (result: unknown): ReportCalculationStep[] | undefined => {
  const auditTrail = (result as ResultWithAuditTrail | null)?.auditTrail;
  const resolved = typeof auditTrail === "function" ? auditTrail() : auditTrail;
  if (!Array.isArray(resolved)) return undefined;
  return resolved.filter(
    (step): step is ReportCalculationStep =>
      Boolean(step && typeof step.id === "string" && typeof step.name === "string" && typeof step.formula === "string" && Array.isArray(step.variables)),
  );
};

/**
 * Yaygın kullanılan yardımcı fonksiyonlar
 */
export const ReportHelpers = {
  /**
   * Parametreleri ReportParameter formatına dönüştür
   */
  createParameter: (
    label: string,
    value: string | number,
    unit?: string
  ): ReportData["parameters"][0] => ({
    label,
    value,
    unit,
  }),

  /**
   * Formülleri ReportFormula formatına dönüştür
   */
  createFormula: (
    label: string,
    latex: string,
    description?: string
  ): ReportData["formulas"][0] => ({
    label,
    latex,
    description,
  }),

  /**
   * Sonuçları ReportResult formatına dönüştür
   */
  createResult: (
    label: string,
    value: string | number,
    unit?: string,
    status: ReportData["results"][number]["status"] = "info"
  ): ReportData["results"][number] => ({
    label,
    value,
    unit,
    status,
  }),

  /**
   * Standartları ReportStandard formatına dönüştür
   */
  createStandard: (
    code: string,
    title: string,
    url?: string
  ): ReportData["standards"][0] => ({
    code,
    title,
    url,
  }),

  createCalculationStep: (
    id: string,
    name: string,
    formula: string,
    variables: ReportData["parameters"],
    result: string | number,
    unit: string,
    standard?: string,
    status: ReportData["results"][number]["status"] = "info"
  ): ReportCalculationStep => ({
    id,
    name,
    formula,
    variables,
    result,
    unit,
    standard,
    status,
  }),

  /**
   * Güvenlik faktörlerini kontrol et ve durum belirle
   */
  getSafetyStatus: (value: number, minRequired: number): ReportData["results"][0]["status"] => {
    if (value >= minRequired) return "pass";
    if (value >= minRequired * 0.9) return "warning";
    return "fail";
  },

  /**
   * Gerilim/stress değerlerini kontrol et
   */
  getStressStatus: (
    actual: number,
    allowable: number
  ): ReportData["results"][0]["status"] => {
    const ratio = actual / allowable;
    if (ratio <= 0.8) return "pass";
    if (ratio <= 1.0) return "warning";
    return "fail";
  },
};

/**
 * Bolt Calculator PDF converter
 */
type BoltReportInput = {
  d?: string | number;
  P?: string | number;
  grade?: string;
  preloadFactor?: string;
  preloadPercent?: string | number;
  nutFactorPreset?: string;
  customK?: string | number;
  friction?: string;
};

type BoltReportResult = {
  As?: number | null;
  Fv?: number | null;
  torque?: number | null;
  torqueFactor?: number | null;
  yieldStrength?: number | null;
  proofStrength?: number | null;
  proofLoad?: number | null;
  sigma?: number | null;
  safety?: number | null;
  // Legacy optional fields
  stressArea?: number | null;
  preloadForce?: number | null;
  safetyFactor?: number | null;
};

export const createBoltCalculatorReport: ToReportDataConverter<
  BoltReportInput,
  BoltReportResult
> = (input, result, toolId, toolName, unitSystem) => {
  const parameters: ReportData["parameters"] = [
    ReportHelpers.createParameter("Nominal Cap", input.d ?? "-", "mm"),
    ReportHelpers.createParameter("Dis Adimi", input.P ?? "-", "mm"),
    ReportHelpers.createParameter("Kalite Sinifi", input.grade ?? "-"),
    ReportHelpers.createParameter(
      "Surtunme / K Durumu",
      input.nutFactorPreset === "custom"
        ? `custom (${input.customK ?? "-"})`
        : input.nutFactorPreset ?? input.friction ?? "-",
    ),
    ReportHelpers.createParameter(
      "On Yuk Orani c",
      input.preloadFactor ?? input.preloadPercent ?? "-",
    ),
  ];

  const stressArea = result.As ?? result.stressArea ?? null;
  const preloadKn =
    result.Fv ?? (typeof result.preloadForce === "number" ? result.preloadForce / 1000 : null);
  const safetyValue = result.safety ?? result.safetyFactor ?? null;

  const results: ReportData["results"] = [];
  if (typeof stressArea === "number" && Number.isFinite(stressArea)) {
    results.push(ReportHelpers.createResult("Kesit Alani As", Number(stressArea.toFixed(2)), "mm2"));
  }
  if (typeof result.yieldStrength === "number" && Number.isFinite(result.yieldStrength)) {
    results.push(ReportHelpers.createResult("Akma Dayanimi Re", result.yieldStrength, "MPa"));
  }
  if (typeof result.proofStrength === "number" && Number.isFinite(result.proofStrength)) {
    results.push(ReportHelpers.createResult("Proof Gerilmesi Sp", result.proofStrength, "MPa"));
  }
  if (typeof preloadKn === "number" && Number.isFinite(preloadKn)) {
    results.push(ReportHelpers.createResult("On Yuk Kuvveti Fi", Number(preloadKn.toFixed(2)), "kN"));
  }
  if (typeof result.torque === "number" && Number.isFinite(result.torque)) {
    results.push(ReportHelpers.createResult("Sikma Torku T", Number(result.torque.toFixed(2)), "Nm"));
  }
  if (typeof result.sigma === "number" && Number.isFinite(result.sigma)) {
    results.push(ReportHelpers.createResult("Cekme Gerilmesi", Number(result.sigma.toFixed(1)), "MPa"));
  }
  if (typeof safetyValue === "number" && Number.isFinite(safetyValue)) {
    results.push(
      ReportHelpers.createResult(
        "Emniyet Orani",
        Number(safetyValue.toFixed(2)),
        "",
        ReportHelpers.getSafetyStatus(safetyValue, 1.2),
      ),
    );
  }

  return {
    toolId,
    toolName,
    calculationDate: new Date().toISOString(),
    unitSystem,
    parameters,
    formulas: [
      ReportHelpers.createFormula(
        "Kesit Alanı",
        "A_s = \\frac{\\pi}{4} \\times (d - 0.9382 \\times P)^2",
        "ISO 898-1 standardına göre etkin kesit alanı"
      ),
      ReportHelpers.createFormula(
        "Ön Yük Kuvveti",
        "F_i = c \\times A_s \\times S_p",
        "ISO 898-1 proof gerilmesi S_p üzerinden ön yük hesaplanır"
      ),
      ReportHelpers.createFormula(
        "Tork Hesabı",
        "T = K \\times F_i \\times d",
        "Ampirik nut-factor katsayısı K ile tork hesaplaması"
      ),
    ],
    results,
    calculationSteps: getCalculationSteps(result),
    standards: [
      ReportHelpers.createStandard(
        "ISO 898-1",
        "Mechanical properties of fasteners made of carbon steel and alloy steel",
        "https://www.iso.org/standard/40453.html"
      ),
      ReportHelpers.createStandard(
        "ISO 68-1",
        "ISO general purpose screw threads — Basic profile — Part 1: Metric screw threads"
      ),
      ReportHelpers.createStandard(
        "Shigley / Machinery's Handbook",
        "Nut-factor torque method (T = K·F_i·d); use full VDI 2230 for critical joints"
      ),
    ],
  };
};

/**
 * Tool-specific PDF converters
 */
type AnyReportConverter = ToReportDataConverter<unknown, unknown>;

export const toolPdfConverters: Record<string, AnyReportConverter> = {
  "bolt-calculator": createBoltCalculatorReport as AnyReportConverter,
};

const isScalarReportValue = (value: unknown): value is string | number | boolean =>
  typeof value === "string" || (typeof value === "number" && Number.isFinite(value)) || typeof value === "boolean";

/**
 * Generic PDF converter - tool-specific converter yoksa kullanılır
 */
export const createGenericReport: ToReportDataConverter<Record<string, unknown>, Record<string, unknown>> = (
  input,
  result,
  toolId,
  toolName,
  unitSystem
) => {
  return {
    toolId,
    toolName,
    calculationDate: new Date().toISOString(),
    unitSystem,
    parameters: Object.entries(input)
      .filter((entry): entry is [string, string | number | boolean] => isScalarReportValue(entry[1]))
      .map(([key, value]) => ({
        label: key,
        value: typeof value === "boolean" ? String(value) : value,
      })),
    formulas: [],
    results: Object.entries(result)
      .filter(
        (entry): entry is [string, string | number | boolean] =>
          entry[0] !== "error" && isScalarReportValue(entry[1]),
      )
      .map(([key, value]) => ({
        label: key,
        value: typeof value === "boolean" ? String(value) : value,
        status: "info" as const,
      })),
    calculationSteps: getCalculationSteps(result),
    standards: [],
  };
};

/**
 * Tool ID'ye göre uygun converter'ı döndürür
 */
export function getToolPdfConverter<TInput, TResult>(toolId: string): ToReportDataConverter<TInput, TResult> {
  return (toolPdfConverters[toolId] || createGenericReport) as ToReportDataConverter<TInput, TResult>;
}
