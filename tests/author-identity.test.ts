import fs from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import proxy from "@/proxy";
import {
  CANONICAL_AUTHOR,
  SITE_ORGANIZATION_JSONLD_ID,
  getAuthorJsonLd,
  getAuthorJsonLdRef,
  getPublisherJsonLdRef,
} from "@/config/author";
import { buildToolJsonLd } from "@/utils/tool-seo";
import { buildToolApplicationSchema } from "@/tools/_shared/seo";

let currentLocale: "tr" | "en" = "tr";

vi.mock("server-only", () => ({}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: vi.fn(async () => currentLocale),
}));
vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("NEXT_NOT_FOUND");
  }),
  permanentRedirect: vi.fn((url: string) => {
    throw new Error(`PERMANENT_REDIRECT:${url}`);
  }),
}));

function collectJsonLdPayloads(node: unknown, out: unknown[] = []): unknown[] {
  if (!node || typeof node !== "object") return out;
  if (Array.isArray(node)) {
    for (const child of node) collectJsonLdPayloads(child, out);
    return out;
  }
  const el = node as { type?: unknown; props?: { data?: unknown; children?: ReactNode } };
  if (el.props && "data" in el.props && el.props.data && typeof el.props.data === "object") {
    out.push(el.props.data);
  }
  if (el.props?.children) {
    collectJsonLdPayloads(el.props.children, out);
  }
  return out;
}

function collectFiles(dir: string, exts: Set<string>, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, exts, out);
    } else if (exts.has(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

describe("Canonical author identity and email exposure", () => {
  it("defines a single canonical author configuration in config/author.ts", () => {
    expect(CANONICAL_AUTHOR.foundingYear).toBe(2026);
    expect(CANONICAL_AUTHOR.jsonLdId).toBe("https://torqyx.com/#engineering-team");
    expect(SITE_ORGANIZATION_JSONLD_ID).toBe("https://torqyx.com/#organization");
    expect(CANONICAL_AUTHOR.name).toEqual({
      tr: "TORQYX Mühendislik Ekibi",
      en: "TORQYX Engineering Team",
    });
  });

  it("emits exact Organization author and publisher on blog, guide, and tool JSON-LD without Person", async () => {
    const [{ default: BlogPostPage }, { default: GuidePage }] = await Promise.all([
      import("@/app/(blog)/blog/[slug]/page"),
      import("@/app/guides/[slug]/page"),
    ]);

    for (const locale of ["tr", "en"] as const) {
      currentLocale = locale;
      const expectedAuthor = getAuthorJsonLdRef();
      const expectedPublisher = getPublisherJsonLdRef();

      const blogTree = await BlogPostPage({
        params: Promise.resolve({ slug: "civata-on-yuku-vdi-2230" }),
      });
      const blogPayloads = collectJsonLdPayloads(blogTree);
      const blogJsonStr = JSON.stringify(blogPayloads);
      expect(blogJsonStr).not.toContain('"@type":"Person"');
      const blogGraph = (blogPayloads[0] as { "@graph": Array<Record<string, unknown>> })["@graph"];
      const blogPosting = blogGraph.find((item) => item["@type"] === "BlogPosting");
      expect(blogPosting?.author).toEqual(expectedAuthor);
      expect(blogPosting?.publisher).toEqual(expectedPublisher);

      const guideTree = await GuidePage({
        params: Promise.resolve({ slug: "kiris-egilme-ve-sehim-hesabi-euler-bernoulli" }),
      });
      const guidePayloads = collectJsonLdPayloads(guideTree);
      const guideJsonStr = JSON.stringify(guidePayloads);
      expect(guideJsonStr).not.toContain('"@type":"Person"');
      const guideGraph = (guidePayloads[0] as { "@graph": Array<Record<string, unknown>> })["@graph"];
      const techArticle = guideGraph.find((item) => item["@type"] === "TechArticle");
      expect(techArticle?.author).toEqual(expectedAuthor);
      expect(techArticle?.publisher).toEqual(expectedPublisher);

      const toolJsonLd = buildToolJsonLd("bolt-calculator", locale);
      const headToolJsonLd = buildToolApplicationSchema("bolt-calculator", locale);
      expect(JSON.stringify(toolJsonLd)).not.toContain('"@type":"Person"');
      expect(toolJsonLd.author).toEqual(expectedAuthor);
      expect(toolJsonLd.publisher).toEqual(expectedPublisher);
      expect(headToolJsonLd.author).toEqual(expectedAuthor);
      expect(headToolJsonLd.publisher).toEqual(expectedPublisher);
    }
  }, 20000);

  it("removes Person schema from About and Reference pages", async () => {
    const [{ default: AboutPage }, { default: BoltTorquePage }] = await Promise.all([
      import("@/app/hakkinda/page"),
      import("@/app/reference/civata-sikma-torku-tablosu/page"),
    ]);

    currentLocale = "tr";
    const aboutTree = await AboutPage();
    expect(JSON.stringify(collectJsonLdPayloads(aboutTree))).not.toContain('"@type":"Person"');

    const refTree = await BoltTorquePage();
    const refPayloads = collectJsonLdPayloads(refTree);
    expect(JSON.stringify(refPayloads)).not.toContain('"@type":"Person"');
    const article = refPayloads.find(
      (item) => (item as Record<string, unknown>)["@type"] === "TechArticle",
    ) as Record<string, unknown> | undefined;
    expect(article?.author).toEqual(getAuthorJsonLdRef());
    expect(article?.publisher).toEqual(getPublisherJsonLdRef());
    expect(getAuthorJsonLd("tr")["@type"]).toBe("Organization");
  });

  it("exposes infotorqyx@gmail.com / supportEmail only on Contact, Privacy, and Terms pages (plus root Organization schema)", () => {
    const root = process.cwd();
    const sourceFiles = [
      ...collectFiles(path.join(root, "app"), new Set([".ts", ".tsx"])),
      ...collectFiles(path.join(root, "components"), new Set([".ts", ".tsx"])),
    ];

    const allowedEmailFiles = new Set([
      "app/iletisim/page.tsx",
      "app/gizlilik/page.tsx",
      "app/[locale]/kullanim-sartlari/page.tsx",
      "app/layout.tsx",
    ]);

    for (const filePath of sourceFiles) {
      const rel = path.relative(root, filePath).replace(/\\/g, "/");
      const content = fs.readFileSync(filePath, "utf8");
      const hasLiteralEmail = content.includes("infotorqyx@gmail.com");
      const hasEmailConfigRef =
        content.includes("SITE_CONTACT_EMAIL") || content.includes("supportEmail");

      expect(hasLiteralEmail, `Unexpected literal email in ${rel}`).toBe(false);
      if (hasEmailConfigRef) {
        expect(
          allowedEmailFiles.has(rel),
          `Disallowed contact email reference in ${rel}`,
        ).toBe(true);
      }
    }
  });

  it("permanently redirects legacy author URLs to localized About pages", () => {
    const trAuthorRes = proxy(new NextRequest("https://torqyx.com/tr/yazar/torqyx-muhendislik"));
    expect(trAuthorRes.status).toBe(308);
    expect(new URL(trAuthorRes.headers.get("location") ?? "").pathname).toBe("/tr/hakkinda");

    const enAuthorRes = proxy(new NextRequest("https://torqyx.com/en/author/torqyx-muhendislik"));
    expect(enAuthorRes.status).toBe(308);
    expect(new URL(enAuthorRes.headers.get("location") ?? "").pathname).toBe("/en/about");

    const bareAuthorRes = proxy(new NextRequest("https://torqyx.com/yazar/sukru-erdem-citil"));
    expect(bareAuthorRes.status).toBe(308);
    expect(new URL(bareAuthorRes.headers.get("location") ?? "").pathname).toBe("/tr/hakkinda");
  });
});
