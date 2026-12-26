import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { localizeDecimals } from "@/utils/number-format";

const ROOT = process.cwd();

describe("Turkish decimal comma", () => {
  it("changes the point only in Turkish text", () => {
    expect(localizeDecimals("M8 × 1.25", "tr")).toBe("M8 × 1,25");
    expect(localizeDecimals("0.08–0.16", "tr")).toBe("0,08–0,16");
    expect(localizeDecimals("M8 × 1.25", "en")).toBe("M8 × 1.25");
  });

  it("is used for every value with a unit in articles, guides, glossary and calculator texts", () => {
    const files = ["content/blog", "content/guides", "content/glossary", "data/tool-content"].flatMap((dir) =>
      fs
        .readdirSync(path.join(ROOT, dir))
        .filter((name) => name.endsWith(".tr.mdx"))
        .map((name) => path.join(dir, name)),
    );
    // Three digits after the point are thousands in Turkish, so they are left out.
    const point = /(?<![\d.,A-Za-z/#_-])\d{1,3}\.\d{1,2}\s*(?:MPa|GPa|kN|N·m|mm|bar|kPa|kW|m\/s|µm)(?![A-Za-z])/;
    for (const file of files) {
      const body = fs.readFileSync(path.join(ROOT, file), "utf8");
      expect(point.exec(body)?.[0], file).toBeUndefined();
    }
  });
});
