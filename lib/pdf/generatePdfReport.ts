import { readFile } from "node:fs/promises";
import path from "node:path";
import { jsPDF } from "jspdf";
import { formatFormula, formatProse, type FormulaPart } from "@/lib/formula-text";
import type { DatedReport } from "@/lib/pdf/types";
import { withUnit, type ReportRow } from "@/tools/_shared/report";
import type { Locale } from "@/utils/locale";

const SITE = "https://torqyx.com";

const COPY: Record<Locale, Record<"inputs" | "results" | "steps" | "formulas" | "assumptions" | "references" | "notice", string>> = {
  tr: {
    inputs: "Girdiler",
    results: "Sonuçlar",
    steps: "Hesap adımları",
    formulas: "Formüller",
    assumptions: "Kabuller",
    references: "Kaynaklar",
    notice:
      "Bu rapor girdiğiniz değerlerle hesaplandı. Uygulamadan önce sonucu kendi koşullarınızla ve geçerli standartla doğrulayın.",
  },
  en: {
    inputs: "Inputs",
    results: "Results",
    steps: "Calculation steps",
    formulas: "Formulas",
    assumptions: "Assumptions",
    references: "References",
    notice:
      "This report was calculated from the values you entered. Check the result against your own conditions and the standard in force before you use it.",
  },
};

type Color = [number, number, number];
const INK: Color = [15, 23, 42];
const MUTED: Color = [71, 85, 105];
const LINE: Color = [226, 232, 240];
const ACCENT: Color = [4, 120, 87];

const PAGE = { width: 210, height: 297, margin: 20, bottom: 22 };
const CONTENT_WIDTH = PAGE.width - 2 * PAGE.margin;
const VALUE_X = PAGE.margin + 92;
const MM_PER_POINT = 0.3528;

/**
 * Inter with the Latin, Turkish and Greek letters and the signs our formulas use. The fonts built into PDF
 * readers have no ğ, ş, ı or τ, so without these files such letters come out as other characters.
 */
const loadFonts = async (doc: jsPDF) => {
  const folder = path.join(process.cwd(), "lib/pdf/fonts");
  const [regular, bold] = await Promise.all([
    readFile(path.join(folder, "Inter-Regular.ttf"), "base64"),
    readFile(path.join(folder, "Inter-SemiBold.ttf"), "base64"),
  ]);
  doc.addFileToVFS("Inter-Regular.ttf", regular);
  doc.addFont("Inter-Regular.ttf", "Inter", "normal");
  doc.addFileToVFS("Inter-SemiBold.ttf", bold);
  doc.addFont("Inter-SemiBold.ttf", "Inter", "bold");
};

type Run = { text: string; shift?: "sub" | "sup" };
type TextStyle = { size: number; color: Color; bold?: boolean; x?: number; width?: number };

/** Splits at spaces; a subscript stays with the letter in front of it. */
const toWords = (parts: FormulaPart[]): Run[][] => {
  const words: Run[][] = [[]];
  for (const part of parts) {
    if (typeof part !== "string") {
      words[words.length - 1].push({ text: part.text, shift: part.tag });
      continue;
    }
    part.split(" ").forEach((piece, index) => {
      if (index > 0) words.push([]);
      if (piece) words[words.length - 1].push({ text: piece });
    });
  }
  return words.filter((word) => word.length > 0);
};

export async function generatePdfReport(report: DatedReport): Promise<Buffer> {
  const doc = new jsPDF({ compress: true });
  await loadFonts(doc);
  const copy = COPY[report.locale];
  doc.setLanguage(report.locale === "tr" ? "tr" : "en-US");
  doc.setProperties({ title: report.toolName, author: "TORQYX", creator: "torqyx.com" });

  let y = PAGE.margin;

  const lineHeight = (size: number) => size * MM_PER_POINT * 1.45;
  const setStyle = ({ size, color, bold }: TextStyle, scale = 1) => {
    doc.setFont("Inter", bold ? "bold" : "normal");
    doc.setFontSize(size * scale);
    doc.setTextColor(...color);
  };
  const runWidth = (run: Run, style: TextStyle) => {
    setStyle(style, run.shift ? 0.72 : 1);
    return doc.getTextWidth(run.text);
  };

  const breakLines = (parts: FormulaPart[], style: TextStyle): Run[][][] => {
    const limit = style.width ?? CONTENT_WIDTH;
    setStyle(style);
    const space = doc.getTextWidth(" ");
    const lines: Run[][][] = [[]];
    let used = 0;
    for (const word of toWords(parts)) {
      const width = word.reduce((sum, run) => sum + runWidth(run, style), 0);
      if (used > 0 && used + space + width > limit) {
        lines.push([]);
        used = 0;
      }
      lines[lines.length - 1].push(word);
      used += (used > 0 ? space : 0) + width;
    }
    return lines;
  };

  /** Writes a text with its first line at `top` and returns its height. */
  const drawText = (lines: Run[][][], style: TextStyle, top: number) => {
    const height = lineHeight(style.size);
    lines.forEach((line, index) => {
      let x = style.x ?? PAGE.margin;
      const baseline = top + index * height + height * 0.72;
      line.forEach((word, position) => {
        setStyle(style);
        if (position > 0) x += doc.getTextWidth(" ");
        for (const run of word) {
          const width = runWidth(run, style);
          const shift = run.shift === "sub" ? 0.16 : run.shift === "sup" ? -0.34 : 0;
          doc.text(run.text, x, baseline + shift * style.size * MM_PER_POINT);
          x += width;
        }
      });
    });
    return lines.length * height;
  };

  const reserve = (height: number) => {
    if (y + height <= PAGE.height - PAGE.bottom) return;
    doc.addPage();
    y = PAGE.margin;
  };

  const write = (parts: FormulaPart[], style: TextStyle, gap = 0) => {
    const lines = breakLines(parts, style);
    reserve(lines.length * lineHeight(style.size));
    y += drawText(lines, style, y) + gap;
  };

  const heading = (text: string) => {
    y += 5;
    reserve(24);
    write([text], { size: 12.5, color: INK, bold: true }, 1.5);
  };

  const table = (rows: ReportRow[]) => {
    const labelStyle: TextStyle = { size: 10, color: MUTED, width: VALUE_X - PAGE.margin - 5 };
    const valueStyle: TextStyle = { size: 10, color: INK, bold: true, x: VALUE_X, width: PAGE.width - PAGE.margin - VALUE_X };
    for (const row of rows) {
      const label = breakLines(formatProse(row.label), labelStyle);
      const value = breakLines(formatProse(withUnit(row)), valueStyle);
      const height = Math.max(label.length, value.length) * lineHeight(10) + 2.6;
      reserve(height);
      drawText(label, labelStyle, y + 1.3);
      drawText(value, valueStyle, y + 1.3);
      y += height;
      doc.setDrawColor(...LINE);
      doc.setLineWidth(0.2);
      doc.line(PAGE.margin, y, PAGE.width - PAGE.margin, y);
    }
  };

  // Head
  const small: TextStyle = { size: 9.5, color: MUTED };
  drawText(breakLines(["TORQYX"], { size: 11, color: INK, bold: true }), { size: 11, color: INK, bold: true }, y);
  setStyle(small);
  doc.text(report.date, PAGE.width - PAGE.margin, y + lineHeight(11) * 0.72, { align: "right" });
  y += 11;
  write([report.toolName], { size: 18, color: INK, bold: true }, 0.5);
  const address = `${SITE}${report.path}`;
  const linkStyle: TextStyle = { size: 9.5, color: ACCENT };
  setStyle(linkStyle);
  doc.link(PAGE.margin, y, doc.getTextWidth(address), lineHeight(9.5), { url: address });
  write([address], linkStyle, 1);

  heading(copy.inputs);
  table(report.inputs);
  heading(copy.results);
  table(report.results);

  if (report.steps.length > 0) {
    heading(copy.steps);
    for (const step of report.steps) {
      reserve(12);
      write(formatProse(step.label), small);
      write(formatFormula(step.text), { size: 10.5, color: INK }, 2);
    }
  } else if (report.formulas.length > 0) {
    heading(copy.formulas);
    for (const formula of report.formulas) write(formatFormula(formula), { size: 10.5, color: INK }, 1);
  }

  for (const key of ["assumptions", "references"] as const) {
    if (report[key].length === 0) continue;
    heading(copy[key]);
    for (const text of report[key]) write(formatProse(`• ${text}`), { size: 10, color: MUTED }, 0.8);
  }

  y += 6;
  write([copy.notice], { size: 9, color: MUTED });

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    setStyle({ size: 8.5, color: MUTED });
    doc.text("torqyx.com", PAGE.margin, PAGE.height - 12);
    doc.text(`${page} / ${pages}`, PAGE.width - PAGE.margin, PAGE.height - 12, { align: "right" });
  }

  return Buffer.from(doc.output("arraybuffer"));
}
