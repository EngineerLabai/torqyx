import fs from "node:fs";
import path from "node:path";
import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import GithubSlugger from "github-slugger";
import { serialize } from "next-mdx-remote/serialize";
import { describe, expect, it, vi } from "vitest";
import { formatFormula, formatProse, type FormulaPart } from "@/lib/formula-text";
import { mdxSerializeOptions } from "@/lib/mdx/plugins";
import { toolRegistry } from "@/tools/registry";
import { extractToc } from "@/utils/content";
import { readHashParams } from "@/utils/prefill-params";

vi.mock("server-only", () => ({}));
vi.mock("next/navigation", () => ({
  usePathname: () => "/tr/tools/heat-energy",
  useSearchParams: () => new URLSearchParams(),
  useRouter: () => ({ push: () => {}, replace: () => {} }),
}));

const print = (parts: FormulaPart[]) =>
  parts.map((part) => (typeof part === "string" ? part : `<${part.tag}>${part.text}</${part.tag}>`)).join("");

const renderTr = async (node: ReactNode) => {
  const { LocaleProvider } = await import("@/components/i18n/LocaleProvider");
  const Wrapper = LocaleProvider as ComponentType<{ initialLocale: "tr" | "en"; children?: ReactNode }>;
  return renderToStaticMarkup(createElement(Wrapper, { initialLocale: "tr" }, node));
};

const sourceFiles = (dir: string): string[] =>
  fs.readdirSync(path.join(process.cwd(), dir), { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(file);
    return /\.tsx?$/.test(entry.name) ? [file] : [];
  });

describe("formula notation", () => {
  it("turns plain-text formulas into symbols, subscripts and superscripts", () => {
    expect(print(formatFormula("Delta P = f_D * (L / D) * (rho * v^2 / 2)"))).toBe(
      "ΔP = f<sub>D</sub> · (L / D) · (ρ · v<sup>2</sup> / 2)",
    );
  });

  it("leaves ordinary Turkish text alone", () => {
    expect(print(formatProse("Yüksek akma dayanımı her zaman daha güvenli olur mu?"))).toBe(
      "Yüksek akma dayanımı her zaman daha güvenli olur mu?",
    );
    expect(print(formatProse("Ön yük S_p'ye göre"))).toBe("Ön yük S<sub>p</sub>'ye göre");
  });

  it("keeps the yield strength symbol in one piece", () => {
    expect(print(formatFormula("S = R_p0.2 / sigma"))).toBe("S = R<sub>p0.2</sub> / σ");
    expect(print(formatProse("Akma dayanımı R_p0.2 ve R_p0,2 aynıdır"))).toBe(
      "Akma dayanımı R<sub>p0.2</sub> ve R<sub>p0,2</sub> aynıdır",
    );
  });

  it("keeps psi as a unit", () => {
    expect(formatFormula("1 psi = 6.895 kPa")).toEqual(["1 psi = 6.895 kPa"]);
    expect(formatProse("1 bar = 14.5 psi")).toEqual(["1 bar = 14.5 psi"]);
  });
});

describe("phone layout", () => {
  it("gives the text column a fixed share so that a wide table cannot push text off the screen", () => {
    for (const file of [
      "app/(blog)/blog/[slug]/page.tsx",
      "app/guides/[slug]/page.tsx",
      "app/glossary/[slug]/page.tsx",
      "app/(tools)/tools/[...slug]/page.tsx",
    ]) {
      const source = fs.readFileSync(path.join(process.cwd(), file), "utf8");
      const grids = source.match(/className="[^"]*\bgrid\b[^"]*lg:grid-cols-\[minmax[^"]*"/g) ?? [];
      expect(grids.length, file).toBeGreaterThan(0);
      for (const grid of grids) expect(grid, file).toContain("grid-cols-1");
    }
  });
});

describe("article compilation", () => {
  it("draws a formula on its own line at full size and leaves formulas in a sentence alone", async () => {
    const { compiledSource } = await serialize("Oran $a/b$ sabittir.\n\n$$\\frac{a}{b} = 2 \\qquad c = 3$$", mdxSerializeOptions);
    const formulas = [...compiledSource.matchAll(/application\/x-tex",\s*children: "([^"]+)"/g)].map((match) => match[1]);
    expect(formulas).toEqual(["a/b", "\\\\displaystyle \\\\frac{a}{b} = 2", "\\\\displaystyle c = 3"]);
  });

  it("keeps step and source lists that are written as props", async () => {
    const { compiledSource } = await serialize(
      '<StepList title="Adımlar" steps={["Torku gir", "Sonucu oku"]} />\n\n<Confidence references={["ISO 281"]} />',
      mdxSerializeOptions,
    );
    for (const text of ["Torku gir", "Sonucu oku", "ISO 281"]) expect(compiledSource).toContain(text);
  });

  it("links the table of contents to headings that contain several subscripts", () => {
    const [item] = extractToc("## 3. Service Factor (f_B or S_F)");
    expect(item.text).toBe("3. Service Factor (f_B or S_F)");
    expect(item.id).toBe(new GithubSlugger().slug("3. Service Factor (f_B or S_F)"));
  });
});

describe("one address per page", () => {
  it("does not put page or preset data into links that crawlers follow", () => {
    const offenders = [...sourceFiles("components"), ...sourceFiles("app"), ...sourceFiles("data")].filter((file) => {
      const source = fs.readFileSync(path.join(process.cwd(), file), "utf8");
      return /href=\{?`[^`]*\?(?:subject|presetId|category|type|d|b)=/.test(source);
    });
    expect(offenders).toEqual([]);
  });

  it("reads calculator values from the address fragment and ignores plain anchors", () => {
    expect(readHashParams("#d=12&P=1.75").get("P")).toBe("1.75");
    expect([...readHashParams("#support-form")]).toEqual([]);
  });
});

describe("default page output", () => {
  it("lists every material when no filter is set", async () => {
    const [{ default: MaterialsLibraryClient }, { materials }] = await Promise.all([
      import("@/components/materials/MaterialsLibraryClient"),
      import("@/src/data/materials"),
    ]);
    const html = await renderTr(createElement(MaterialsLibraryClient, { materials, locale: "tr" }));
    expect(html.match(/<tr\b/g)?.length).toBe(materials.length + 1);
  });

  it("gives a real result when both ends of a heat exchanger have the same temperature difference", async () => {
    const { default: HeatEnergyClient } = await import("@/app/(tools)/tools/heat-energy/Client");
    const html = await renderTr(createElement(HeatEnergyClient as ComponentType<Record<string, unknown>>, {}));
    expect(html).toContain("50.00 K");
    expect(html).not.toContain("NaN");
  });

  it("labels every result of the shared calculator page in both languages", () => {
    for (const tool of Object.values(toolRegistry)) {
      for (const label of Object.values(tool.resultLabels)) {
        expect(label.tr.length).toBeGreaterThan(0);
        expect(label.en.length).toBeGreaterThan(0);
      }
    }
  });
});
