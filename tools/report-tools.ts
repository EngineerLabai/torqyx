import { buildReportRows, type ReportField, type ToolReport } from "@/tools/_shared/report";
import type { ToolReference } from "@/tools/_shared/types";
import type { Locale } from "@/utils/locale";
import type { LocalizedValue } from "@/utils/locale-values";

type ReportInputs = Record<string, string>;
type ReportResults = Record<string, number | null>;

/** Calculators with a page of their own; this is what their report, CSV file and formula panel show. */
export type ReportTool = {
  id: string;
  title: LocalizedValue<string>;
  description?: LocalizedValue<string>;
  /** `default` fills in for a value that is missing from a shared link. */
  inputs: (ReportField<ReportInputs> & { default: string })[];
  results: ReportField<ReportResults>[];
  calculate: (inputs: ReportInputs) => ReportResults | null;
  formula?: LocalizedValue<string>;
  assumptions?: LocalizedValue<string[]>;
  references?: LocalizedValue<ToolReference[]>;
};

/** Page inputs and their report use the same names, so a shared link opens the visitor's own values. */
export const buildOwnPageReport = (tool: ReportTool, inputs: ReportInputs, locale: Locale): ToolReport | null => {
  const results = tool.calculate(inputs);
  if (!results) return null;
  return {
    inputs: buildReportRows(tool.inputs, inputs, locale),
    results: buildReportRows(tool.results, results, locale),
    steps: [],
  };
};

const scaled = (key: string, factor: number) => (results: ReportResults) => {
  const value = results[key];
  return value === null || value === undefined ? null : value * factor;
};

const gearRatioTool: ReportTool = {
  id: "gear-design/calculators/ratio-calculator",
  title: { tr: "Dişli Oranı Hesaplayıcı", en: "Gear Ratio Calculator" },
  description: {
    tr: "Diş sayıları ve giriş devrine göre oran, çıkış devri ve torku hesaplar.",
    en: "Calculate ratio, output speed, and torque from tooth counts and input speed.",
  },
  inputs: [
    { key: "z1", label: { tr: "Giriş diş sayısı z_1", en: "Input tooth count z_1" }, default: "20" },
    { key: "z2", label: { tr: "Çıkış diş sayısı z_2", en: "Output tooth count z_2" }, default: "60" },
    { key: "rpm1", label: { tr: "Giriş devri n_1", en: "Input speed n_1" }, unit: { tr: "d/dak", en: "rpm" }, default: "1500" },
    { key: "torque1", label: { tr: "Giriş torku T_1", en: "Input torque T_1" }, unit: "N·m", default: "50" },
    { key: "efficiency", label: { tr: "Verim η", en: "Efficiency η" }, default: "0.97" },
  ],
  results: [
    { key: "ratio", label: { tr: "Çevrim oranı i", en: "Gear ratio i" }, digits: 3 },
    { key: "rpm2", label: { tr: "Çıkış devri n_2", en: "Output speed n_2" }, unit: { tr: "d/dak", en: "rpm" }, digits: 1 },
    { key: "torque2", label: { tr: "Çıkış torku T_2", en: "Output torque T_2" }, unit: "N·m", digits: 1 },
  ],
  calculate: (inputs) => {
    const z1 = Number(inputs.z1);
    const z2 = Number(inputs.z2);
    const rpm1 = Number(inputs.rpm1);
    const torque1 = Number(inputs.torque1);
    const eta = Number(inputs.efficiency);
    if (!Number.isFinite(z1) || !Number.isFinite(z2) || z1 <= 0 || z2 <= 0) return null;
    if (!Number.isFinite(eta) || eta <= 0 || eta > 1) return null;
    const ratio = z2 / z1;
    const rpm2 = Number.isFinite(rpm1) && rpm1 > 0 ? rpm1 / ratio : null;
    const torque2 = Number.isFinite(torque1) && torque1 > 0 ? torque1 * ratio * eta : null;
    return { ratio, rpm2, torque2 };
  },
  formula: {
    tr: "i = z2 / z1 | n2 = n1 / i | T2 = T1 * i * η",
    en: "i = z2 / z1 | n2 = n1 / i | T2 = T1 * i * η",
  },
  assumptions: {
    tr: ["Dişli oranı ideal, boşluk ve elastikiyet ihmal edilir.", "Verim η tek bir katsayı ile temsil edilir."],
    en: ["Ideal gear ratio; backlash and elasticity are neglected.", "Efficiency η is represented by a single factor."],
  },
  references: {
    tr: [{ title: "AGMA 2001 (Dişli tasarım temelleri)" }, { title: "ISO 6336 (Silindirik dişliler)" }],
    en: [{ title: "AGMA 2001 (Fundamental gear design)" }, { title: "ISO 6336 (Cylindrical gears)" }],
  },
};

const bendingStressTool: ReportTool = {
  id: "bending-stress",
  title: { tr: "Eğilme Gerilmesi ve Sehim", en: "Bending Stress & Deflection" },
  description: {
    tr: "Basit mesnetli kiriş için eğilme gerilmesi ve sehim hesabı.",
    en: "Bending stress and deflection for a simply supported beam.",
  },
  inputs: [
    { key: "beamLengthMm", label: { tr: "Kiriş boyu L", en: "Beam length L" }, unit: "mm", default: "500" },
    { key: "forcekN", label: { tr: "Orta yük F", en: "Center load F" }, unit: "kN", default: "2" },
    {
      key: "sectionType",
      label: { tr: "Kesit", en: "Section" },
      options: { rect: { tr: "Dikdörtgen", en: "Rectangle" }, circle: { tr: "Daire", en: "Circle" } },
      default: "rect",
    },
    { key: "widthMm", label: { tr: "Genişlik b (dairede çap d)", en: "Width b (diameter d of a circle)" }, unit: "mm", default: "40" },
    {
      key: "heightMm",
      label: { tr: "Yükseklik h", en: "Height h" },
      unit: "mm",
      when: (inputs) => inputs.sectionType !== "circle",
      default: "8",
    },
    { key: "youngModulus", label: { tr: "Elastisite modülü E", en: "Young's modulus E" }, unit: "MPa", default: "210000" },
    { key: "yieldStrength", label: { tr: "Akma dayanımı R_e", en: "Yield strength R_e" }, unit: "MPa", default: "355" },
  ],
  results: [
    { key: "sigma", label: { tr: "En büyük eğilme gerilmesi σ", en: "Maximum bending stress σ" }, unit: "MPa", digits: 1 },
    { key: "deflection", label: { tr: "Ortadaki sehim δ", en: "Deflection at the center δ" }, unit: "mm", digits: 3 },
    { key: "safety", label: { tr: "Akmaya karşı emniyet", en: "Safety against yield" }, digits: 2 },
    {
      key: "maxMoment",
      label: { tr: "En büyük eğilme momenti M", en: "Maximum bending moment M" },
      unit: "N·m",
      digits: 1,
      read: scaled("maxMoment", 0.001),
    },
    { key: "sectionModulus", label: { tr: "Mukavemet momenti W", en: "Section modulus W" }, unit: "mm³", digits: 0 },
    { key: "inertia", label: { tr: "Atalet momenti I", en: "Second moment of area I" }, unit: "mm⁴", digits: 0 },
  ],
  calculate: (inputs) => {
    const L = Number(inputs.beamLengthMm);
    const FkN = Number(inputs.forcekN);
    const sectionType = inputs.sectionType;
    const b = Number(inputs.widthMm);
    const h = Number(inputs.heightMm);
    const E = Number(inputs.youngModulus);
    const Re = Number(inputs.yieldStrength);

    if (!Number.isFinite(L) || L <= 0) return null;
    if (!Number.isFinite(FkN) || FkN <= 0) return null;
    if (!Number.isFinite(E) || E <= 0) return null;
    if (!Number.isFinite(Re) || Re <= 0) return null;

    const F = FkN * 1000;
    const Mmax = (F * L) / 4;

    let I: number;
    let W: number;

    if (sectionType === "circle") {
      if (!Number.isFinite(b) || b <= 0) return null;
      I = (Math.PI * Math.pow(b, 4)) / 64;
      W = (Math.PI * Math.pow(b, 3)) / 32;
    } else {
      if (!Number.isFinite(b) || !Number.isFinite(h) || b <= 0 || h <= 0) return null;
      I = (b * Math.pow(h, 3)) / 12;
      W = (b * Math.pow(h, 2)) / 6;
    }

    const sigma = Mmax / W;
    const deflection = (F * Math.pow(L, 3)) / (48 * E * I);
    const safety = Re / sigma;

    return {
      maxMoment: Mmax,
      inertia: I,
      sectionModulus: W,
      sigma,
      deflection,
      safety,
    };
  },
  formula: {
    tr: "Mmax = F·L/4 | σ = M/W | I_rect = b·h^3/12 | I_circle = π·d^4/64 | δ = F·L^3/(48·E·I)",
    en: "Mmax = F·L/4 | σ = M/W | I_rect = b·h^3/12 | I_circle = π·d^4/64 | δ = F·L^3/(48·E·I)",
  },
  assumptions: {
    tr: ["Basit mesnetli kiriş, ortada tekil yük.", "Lineer elastik ve küçük sehim varsayımı."],
    en: ["Simply supported beam with a central point load.", "Linear elastic behavior and small deflection assumption."],
  },
  references: {
    tr: [{ title: "Roark's Formulas for Stress and Strain" }, { title: "EN 1993-1-1 (Eurocode 3)" }],
    en: [{ title: "Roark's Formulas for Stress and Strain" }, { title: "EN 1993-1-1 (Eurocode 3)" }],
  },
};

const fluidsHvacTool: ReportTool = {
  id: "fluids-hvac",
  title: { tr: "Akışkanlar & HVAC", en: "Fluids & HVAC" },
  description: {
    tr: "Reynolds, basınç kaybı ve kanal hızına yönelik hızlı hesaplar.",
    en: "Quick checks for Reynolds, pressure drop, and duct velocity.",
  },
  inputs: [
    { key: "pipeFlow", label: { tr: "Borudaki debi Q", en: "Pipe flow rate Q" }, unit: "m³/h", default: "12" },
    { key: "pipeDiameter", label: { tr: "Boru iç çapı D", en: "Pipe internal diameter D" }, unit: "mm", default: "40" },
    { key: "pipeLength", label: { tr: "Boru boyu L", en: "Pipe length L" }, unit: "m", default: "50" },
    { key: "pipeRoughness", label: { tr: "Pürüzlülük ε", en: "Roughness ε" }, unit: "mm", default: "0.05" },
    { key: "ductFlow", label: { tr: "Kanaldaki hava debisi Q", en: "Air flow rate in the duct Q" }, unit: "m³/h", default: "1800" },
    { key: "ductVelocity", label: { tr: "Kanalda hedef hız v", en: "Target velocity in the duct v" }, unit: "m/s", default: "6" },
    { key: "achVolume", label: { tr: "Oda hacmi V", en: "Room volume V" }, unit: "m³", default: "150" },
    { key: "achRate", label: { tr: "Saatte hava değişimi", en: "Air changes per hour" }, default: "8" },
  ],
  results: [
    { key: "pipeVelocity", label: { tr: "Borudaki hız v", en: "Pipe velocity v" }, unit: "m/s", digits: 2 },
    { key: "pipeRe", label: { tr: "Reynolds sayısı Re", en: "Reynolds number Re" }, digits: 0 },
    { key: "pipeF", label: { tr: "Sürtünme katsayısı f", en: "Friction factor f" }, digits: 4 },
    {
      key: "pipeDp",
      label: { tr: "Borudaki basınç kaybı Δp", en: "Pressure loss in the pipe Δp" },
      unit: "kPa",
      digits: 1,
      read: scaled("pipeDp", 0.001),
    },
    { key: "ductArea", label: { tr: "Gereken kanal kesiti", en: "Required duct area" }, unit: "m²", digits: 4 },
    {
      key: "ductDiameter",
      label: { tr: "Yuvarlak kanal çapı", en: "Round duct diameter" },
      unit: "mm",
      digits: 0,
      read: scaled("ductDiameter", 1000),
    },
    { key: "ductDynamicPressure", label: { tr: "Kanaldaki dinamik basınç", en: "Dynamic pressure in the duct" }, unit: "Pa", digits: 1 },
    { key: "achFlowM3h", label: { tr: "Oda için hava debisi", en: "Air flow rate for the room" }, unit: "m³/h", digits: 0 },
  ],
  calculate: (inputs) => {
    const Q_m3h = Number(inputs.pipeFlow);
    const D_mm = Number(inputs.pipeDiameter);
    const L_m = Number(inputs.pipeLength);
    const eps_mm = Number(inputs.pipeRoughness);
    const ductQ = Number(inputs.ductFlow);
    const ductV = Number(inputs.ductVelocity);
    const volume = Number(inputs.achVolume);
    const ach = Number(inputs.achRate);

    const results: ReportResults = {};

    if (Q_m3h > 0 && D_mm > 0 && L_m > 0 && eps_mm >= 0) {
      const rho = 1000;
      const mu = 1e-3;
      const Q = Q_m3h / 3600;
      const D = D_mm / 1000;
      const eps = eps_mm / 1000;
      const A = (Math.PI * D * D) / 4;
      const v = Q / A;
      const Re = (rho * v * D) / mu;
      let f: number;
      if (Re < 2300) {
        f = 64 / Re;
      } else {
        const term = (eps / D) / 3.7;
        f = Math.pow(-1.8 * Math.log10(Math.pow(term, 1.11) + 6.9 / Re), -2);
      }
      const dp = f * (L_m / D) * (0.5 * rho * v * v);
      results.pipeRe = Re;
      results.pipeF = f;
      results.pipeVelocity = v;
      results.pipeDp = dp;
    }

    if (ductQ > 0 && ductV > 0) {
      const Q = ductQ / 3600;
      const A = Q / ductV;
      const D = Math.sqrt((4 * A) / Math.PI);
      const rho = 1.2;
      const q = 0.5 * rho * ductV * ductV;
      results.ductArea = A;
      results.ductDiameter = D;
      results.ductDynamicPressure = q;
    }

    if (volume > 0 && ach > 0) {
      const flow = volume * ach;
      results.achFlowM3h = flow;
    }

    return Object.keys(results).length > 0 ? results : null;
  },
  formula: {
    tr: "Δp = f·(L/D)·ρ·v^2/2 | Re = ρ·v·D/μ | Q = A·v",
    en: "Δp = f·(L/D)·ρ·v^2/2 | Re = ρ·v·D/μ | Q = A·v",
  },
  assumptions: {
    tr: ["Su 20°C, ρ = 1000 kg/m³, μ = 1 cP varsayılmıştır.", "Yerel kayıplar ve armatür etkileri dahil değildir."],
    en: ["Water at 20°C with ρ = 1000 kg/m³ and μ = 1 cP assumed.", "Minor losses and fittings are not included."],
  },
  references: {
    tr: [{ title: "Crane TP-410 (Akışkanlar el kitabı)" }, { title: "ASHRAE Fundamentals" }],
    en: [{ title: "Crane TP-410 (Flow of Fluids)" }, { title: "ASHRAE Fundamentals" }],
  },
};

export const reportTools: ReportTool[] = [gearRatioTool, bendingStressTool, fluidsHvacTool];

export const getReportTool = (id: string) => reportTools.find((tool) => tool.id === id) ?? null;

