import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ARTICLE_FIGURE_SLUGS } from "@/lib/assets";
import { FIGURES, renderFigure } from "../scripts/generate-article-figures.mjs";

const ROOT = process.cwd();
const LOCALES = ["tr", "en"] as const;
const read = (...parts: string[]) => fs.readFileSync(path.join(ROOT, ...parts), "utf8").replace(/\r\n/g, "\n");

describe("article figures", () => {
  it("covers every article", () => {
    const articles = fs
      .readdirSync(path.join(ROOT, "content", "blog"))
      .filter((name) => name.endsWith(".tr.mdx"))
      .map((name) => name.replace(/\.tr\.mdx$/, ""));
    expect(Object.keys(FIGURES).sort()).toEqual(articles.sort());
    expect([...ARTICLE_FIGURE_SLUGS].sort()).toEqual(articles);
  });

  it.each(LOCALES)("shows the drawing in the language of the page, with alt text and caption [%s]", (locale) => {
    for (const slug of ARTICLE_FIGURE_SLUGS) {
      const images = [...read("content", "blog", `${slug}.${locale}.mdx`).matchAll(/<Image src="([^"]+)" alt="([^"]+)"[^>]*caption="([^"]+)"/g)];
      expect(images.length, slug).toBe(1);
      const [, src, alt, caption] = images[0];
      expect(src).toBe(`/images/blog/${slug}.${locale}.svg`);
      expect(alt.length, slug).toBeGreaterThan(40);
      expect(caption.length, slug).toBeGreaterThan(20);
    }
  });

  it.each(LOCALES)("has files that match the drawing code [%s]", (locale) => {
    for (const slug of ARTICLE_FIGURE_SLUGS) {
      expect(read("public", "images", "blog", `${slug}.${locale}.svg`), `${slug}: run node scripts/generate-article-figures.mjs`).toBe(renderFigure(slug, locale));
    }
  });
});
