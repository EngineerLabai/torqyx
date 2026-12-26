import fs from "node:fs";
import path from "node:path";
import { describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { MOVED_PATHS } from "@/config/moved-paths";
import {
  GLOSSARY_GROUPS,
  GLOSSARY_LINK_LABELS,
  GLOSSARY_TERMS,
  getGlossaryTermPath,
  isStandaloneGlossaryTerm,
} from "@/data/glossary-terms";
import threadsData from "@/data/reference/threads.json";
import { REFERENCE_TABLE_METADATA } from "@/data/reference-tables-meta";
import {
  CLEARANCE_HOLES,
  COARSE_THREADS,
  FINE_THREADS,
  getBlindHoleDepth,
  getThreadGeometry,
} from "@/lib/reference/metric-threads";
import proxy from "@/proxy";
import { localePath, resolveInternalPath } from "@/utils/locale-path";

vi.mock("server-only", () => ({}));

const ROOT = process.cwd();
const LOCALES = ["tr", "en"] as const;
const splitTarget = (target: string) => {
  const [pathname, fragment] = target.split("#");
  return { pathname, fragment };
};

const readMdx = (dir: "blog" | "guides") =>
  fs
    .readdirSync(path.join(ROOT, "content", dir))
    .filter((name) => name.endsWith(".mdx"))
    .map((name) => ({ name: `${dir}/${name}`, body: fs.readFileSync(path.join(ROOT, "content", dir, name), "utf8") }));

describe("merged pages", () => {
  it.each(LOCALES)("sends every old address straight to a live page [%s]", (locale) => {
    for (const [oldPath, target] of Object.entries(MOVED_PATHS)) {
      const { pathname, fragment } = splitTarget(target);
      expect(MOVED_PATHS[pathname], `${oldPath} -> ${pathname} is itself moved`).toBeUndefined();

      const oldUrl = `https://torqyx.com${localePath(locale, oldPath)}`;
      const response = proxy(new NextRequest(oldUrl));
      expect(response.status, oldUrl).toBe(301);

      const location = new URL(response.headers.get("location") ?? "");
      expect(location.pathname, oldUrl).toBe(localePath(locale, pathname));
      expect(location.hash, oldUrl).toBe(fragment ? `#${fragment}` : "");

      const next = proxy(new NextRequest(`https://torqyx.com${location.pathname}`));
      expect(next.status, `${oldUrl} second hop`).toBe(200);
      expect(next.headers.get("location")).toBeNull();
    }
  });

  it("points only at pages that exist in both languages", () => {
    const tables = new Set<string>(REFERENCE_TABLE_METADATA.map((table) => table.path));
    const termIds = new Set(GLOSSARY_TERMS.map((term) => term.id));

    for (const target of Object.values(MOVED_PATHS)) {
      const { pathname, fragment } = splitTarget(target);
      const content = /^\/(blog|guides)\/([^/]+)$/.exec(pathname);
      if (content) {
        for (const locale of LOCALES) {
          expect(fs.existsSync(path.join(ROOT, "content", content[1], `${content[2]}.${locale}.mdx`)), target).toBe(true);
        }
      } else if (pathname.startsWith("/reference/")) {
        expect(tables.has(pathname), target).toBe(true);
      } else if (pathname.startsWith("/tools/")) {
        const segments = pathname.split("/").slice(1);
        const candidates = ["app/(tools)", "app/[locale]/(tools)"].map((base) => path.join(ROOT, base, ...segments, "page.tsx"));
        expect(candidates.some((file) => fs.existsSync(file)), target).toBe(true);
      } else {
        expect(["/reference", "/glossary"], target).toContain(pathname);
        if (fragment) expect(termIds.has(fragment), target).toBe(true);
      }
    }
  });

  it("leaves no content link on an address that redirects", () => {
    for (const file of [...readMdx("blog"), ...readMdx("guides")]) {
      for (const match of file.body.matchAll(/\]\((\/[^)\s]+)\)|href="(\/[^"]+)"/g)) {
        const link = (match[1] ?? match[2]).split(/[?#]/)[0];
        expect(MOVED_PATHS[resolveInternalPath(link)], `${file.name}: ${link}`).toBeUndefined();
      }
    }
  });
});

describe("glossary", () => {
  it("defines each term once, in both languages, with a working link", () => {
    const ids = GLOSSARY_TERMS.map((term) => term.id);
    const groups = new Set(GLOSSARY_GROUPS.map((group) => group.id));
    expect(new Set(ids).size).toBe(ids.length);

    for (const term of GLOSSARY_TERMS) {
      expect(groups.has(term.group), term.id).toBe(true);
      for (const locale of LOCALES) {
        expect(term[locale].term.length, term.id).toBeGreaterThan(1);
        expect(term[locale].definition.length, `${locale} ${term.id}`).toBeGreaterThan(60);
      }
      if (term.href) {
        expect(GLOSSARY_LINK_LABELS[term.href], `${term.id} -> ${term.href}`).toBeDefined();
        expect(MOVED_PATHS[term.href], term.href).toBeUndefined();
      }
      if (isStandaloneGlossaryTerm(term.id)) {
        expect(getGlossaryTermPath(term.id)).toBe(`/glossary/${term.id}`);
        for (const locale of LOCALES) {
          expect(fs.existsSync(path.join(ROOT, "content", "glossary", `${term.id}.${locale}.mdx`)), term.id).toBe(true);
        }
      } else {
        expect(MOVED_PATHS[`/glossary/${term.id}`], term.id).toBeDefined();
      }
    }
  });
});

describe("glossary count in the menus", () => {
  it.each(LOCALES)("matches the number of terms [%s]", (locale) => {
    const messages = fs.readFileSync(path.join(ROOT, "messages", `${locale}.json`), "utf8");
    const counts = [...messages.matchAll(/(\d+) (?:terimin|terms)\b/g)].map((match) => Number(match[1]));
    expect(counts.length).toBeGreaterThan(0);
    for (const count of counts) expect(count).toBe(GLOSSARY_TERMS.length);
  });
});

describe("article text", () => {
  it.each(LOCALES)("does not repeat a paragraph in two articles or guides [%s]", (locale) => {
    const seen = new Map<string, string>();
    for (const file of [...readMdx("blog"), ...readMdx("guides")].filter((item) => item.name.endsWith(`.${locale}.mdx`))) {
      const body = file.body.replace(/^\uFEFF?---[\s\S]*?\n---/, "");
      const sentences = body
        .split(/\r?\n/)
        // Tables, components, headings, links and standard titles repeat by nature.
        .filter((line) => !/^\s*(?:[|<>#$`]|[-*] \[|[-*] \**(?:ISO|DIN|EN|VDI|IEC|ASTM|ASME|ANSI|AGMA|SAE)\b)/.test(line))
        .flatMap((line) => line.split(/(?<=[.!?])\s+/))
        .map((sentence) => sentence.replace(/[*_`]/g, "").trim())
        .filter((sentence) => sentence.length > 90);

      for (const sentence of new Set(sentences)) {
        // Only the note that labels made-up scenarios may appear in more than one guide.
        if (/^(?:Bu senaryo, yöntemin|This scenario was made up)/.test(sentence)) continue;
        expect(seen.get(sentence), `"${sentence}" is in ${file.name} and`).toBeUndefined();
        seen.set(sentence, file.name);
      }
    }
  });

  it("labels example scenarios and presents none of them as a real case", () => {
    for (const file of readMdx("guides")) {
      expect(file.body, file.name).not.toMatch(/Vaka özeti|Gerçek Dünya Vaka|Case summary|Real-World Case/i);
      if (/^## (?:Örnek senaryo|Example scenario)/m.test(file.body)) {
        expect(file.body, file.name).toMatch(/kurgulanmıştır|was made up/);
      }
    }
  });
});

describe("metric thread table", () => {
  it("matches the ISO 898-1 stress areas and ISO 724 diameters", () => {
    const isoStressAreas: Record<number, number> = {
      3: 5.03, 4: 8.78, 5: 14.2, 6: 20.1, 8: 36.6, 10: 58, 12: 84.3, 14: 115, 16: 157, 18: 192,
      20: 245, 22: 303, 24: 353, 27: 459, 30: 561, 33: 694, 36: 817,
    };
    for (const thread of COARSE_THREADS) {
      const { stressArea } = getThreadGeometry(thread);
      expect(Math.abs(stressArea / isoStressAreas[thread.nominal] - 1), thread.label).toBeLessThan(0.005);
    }

    const m12 = getThreadGeometry({ nominal: 12, pitch: 1.75 });
    expect(m12.pitchDiameter).toBeCloseTo(10.863, 3);
    expect(m12.boltMinorDiameter).toBeCloseTo(9.853, 3);
    expect(m12.nutMinorDiameter).toBeCloseTo(10.106, 3);
  });

  it("keeps tap drills near d - P and ISO 273 holes in order", () => {
    for (const thread of [...COARSE_THREADS, ...FINE_THREADS]) {
      expect(Math.abs(thread.tapDrill - (thread.nominal - thread.pitch)), thread.label).toBeLessThanOrEqual(0.06);
      const hole = CLEARANCE_HOLES[thread.nominal];
      expect(hole.close).toBeGreaterThan(thread.nominal);
      expect(hole.normal).toBeGreaterThan(hole.close);
      expect(hole.loose).toBeGreaterThan(hole.normal);
    }
    expect(CLEARANCE_HOLES[16]).toEqual({ close: 17, normal: 17.5, loose: 18.5 });
  });

  it("agrees with the dataset used by search and the reference page", () => {
    expect(threadsData.rows.map((row) => row.size)).toEqual(COARSE_THREADS.map((thread) => thread.label));
    threadsData.rows.forEach((row, index) => {
      const thread = COARSE_THREADS[index];
      const hole = CLEARANCE_HOLES[thread.nominal];
      expect([row.pitch, row.tapDrill, row.clearanceClose, row.clearanceNormal, row.clearanceLoose], row.size).toEqual([
        thread.pitch, thread.tapDrill, hole.close, hole.normal, hole.loose,
      ]);
      expect(Math.abs(row.stressArea - getThreadGeometry(thread).stressArea), row.size).toBeLessThan(0.06);
    });
  });

  it("adds tap run-out to the blind hole depth", () => {
    expect(getBlindHoleDepth({ nominal: 8, pitch: 1.25 }, 1)).toEqual({ threadDepth: 8, drillDepth: 14.5 });
    expect(getBlindHoleDepth({ nominal: 6, pitch: 1 }, 1.5)).toEqual({ threadDepth: 9, drillDepth: 14 });
  });
});
