import { describe, expect, it, vi } from "vitest";
import {
  BRAND_TITLE_SUFFIX,
  SEO_DESCRIPTION_MAX_LENGTH,
  SEO_TITLE_MAX_LENGTH,
  buildPageMetadata,
  resolveSeoTitle,
} from "@/utils/metadata";
import { buildGlossarySeoTitle, extractGlossaryFormulas, stripParentheticalQualifiers } from "@/utils/glossary-seo";
import { buildToolMetadata, buildToolSeo } from "@/utils/tool-seo";
import { toolCatalog, getToolCopy } from "@/tools/_shared/catalog";
import { TOOL_CATEGORIES } from "@/data/tool-categories";
import { getContentItems } from "@/utils/content";
import type { Locale } from "@/utils/locale";

vi.mock("server-only", () => ({}));

const extractNextTitleString = (nextTitle: unknown): string => {
  if (typeof nextTitle === "string") return nextTitle;
  if (nextTitle && typeof nextTitle === "object" && "absolute" in nextTitle) {
    return String((nextTitle as { absolute: string }).absolute);
  }
  return "";
};

const stripBrandSuffix = (fullTitle: string): string =>
  fullTitle.endsWith(BRAND_TITLE_SUFFIX)
    ? fullTitle.slice(0, fullTitle.length - BRAND_TITLE_SUFFIX.length)
    : fullTitle;

const countOccurrences = (haystack: string, needle: string): number => {
  if (!needle) return 0;
  let count = 0;
  let idx = 0;
  const h = haystack.toLocaleLowerCase("tr-TR");
  const n = needle.toLocaleLowerCase("tr-TR");
  while (true) {
    const found = h.indexOf(n, idx);
    if (found === -1) break;
    count++;
    idx = found + n.length;
  }
  return count;
};

describe("SEO title & description generation (no truncation, no repeats, unique per locale)", () => {
  it("never truncates titles or descriptions and manages | TORQYX suffix based on 60-char budget", () => {
    const short = buildPageMetadata({
      title: "M12 10.9 Cıvata Sıkma Torku: Hesap ve Tablo",
      description: "Kısa test açıklaması",
      path: "/blog/test-short",
      locale: "tr",
    });
    expect(short.title).toBe("M12 10.9 Cıvata Sıkma Torku: Hesap ve Tablo");
    expect(short.openGraph?.title).toBe("M12 10.9 Cıvata Sıkma Torku: Hesap ve Tablo | TORQYX");
    expect(short.twitter?.title).toBe("M12 10.9 Cıvata Sıkma Torku: Hesap ve Tablo | TORQYX");

    const over60WithBrand = "Dinamik ve Statik Yük Kapasitesi: C ve C0 Değerleri Ne Anlama Gelir?";
    const longDesc =
      "A".repeat(175) + " mühendislik açıklaması burada hiçbir şekilde kesilmeden tam metin olarak korunmalıdır.";
    const longMeta = buildPageMetadata({
      title: over60WithBrand,
      description: longDesc,
      path: "/blog/test-long",
      locale: "tr",
    });
    expect(longMeta.title).toEqual({ absolute: over60WithBrand });
    expect(longMeta.openGraph?.title).toBe(over60WithBrand);
    expect(longMeta.twitter?.title).toBe(over60WithBrand);
    expect(longMeta.description).toBe(longDesc);

    const metaWithSeoDesc = buildPageMetadata({
      title: "Kısa Başlık",
      description: "Uzun görünen sayfa açıklaması " + "B".repeat(170),
      seoDescription: "Özel kısa SEO açıklaması.",
      path: "/blog/test-seo-desc",
      locale: "tr",
    });
    expect(metaWithSeoDesc.description).toBe("Özel kısa SEO açıklaması.");
    expect(metaWithSeoDesc.openGraph?.description).toBe("Özel kısa SEO açıklaması.");
    expect(metaWithSeoDesc.twitter?.description).toBe("Özel kısa SEO açıklaması.");
  });

  it("drops glossary parenthetical qualifiers only when | TORQYX overflows 60 characters", () => {
    const additive = buildGlossarySeoTitle({
      title: "Eklemeli imalat (3D baskı)",
      content: "Örnek tanım.",
      locale: "tr",
    });
    expect(additive).toBe("Eklemeli imalat nedir? Tanımı ve Kullanımı");
    expect(`${additive}${BRAND_TITLE_SUFFIX}`.length).toBeLessThanOrEqual(SEO_TITLE_MAX_LENGTH);

    const backlash = buildGlossarySeoTitle({
      title: "Dişli boşluğu (backlash)",
      content: "Örnek tanım.",
      locale: "tr",
    });
    expect(backlash).toBe("Dişli boşluğu (backlash) nedir? Tanımı ve Kullanımı");
    expect(`${backlash}${BRAND_TITLE_SUFFIX}`.length).toBeLessThanOrEqual(SEO_TITLE_MAX_LENGTH);

    const withFormula = buildGlossarySeoTitle({
      title: "Backlash in Gear Systems",
      content: '<Formula label="j">j = 0.04 m</Formula>',
      locale: "en",
    });
    expect(withFormula).toBe("What is Backlash in Gear Systems? Definition and Formula");
  });

  it.each(["tr", "en"] as const)(
    "produces exact, untruncated, non-repeating, unique titles across all collections [%s]",
    async (locale: Locale) => {
      const [blogs, guides, glossary] = await Promise.all([
        getContentItems("blog", { locale, includeDrafts: true }),
        getContentItems("guides", { locale, includeDrafts: true }),
        getContentItems("glossary", { locale, includeDrafts: true }),
      ]);

      const seenTitles = new Map<string, string>();
      const registerUnique = (fullTitle: string, description: string | null | undefined, sourceId: string) => {
        const key = stripBrandSuffix(fullTitle).toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");
        const previous = seenTitles.get(key);
        expect(previous, `Duplicate title "${key}" between ${previous} and ${sourceId}`).toBeUndefined();
        seenTitles.set(key, sourceId);

        expect(fullTitle.endsWith("...")).toBe(false);
        expect(fullTitle.endsWith("…")).toBe(false);
        expect(
          fullTitle.length,
          `Title > ${SEO_TITLE_MAX_LENGTH} chars (${fullTitle.length}) at ${sourceId}: "${fullTitle}"`,
        ).toBeLessThanOrEqual(SEO_TITLE_MAX_LENGTH);

        const descText = String(description ?? "");
        expect(
          descText.length,
          `Description > ${SEO_DESCRIPTION_MAX_LENGTH} chars (${descText.length}) at ${sourceId}: "${descText}"`,
        ).toBeLessThanOrEqual(SEO_DESCRIPTION_MAX_LENGTH);
      };

      // 1. Tools
      for (const tool of toolCatalog) {
        const copy = getToolCopy(tool, locale);
        const expectedBase = (copy.seoTitle?.trim() || copy.title).trim();
        const seo = buildToolSeo(tool.id, locale);
        const meta = buildToolMetadata(tool.id, locale);
        const resolved = resolveSeoTitle({
          title: expectedBase,
          seoTitle: copy.seoTitle,
          locale,
        });

        expect(seo.title).toBe(expectedBase);
        expect(extractNextTitleString(meta.title)).toBe(expectedBase);
        expect(meta.openGraph?.title).toBe(resolved.fullTitle);
        expect(meta.twitter?.title).toBe(resolved.fullTitle);
        expect(meta.description).toBe((copy.seoDescription?.trim() || copy.description).replace(/\s+/g, " ").trim());
        registerUnique(resolved.fullTitle, meta.description, `tool:${tool.id}`);
      }

      // Tool categories
      for (const cat of TOOL_CATEGORIES) {
        const meta = buildPageMetadata({
          title: cat.seoTitle[locale],
          description: cat.seoDescription[locale],
          path: `/tools/${cat.slug}`,
          locale,
        });
        const resolved = resolveSeoTitle({ title: cat.seoTitle[locale], locale });
        expect(extractNextTitleString(meta.title)).toBe(resolved.baseTitle);
        registerUnique(resolved.fullTitle, meta.description, `category:${cat.slug}`);
      }

      // 2. Guides
      for (const guide of guides) {
        const expectedBase = (guide.seoTitle?.trim() || guide.title).trim();
        const meta = buildPageMetadata({
          title: guide.title,
          seoTitle: guide.seoTitle,
          description: guide.description,
          seoDescription: guide.seoDescription,
          path: `/guides/${guide.slug}`,
          locale,
        });
        const resolved = resolveSeoTitle({ title: guide.title, seoTitle: guide.seoTitle, locale });

        expect(extractNextTitleString(meta.title)).toBe(expectedBase);
        expect(meta.openGraph?.title).toBe(resolved.fullTitle);
        expect(meta.description).toBe((guide.seoDescription?.trim() || guide.description).replace(/\s+/g, " ").trim());
        registerUnique(resolved.fullTitle, meta.description, `guide:${guide.slug}`);
      }

      // 3. Blog posts
      for (const post of blogs) {
        const expectedBase = (post.seoTitle?.trim() || post.title).trim();
        const meta = buildPageMetadata({
          title: post.title,
          seoTitle: post.seoTitle,
          description: post.description,
          seoDescription: post.seoDescription,
          path: `/blog/${post.slug}`,
          locale,
        });
        const resolved = resolveSeoTitle({ title: post.title, seoTitle: post.seoTitle, locale });

        expect(extractNextTitleString(meta.title)).toBe(expectedBase);
        expect(meta.openGraph?.title).toBe(resolved.fullTitle);
        expect(meta.description).toBe((post.seoDescription?.trim() || post.description).replace(/\s+/g, " ").trim());
        registerUnique(resolved.fullTitle, meta.description, `blog:${post.slug}`);
      }

      // 4. Glossary terms
      for (const term of glossary) {
        const expectedBase = buildGlossarySeoTitle({
          title: term.title,
          seoTitle: term.seoTitle,
          content: term.content,
          locale,
        });
        const meta = buildPageMetadata({
          title: expectedBase,
          description: term.description,
          seoDescription: term.seoDescription,
          path: `/glossary/${term.slug}`,
          locale,
        });
        const resolved = resolveSeoTitle({ title: expectedBase, locale });

        expect(extractNextTitleString(meta.title)).toBe(expectedBase);
        expect(meta.openGraph?.title).toBe(resolved.fullTitle);
        expect(meta.description).toBe((term.seoDescription?.trim() || term.description).replace(/\s+/g, " ").trim());

        const bareTermName = stripParentheticalQualifiers(term.title);
        expect(
          countOccurrences(expectedBase, bareTermName),
          `Glossary title "${expectedBase}" repeated term "${bareTermName}"`,
        ).toBe(1);

        const hasFormula = extractGlossaryFormulas(term.content).length > 0;
        if (locale === "tr") {
          expect(expectedBase).toContain(hasFormula ? "Tanım ve Formül" : "Tanımı ve Kullanımı");
        } else {
          expect(expectedBase).toContain(hasFormula ? "Definition and Formula" : "Definition and Uses");
        }

        registerUnique(resolved.fullTitle, meta.description, `glossary:${term.slug}`);
      }
    },
  );

  it("preserves IP-2 titles without reintroducing VDI 2230 standard claims", async () => {
    const boltTr = buildToolSeo("bolt-calculator", "tr");
    const boltEn = buildToolSeo("bolt-calculator", "en");
    expect(boltTr.title).toBe("Cıvata Ön Yük ve Sıkma Torku Hesaplayıcı");
    expect(boltEn.title).toBe("Bolt Preload and Tightening Torque Calculator");
    expect(boltTr.title).not.toMatch(/VDI 2230 standardında/i);

    const [trPosts, enPosts] = await Promise.all([
      getContentItems("blog", { locale: "tr" }),
      getContentItems("blog", { locale: "en" }),
    ]);

    const m12Tr = trPosts.find((p) => p.slug === "m12-10-9-civata-sikma-torku-hesaplama");
    const m12En = enPosts.find((p) => p.slug === "m12-10-9-civata-sikma-torku-hesaplama");
    const vdiTr = trPosts.find((p) => p.slug === "civata-on-yuku-vdi-2230");
    const vdiEn = enPosts.find((p) => p.slug === "civata-on-yuku-vdi-2230");

    expect(m12Tr?.title).toBe("M12 10.9 Cıvata Sıkma Torku: Hesap ve Tablo");
    expect(m12En?.title).toBe("M12 10.9 Bolt Tightening Torque: Calculation & Table");
    expect(vdiTr?.title).toBe("Cıvata Ön Yükü ve Sıkma Torku: VDI 2230 Tablosu");
    expect(vdiEn?.title).toBe("Bolt Preload and Tightening Torque: VDI 2230 Table");
  });

  it("never shows a Turkish search title on an English calculator page", () => {
    for (const tool of toolCatalog.filter((item) => item.seoTitle)) {
      expect(getToolCopy(tool, "tr").seoTitle, tool.id).toBe(tool.seoTitle);
      expect(getToolCopy(tool, "en").seoTitle, tool.id).not.toBe(tool.seoTitle);
      expect(getToolCopy(tool, "en").seoDescription, tool.id).not.toBe(tool.seoDescription);
    }
  });
});
