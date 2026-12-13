import fs from "node:fs";
import path from "node:path";
import { PassThrough } from "node:stream";
import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToPipeableStream } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import proxy from "@/proxy";
import {
  SITE_ORGANIZATION_JSONLD_ID,
  SITE_WEBSITE_JSONLD_ID,
  getAuthorJsonLdRef,
  getPublisherJsonLdRef,
  getWebsiteJsonLdRef,
} from "@/config/author";
import { ORGANIZATION_DESCRIPTION, ORGANIZATION_KNOWS_ABOUT, SITE_CONTACT_EMAIL } from "@/config/brand";
import { buildRootStructuredDataGraph } from "@/lib/structured-data";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");

vi.mock("server-only", () => ({}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));

function renderHtmlAsync(element: ReactNode): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = new PassThrough();
    const chunks: Buffer[] = [];
    stream.on("data", (chunk: Buffer) => chunks.push(chunk));
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    stream.on("error", reject);
    const { pipe } = renderToPipeableStream(element, {
      onAllReady() {
        pipe(stream);
      },
      onError(err) {
        reject(err);
      },
    });
  });
}

function extractAllJsonLdBlocks(html: string): Array<Record<string, unknown>> {
  const matches = html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
  const out: Array<Record<string, unknown>> = [];
  for (const m of matches) {
    out.push(JSON.parse(m[1]) as Record<string, unknown>);
  }
  return out;
}

function collectNodes(block: Record<string, unknown>): Array<Record<string, unknown>> {
  if (Array.isArray(block["@graph"])) {
    return block["@graph"] as Array<Record<string, unknown>>;
  }
  return [block];
}

function collectIdReferences(value: unknown, parentKey = "", out: Array<{ key: string; id: string }> = []) {
  if (!value || typeof value !== "object") return out;
  if (Array.isArray(value)) {
    value.forEach((item) => collectIdReferences(item, parentKey, out));
    return out;
  }
  const obj = value as Record<string, unknown>;
  const keys = Object.keys(obj);
  if (keys.length === 1 && keys[0] === "@id" && typeof obj["@id"] === "string") {
    out.push({ key: parentKey, id: obj["@id"] });
    return out;
  }
  for (const [k, v] of Object.entries(obj)) {
    collectIdReferences(v, k, out);
  }
  return out;
}

describe("Structured data integrity, root @graph, logo, and schema policies", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localeMock.mockResolvedValue("tr");
  });

  it("ensures /images/logo.png is square PNG >= 112x112 <= 20KB and /logo.png 308s to it", () => {
    const logoPath = path.join(process.cwd(), "public", "images", "logo.png");
    expect(fs.existsSync(logoPath)).toBe(true);
    const buf = fs.readFileSync(logoPath);
    expect(buf.length).toBeLessThanOrEqual(20 * 1024);
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    expect(width).toBeGreaterThanOrEqual(112);
    expect(width).toBe(height);

    const res = proxy(new NextRequest("https://torqyx.com/logo.png"));
    expect(res.status).toBe(308);
    expect(new URL(res.headers.get("location") ?? "").pathname).toBe("/images/logo.png");
  });

  it("builds root @graph with #organization, #engineering-team, and #website without sameAs, founder, or SearchAction", () => {
    for (const locale of ["tr", "en"] as const) {
      const root = buildRootStructuredDataGraph(locale);
      expect(root["@context"]).toBe("https://schema.org");
      const graph = root["@graph"] as Array<Record<string, unknown>>;
      const org = graph.find((n) => n["@id"] === SITE_ORGANIZATION_JSONLD_ID);
      const team = graph.find((n) => n["@id"] === getAuthorJsonLdRef()["@id"]);
      const website = graph.find((n) => n["@id"] === SITE_WEBSITE_JSONLD_ID);

      expect(org).toMatchObject({
        "@type": "Organization",
        name: "TORQYX",
        url: "https://torqyx.com",
        foundingDate: "2026",
        description: ORGANIZATION_DESCRIPTION[locale],
        logo: {
          "@type": "ImageObject",
          url: "https://torqyx.com/images/logo.png",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: SITE_CONTACT_EMAIL,
          url: locale === "tr" ? "https://torqyx.com/tr/iletisim" : "https://torqyx.com/en/contact",
          availableLanguage: ["tr", "en"],
        },
      });
      expect(org?.sameAs).toBeUndefined();
      expect(org?.founder).toBeUndefined();
      expect(Array.isArray(org?.knowsAbout)).toBe(true);
      expect((org?.knowsAbout as string[]).length).toBeLessThanOrEqual(10);
      expect(org?.knowsAbout).toEqual([...ORGANIZATION_KNOWS_ABOUT[locale]]);

      expect(team).toMatchObject({
        "@type": "Organization",
        "@id": "https://torqyx.com/#engineering-team",
        parentOrganization: { "@id": SITE_ORGANIZATION_JSONLD_ID },
      });

      expect(website).toMatchObject({
        "@type": "WebSite",
        "@id": SITE_WEBSITE_JSONLD_ID,
        url: "https://torqyx.com",
        inLanguage: locale === "tr" ? "tr-TR" : "en-US",
        publisher: getPublisherJsonLdRef(),
      });
      expect(website?.potentialAction).toBeUndefined();
    }
  });

  it("validates JSON-LD across all page types (home, blog, guide, tool, tool-guide, reference tables, glossary, faq, about, contact)", async () => {
    const [
      { LocaleProvider },
      { default: HomePage },
      { default: BlogPostPage },
      { default: GuidePage },
      { default: ToolGuideOrReportRoute },
      { default: ToolSeo },
      { default: BoltTorqueTablePage },
      { default: MetricThreadDimensionsPage },
      { default: GlossaryPage },
      { default: FaqPage },
      { default: AboutPage },
      { default: ContactPage },
    ] = await Promise.all([
      import("@/components/i18n/LocaleProvider"),
      import("@/app/page"),
      import("@/app/(blog)/blog/[slug]/page"),
      import("@/app/guides/[slug]/page"),
      import("@/app/(tools)/tools/[...slug]/page"),
      import("@/components/tools/ToolSeo"),
      import("@/app/reference/civata-sikma-torku-tablosu/page"),
      import("@/app/reference/metrik-dis-olculeri-tablosu/page"),
      import("@/app/glossary/[slug]/page"),
      import("@/app/faq/page"),
      import("@/app/hakkinda/page"),
      import("@/app/iletisim/page"),
    ]);

    const LocaleWrapper = LocaleProvider as ComponentType<{
      initialLocale: "tr" | "en";
      children?: ReactNode;
    }>;

    for (const locale of ["tr", "en"] as const) {
      localeMock.mockResolvedValue(locale);
      const rootGraph = buildRootStructuredDataGraph(locale);
      const rootDefinedIds = new Set(
        (rootGraph["@graph"] as Array<Record<string, unknown>>)
          .flatMap((n) => {
            const ids = [String(n["@id"] ?? "")];
            if (n.logo && typeof n.logo === "object" && "@id" in n.logo) {
              ids.push(String((n.logo as Record<string, unknown>)["@id"]));
            }
            return ids;
          })
          .filter(Boolean),
      );

      const pageElements: Array<{ label: string; node: ReactNode; expectedTypes: string[] }> = [
        { label: "home", node: await HomePage(), expectedTypes: ["WebPage"] },
        {
          label: "blog",
          node: await BlogPostPage({ params: Promise.resolve({ slug: "civata-on-yuku-vdi-2230" }) }),
          expectedTypes: ["BlogPosting", "BreadcrumbList"],
        },
        {
          label: "guide",
          node: await GuidePage({ params: Promise.resolve({ slug: "kama-tasarimi-101" }) }),
          expectedTypes: ["TechArticle", "BreadcrumbList"],
        },
        {
          label: "tool",
          node: createElement(ToolSeo, { toolId: "bolt-calculator", locale }),
          expectedTypes: ["WebApplication", "BreadcrumbList"],
        },
        {
          label: "tool-guide",
          node: await ToolGuideOrReportRoute({ params: Promise.resolve({ slug: ["bolt-calculator", "guide"] }) }),
          expectedTypes: ["Article", "BreadcrumbList"],
        },
        {
          label: "ref-bolt-torque",
          node: await BoltTorqueTablePage(),
          expectedTypes: ["TechArticle", "BreadcrumbList"],
        },
        {
          label: "ref-metric-threads",
          node: await MetricThreadDimensionsPage(),
          expectedTypes: ["TechArticle", "BreadcrumbList"],
        },
        {
          label: "glossary",
          node: await GlossaryPage({ params: Promise.resolve({ slug: "torque" }) }),
          expectedTypes: ["DefinedTerm", "BreadcrumbList"],
        },
        { label: "faq", node: await FaqPage(), expectedTypes: ["FAQPage", "BreadcrumbList"] },
        { label: "about", node: await AboutPage(), expectedTypes: ["AboutPage", "BreadcrumbList"] },
        { label: "contact", node: await ContactPage(), expectedTypes: ["ContactPage", "BreadcrumbList"] },
      ];

      for (const page of pageElements) {
        const html = await renderHtmlAsync(createElement(LocaleWrapper, { initialLocale: locale }, page.node));
        const blocks = extractAllJsonLdBlocks(html);
        expect(blocks.length, `${locale}:${page.label}`).toBeGreaterThan(0);

        const allNodes = blocks.flatMap(collectNodes);
        const pageDefinedIds = new Set(allNodes.map((n) => String(n["@id"] ?? "")).filter(Boolean));
        const allowedIds = new Set([...rootDefinedIds, ...pageDefinedIds]);
        const foundTypes = new Set<string>();

        for (const block of blocks) {
          expect(block["@context"], `${locale}:${page.label} missing @context`).toBe("https://schema.org");
        }

        for (const node of allNodes) {
          if (typeof node["@type"] === "string") foundTypes.add(node["@type"]);
          if (node.mainEntity && typeof node.mainEntity === "object" && !Array.isArray(node.mainEntity)) {
            const mt = (node.mainEntity as Record<string, unknown>)["@type"];
            if (typeof mt === "string") foundTypes.add(mt);
          }

          const refs = collectIdReferences(node);
          for (const ref of refs) {
            if (ref.key === "mainEntityOfPage") continue;
            expect(allowedIds.has(ref.id), `${locale}:${page.label} unresolved @id ${ref.id} on ${ref.key}`).toBe(true);
          }

          if (node["@type"] === "WebPage") {
            expect(node.isPartOf).toEqual(getWebsiteJsonLdRef());
          }

          if (node["@type"] === "WebApplication") {
            expect(node.offers).toMatchObject({
              "@type": "Offer",
              price: "0",
              priceCurrency: locale === "tr" ? "TRY" : "USD",
            });
            expect(node.author).toEqual(getAuthorJsonLdRef());
            expect(node.publisher).toEqual(getPublisherJsonLdRef());
          }

          if (node["@type"] === "BlogPosting" || node["@type"] === "TechArticle" || node["@type"] === "Article") {
            expect(typeof node.datePublished).toBe("string");
            expect(typeof node.headline).toBe("string");
            expect((node.headline as string).length).toBeLessThanOrEqual(110);
            expect(node.inLanguage).toBe(locale === "tr" ? "tr-TR" : "en-US");
            expect(node.author).toEqual(getAuthorJsonLdRef());
            expect(node.publisher).toEqual(getPublisherJsonLdRef());
            expect(JSON.stringify(node.image)).not.toContain("logo.png");
            if (node.dateModified !== undefined) {
              expect(node.dateModified).not.toBe(node.datePublished);
            }
          }
        }

        for (const expectedType of page.expectedTypes) {
          expect(foundTypes.has(expectedType), `${locale}:${page.label} missing ${expectedType}`).toBe(true);
        }

        const serialized = JSON.stringify(blocks);
        expect(serialized).not.toContain('"aggregateRating"');
        expect(serialized).not.toContain('"review"');
        expect(serialized).not.toContain('"@type":"Person"');
      }
    }
  }, 30000);
});
