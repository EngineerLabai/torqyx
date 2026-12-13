import { beforeAll, describe, expect, it, vi } from "vitest";
import type { MetadataRoute } from "next";
import { getRobotsConfig } from "@/lib/robots";
import { generateMetadata as generateMaterialsListMetadata } from "@/app/[locale]/materials/page";
import { generateMetadata as generateMaterialDetailMetadata } from "@/app/[locale]/materials/[id]/page";
import {
  MATERIALS_LIST_INDEXABLE,
  MATERIAL_BOILERPLATE_MAX_SHARE,
  MATERIAL_MIN_CORE_FIELDS,
  MATERIAL_MIN_UNIQUE_WORDS,
} from "@/config/indexing";
import { getMessages } from "@/utils/messages";
import { localizeMaterialSource, localizeMaterialStandard, materials, resolveMaterialNotes } from "@/src/data/materials";
import {
  CORE_MATERIAL_FIELDS,
  evaluateMaterialIndexability,
  getPopulatedCoreFieldCount,
  isMaterialIndexable,
  type MaterialIndexCandidate,
} from "@/utils/material-indexing";

vi.mock("server-only", () => ({}));

let sitemapEntries: MetadataRoute.Sitemap = [];

beforeAll(async () => {
  const { buildSitemapEntries } = await import("@/lib/sitemap-entries");
  sitemapEntries = await buildSitemapEntries();
}, 30000);

const buildRichParagraph = (wordPrefix: string, count: number) =>
  Array.from({ length: count }, (_, idx) => `${wordPrefix}${idx}`).join(" ") + ".";

describe("materials indexing quality gate", () => {
  it("exposes configurable thresholds and applies MATERIALS_LIST_INDEXABLE to list pages without robots.txt blocking", async () => {
    expect(MATERIALS_LIST_INDEXABLE).toBe(false);
    expect(MATERIAL_MIN_CORE_FIELDS).toBe(6);
    expect(MATERIAL_MIN_UNIQUE_WORDS).toBe(100);
    expect(MATERIAL_BOILERPLATE_MAX_SHARE).toBe(0.1);
    expect(CORE_MATERIAL_FIELDS).toHaveLength(8);

    const [robotsConfig, trListMeta, enListMeta] = await Promise.all([
      Promise.resolve(getRobotsConfig()),
      generateMaterialsListMetadata({ params: Promise.resolve({ locale: "tr" }) }),
      generateMaterialsListMetadata({ params: Promise.resolve({ locale: "en" }) }),
    ]);

    const rulesList = Array.isArray(robotsConfig.rules) ? robotsConfig.rules : [robotsConfig.rules];
    const disallowList = rulesList.flatMap((r) =>
      Array.isArray(r.disallow) ? r.disallow : r.disallow ? [r.disallow] : [],
    );
    expect(disallowList).not.toContain("/tr/materials/");
    expect(disallowList).not.toContain("/en/materials/");

    const trRobots = trListMeta.robots as { index?: boolean; follow?: boolean } | undefined;
    const enRobots = enListMeta.robots as { index?: boolean; follow?: boolean } | undefined;
    expect(trRobots?.index).toBe(false);
    expect(trRobots?.follow).toBe(true);
    expect(enRobots?.index).toBe(false);
    expect(enRobots?.follow).toBe(true);

    const sitemapPaths = new Set(sitemapEntries.map((entry) => new URL(entry.url).pathname));
    expect(sitemapPaths.has("/tr/materials")).toBe(false);
    expect(sitemapPaths.has("/en/materials")).toBe(false);
  });

  it("aligns detail page metadata and sitemap inclusion identically with isMaterialIndexable across all 221 entries", async () => {
    expect(materials).toHaveLength(221);
    const sitemapPaths = new Set(sitemapEntries.map((entry) => new URL(entry.url).pathname));

    for (const sampleId of ["s235jr", "astm-a48-class-30", "52100", "pa66"]) {
      const entry = materials.find((item) => item.id === sampleId);
      expect(entry).toBeDefined();
      for (const locale of ["tr", "en"] as const) {
        const expected = isMaterialIndexable(entry!, locale);
        const meta = await generateMaterialDetailMetadata({
          params: Promise.resolve({ locale, id: sampleId }),
        });
        const robotsMeta = meta.robots as { index?: boolean; follow?: boolean } | undefined;
        if (expected) {
          expect(robotsMeta?.index).not.toBe(false);
        } else {
          expect(robotsMeta?.index).toBe(false);
          expect(robotsMeta?.follow).toBe(true);
        }
        expect(meta.alternates?.canonical).toBe(`https://torqyx.com/${locale}/materials/${sampleId}`);
        expect(sitemapPaths.has(`/${locale}/materials/${sampleId}`)).toBe(expected);
      }
    }

    for (const material of materials) {
      expect(getPopulatedCoreFieldCount(material)).toBeLessThan(MATERIAL_MIN_CORE_FIELDS);
      for (const locale of ["tr", "en"] as const) {
        const indexable = isMaterialIndexable(material, locale);
        expect(sitemapPaths.has(`/${locale}/materials/${material.id}`)).toBe(indexable);
      }
    }
  });

  it("enforces core-field count, unique word count, >10% boilerplate exclusion, and English language rules", () => {
    const englishProse = buildRichParagraph("engineering", 110);
    const turkishProse =
      "Bu yapısal çelik yüksek akma dayanımı ve iyi kaynaklanabilirlik sunar " +
      buildRichParagraph("malzeme", 105);

    const passingMaterial: MaterialIndexCandidate = {
      id: "synthetic-pass",
      name: "Synthetic Pass Grade",
      standard: "EN 10025-2",
      category: "steel",
      density: 7850,
      E: 210,
      G: 81,
      yield: 355,
      UTS: 510,
      alpha: 12,
      hardness: 160,
      notesTr: turkishProse,
      notesEn: englishProse,
      sources: ["EN 10025-2"],
    };

    const corpusWithPassing = [...materials, passingMaterial];
    expect(getPopulatedCoreFieldCount(passingMaterial)).toBe(6);
    expect(isMaterialIndexable(passingMaterial, "tr", corpusWithPassing)).toBe(true);
    expect(isMaterialIndexable(passingMaterial, "en", corpusWithPassing)).toBe(true);

    // Fails when fewer than 6 core fields are populated
    const tooFewCore: MaterialIndexCandidate = {
      ...passingMaterial,
      id: "synthetic-few-core",
      hardness: null,
    };
    expect(getPopulatedCoreFieldCount(tooFewCore)).toBe(5);
    expect(isMaterialIndexable(tooFewCore, "tr", corpusWithPassing)).toBe(false);
    expect(isMaterialIndexable(tooFewCore, "en", corpusWithPassing)).toBe(false);

    // Fails when EN prose is still in Turkish or empty
    const turkishLeftInEn: MaterialIndexCandidate = {
      ...passingMaterial,
      id: "synthetic-tr-in-en",
      notesEn: turkishProse,
    };
    expect(isMaterialIndexable(turkishLeftInEn, "tr", corpusWithPassing)).toBe(true);
    expect(isMaterialIndexable(turkishLeftInEn, "en", corpusWithPassing)).toBe(false);

    const emptyEn: MaterialIndexCandidate = {
      ...passingMaterial,
      id: "synthetic-empty-en",
      notes: undefined,
      notesEn: "",
    };
    expect(isMaterialIndexable(emptyEn, "en", corpusWithPassing)).toBe(false);

    // Fails when 120 words come from a sentence repeated across >10% of the corpus
    const repeatedSentence = buildRichParagraph("boilerplate", 115);
    const boilerplateCorpus: MaterialIndexCandidate[] = Array.from({ length: 10 }, (_, idx) => ({
      ...passingMaterial,
      id: `synthetic-bp-${idx}`,
      notesTr: repeatedSentence,
      notesEn: repeatedSentence,
    }));
    const bpReport = evaluateMaterialIndexability(boilerplateCorpus[0], "en", boilerplateCorpus);
    expect(bpReport.proseTotalWords).toBeGreaterThanOrEqual(100);
    expect(bpReport.uniqueWords).toBe(0);
    expect(bpReport.indexable).toBe(false);
  });

  it("localizes all 221 material notes, generic standards/sources, and nominal-value disclaimers for TR and EN", async () => {
    const trMsg = getMessages("tr").pages.materials;
    const enMsg = getMessages("en").pages.materials;

    expect(trMsg.disclaimer).toBe(
      "Değerler tipik/nominal değerlerdir; ısıl işlem, ürün formu ve tedarikçiye göre değişebilir. Tasarımda ilgili standardı veya üretici verisini kullanın.",
    );
    expect(enMsg.disclaimer).toBe(
      "Values are typical/nominal and may vary with heat treatment, product form and supplier. Use the relevant standard or manufacturer data for design.",
    );
    expect(trMsg.detail.useSanity).not.toContain("Sanity Check");

    for (const material of materials) {
      expect(typeof material.notes).toBe("object");
      const trNote = resolveMaterialNotes(material.notes, "tr");
      const enNote = resolveMaterialNotes(material.notes, "en");
      expect(trNote.length, `${material.id} missing TR note`).toBeGreaterThan(0);
      expect(enNote.length, `${material.id} missing EN note`).toBeGreaterThan(0);
      expect(trNote, `${material.id} still uses English note on TR`).not.toBe(enNote);
      expect(trNote).not.toMatch(/\bTypical\b|\bdependent\b|\bHardened bearing\b/i);

      const trStandard = localizeMaterialStandard(material.standard, "tr");
      expect(trStandard).not.toBe("Tool steel");
      for (const source of material.sources ?? []) {
        const trSource = localizeMaterialSource(source, "tr");
        expect(trSource).not.toBe("Material datasheets");
        expect(trSource).not.toBe("Composite datasheets");
      }
    }
  });
});
