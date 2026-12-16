import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import proxy from "@/proxy";
import { getRobotsConfig } from "@/lib/robots";
import { GET as getSitemapIndex } from "@/app/sitemap.xml/route";
import { buildSitemapEntries } from "@/lib/sitemap-entries";
import { getToolCopy, toolCatalog } from "@/tools/_shared/catalog";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");

vi.mock("server-only", () => ({}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));

function matchesRobotsDisallow(pathname: string, disallowRules: string[]): boolean {
  return disallowRules.some((rule) => rule !== "" && pathname.startsWith(rule));
}

describe("SEO canonicalization, domain redirects, and sitemap integrity", () => {
  const originalVercelEnv = process.env.VERCEL_ENV;

  beforeEach(() => {
    vi.clearAllMocks();
    localeMock.mockResolvedValue("tr");
  });

  afterEach(() => {
    if (originalVercelEnv === undefined) {
      delete process.env.VERCEL_ENV;
    } else {
      process.env.VERCEL_ENV = originalVercelEnv;
    }
  });

  it("redirects only exact production source hosts to https://torqyx.com with 308 while preserving path and query", () => {
    process.env.VERCEL_ENV = "production";

    for (const host of ["www.torqyx.com", "torqyx.xyz", "www.torqyx.xyz", "torqyx.vercel.app"]) {
      const req = new NextRequest(`https://${host}/tr/tools/bolt-calculator?unit=metric`, {
        headers: { host },
      });
      const res = proxy(req);
      expect(res.status, host).toBe(308);
      expect(res.headers.get("location")).toBe("https://torqyx.com/tr/tools/bolt-calculator?unit=metric");
    }

    const wwwToolsReq = new NextRequest("https://www.torqyx.com/tr/tools?x=1", {
      headers: { host: "www.torqyx.com" },
    });
    const wwwToolsRes = proxy(wwwToolsReq);
    expect(wwwToolsRes.status).toBe(308);
    expect(wwwToolsRes.headers.get("location")).toBe("https://torqyx.com/tr/tools?x=1");

    const vercelConfig = JSON.parse(
      fs.readFileSync(path.join(process.cwd(), "vercel.json"), "utf8"),
    ) as { redirects?: Array<{ has?: Array<{ type: string; value: string }> }> };
    const nextConfigSource = fs.readFileSync(path.join(process.cwd(), "next.config.ts"), "utf8");
    const vercelRedirectHosts = (vercelConfig.redirects ?? [])
      .flatMap((rule) => rule.has ?? [])
      .filter((cond) => cond.type === "host")
      .map((cond) => cond.value);
    expect(vercelRedirectHosts).not.toContain("www.torqyx.com");
    expect(vercelRedirectHosts).not.toContain("www.torqyx.xyz");
    expect(nextConfigSource).not.toContain('"www.torqyx.com"');
    expect(nextConfigSource).not.toContain('"www.torqyx.xyz"');

    const previewReq = new NextRequest("https://aiengineerslab-git-feat-demo.vercel.app/tr/tools", {
      headers: { host: "aiengineerslab-git-feat-demo.vercel.app" },
    });
    const previewRes = proxy(previewReq);
    expect(previewRes.status).toBe(200);
    expect(previewRes.headers.get("location")).toBeNull();

    process.env.VERCEL_ENV = "preview";
    const nonProdRes = proxy(
      new NextRequest("https://www.torqyx.com/tr/tools", {
        headers: { host: "www.torqyx.com" },
      }),
    );
    expect(nonProdRes.status).toBe(200);
  });

  it("performs single-hop 308 redirects for /tr/reference, old 404 guides, and prior task redirects", () => {
    const cases: Array<[string, string]> = [
      ["/tr/reference", "/tr/referans"],
      ["/en/referans", "/en/reference"],
      ["/tr/guides/darcy-weisbach-ve-surtunme-faktoru-rehberi", "/tr/blog/darcy-weisbach-boru-basinc-kaybi"],
      ["/en/guides/darcy-weisbach-ve-surtunme-faktoru-rehberi", "/en/blog/darcy-weisbach-pipe-pressure-loss"],
      ["/tr/guides/boru-capi-seciminde-hiz-ve-basinc-dengesi", "/tr/blog/boru-capi-seciminde-hiz-ve-basinc-dengesi"],
      ["/en/guides/boru-capi-seciminde-hiz-ve-basinc-dengesi", "/en/blog/pipe-sizing-velocity-pressure-balance"],
      ["/tr/yazar", "/tr/hakkinda"],
      ["/tr/yazar/torqyx", "/tr/hakkinda"],
      ["/en/author", "/en/about"],
      ["/tr/community", "/tr/sss"],
      ["/en/community", "/en/faq"],
      ["/tr/forum", "/tr/sss"],
      ["/tr/qa", "/tr/sss"],
      ["/tools/bolt-size-torque", "/tr/tools/bolt-calculator"],
      ["/tr/tools/bolt-size-torque", "/tr/tools/bolt-calculator"],
      ["/en/tools/bolt-size-torque", "/en/tools/bolt-calculator"],
    ];

    for (const [sourcePath, expectedTarget] of cases) {
      const res = proxy(new NextRequest(`https://torqyx.com${sourcePath}`));
      expect(res.status, sourcePath).toBe(308);
      const locationPathname = new URL(res.headers.get("location") ?? "").pathname;
      expect(locationPathname, sourcePath).toBe(expectedTarget);

      // Single-hop check: target must rewrite/serve with 200 and no further redirect
      const targetRes = proxy(new NextRequest(`https://torqyx.com${locationPathname}`));
      expect(targetRes.status, `hop2 ${locationPathname}`).toBe(200);
      expect(targetRes.headers.get("location")).toBeNull();
    }

    // Unique interactive content on standards/threads is preserved (no redirect)
    for (const threadsPath of ["/tr/standards/threads", "/en/standards/threads"]) {
      const res = proxy(new NextRequest(`https://torqyx.com${threadsPath}`));
      expect(res.status).toBe(200);
      expect(res.headers.get("location")).toBeNull();
    }
  });

  it("uses app/robots.ts as single source of truth, serves sitemapindex at /sitemap.xml, and ensures clean sitemap URLs without build-time lastmod", async () => {
    expect(fs.existsSync(path.join(process.cwd(), "public", "robots.txt"))).toBe(false);

    const [robotsConfig, indexRes, entries] = await Promise.all([
      Promise.resolve(getRobotsConfig()),
      getSitemapIndex(),
      buildSitemapEntries(),
    ]);

    const rulesList = Array.isArray(robotsConfig.rules)
      ? robotsConfig.rules
      : [robotsConfig.rules];
    const starRule = rulesList.find((r) => r.userAgent === "*");
    const disallowList = Array.isArray(starRule?.disallow)
      ? starRule.disallow
      : starRule?.disallow
        ? [starRule.disallow]
        : [];

    expect(disallowList).not.toContain("/tr/materials/");
    expect(disallowList).not.toContain("/en/materials/");

    const indexXml = await indexRes.text();
    expect(indexXml).toContain("<sitemapindex");
    expect(indexXml).toContain("https://torqyx.com/sitemap-tr.xml");
    expect(indexXml).toContain("https://torqyx.com/sitemap-en.xml");

    const paths = entries.map((e) => new URL(e.url).pathname);
    expect(paths).toContain("/tr/referans");
    expect(paths).toContain("/en/reference");
    expect(paths).not.toContain("/tr/materials");
    expect(paths).not.toContain("/en/materials");
    expect(paths).toContain("/tr/standards/threads");
    expect(paths).toContain("/en/standards/threads");
    expect(paths).not.toContain("/tr/standards");
    expect(paths).not.toContain("/en/standards");
    expect(paths).not.toContain("/tr/standards/fits");
    expect(paths).not.toContain("/en/standards/fits");
    expect(paths).not.toContain("/tr/standards/fluids");
    expect(paths).not.toContain("/en/standards/fluids");
    expect(paths).not.toContain("/tr/standards/materials");
    expect(paths).not.toContain("/en/standards/materials");
    expect(paths).not.toContain("/tr/materials/s235jr");
    expect(paths).not.toContain("/en/materials/s235jr");
    expect(paths).not.toContain("/tr/tools/gear-design/simulations");
    expect(paths).not.toContain("/tr/reference");
    expect(paths).not.toContain("/en/referans");

    const checkRunTimestamp = Date.now();
    for (const entry of entries) {
      const pathname = new URL(entry.url).pathname;
      expect(matchesRobotsDisallow(pathname, disallowList), `robots blocked ${pathname}`).toBe(false);

      const proxyRes = proxy(new NextRequest(`https://torqyx.com${pathname}`));
      expect(proxyRes.status, `sitemap redirect ${pathname}`).toBe(200);
      expect(proxyRes.headers.get("location")).toBeNull();

      if (entry.lastModified) {
        const lm = entry.lastModified instanceof Date ? entry.lastModified : new Date(entry.lastModified);
        // No entry may use current execution/build time as lastModified
        expect(Math.abs(checkRunTimestamp - lm.getTime()), `build-time lastmod on ${pathname}`).toBeGreaterThan(60_000);
      }
    }
  }, 30000);

  it("marks materials list and non-thread standards noindex/follow, keeps /standards/threads indexable, and emits parameterless canonicals", async () => {
    const [
      { generateMetadata: materialsListMeta },
      { generateMetadata: materialDetailMeta },
      { generateMetadata: fitsMeta },
      { generateMetadata: fluidsMeta },
      { generateMetadata: stdMaterialsMeta },
      { generateMetadata: threadsMeta },
      { generateMetadata: contactMeta },
      { generateMetadata: toolsMeta },
      { generateMetadata: blogMeta },
      { generateMetadata: toleranceMeta },
      { generateMetadata: referenceMeta },
    ] = await Promise.all([
      import("@/app/[locale]/materials/page"),
      import("@/app/[locale]/materials/[id]/page"),
      import("@/app/[locale]/standards/fits/page"),
      import("@/app/[locale]/standards/fluids/page"),
      import("@/app/[locale]/standards/materials/page"),
      import("@/app/[locale]/standards/threads/page"),
      import("@/app/iletisim/page"),
      import("@/app/(tools)/tools/page"),
      import("@/app/(blog)/blog/page"),
      import("@/app/(tools)/tools/tolerance-lab/page"),
      import("@/app/reference/page"),
    ]);

    for (const locale of ["tr", "en"] as const) {
      const matListMeta = await materialsListMeta({ params: Promise.resolve({ locale }) });
      const matListRobots = matListMeta.robots as { index?: boolean; follow?: boolean } | undefined;
      expect(matListRobots?.index).toBe(false);
      expect(matListRobots?.follow).toBe(true);
      expect(matListMeta.alternates?.canonical).toBe(`https://torqyx.com/${locale}/materials`);

      for (const [slug, fn] of [
        ["fits", fitsMeta],
        ["fluids", fluidsMeta],
        ["materials", stdMaterialsMeta],
      ] as const) {
        const meta = await fn({ params: Promise.resolve({ locale }) });
        const robots = meta.robots as { index?: boolean; follow?: boolean } | undefined;
        expect(robots?.index, `${locale}/standards/${slug}`).toBe(false);
        expect(robots?.follow, `${locale}/standards/${slug}`).toBe(true);
      }

      const threads = await threadsMeta({ params: Promise.resolve({ locale }) });
      expect((threads.robots as { index?: boolean } | undefined)?.index).not.toBe(false);
      expect(threads.alternates?.canonical).toBe(`https://torqyx.com/${locale}/standards/threads`);
    }

    const matDetailEn = await materialDetailMeta({ params: Promise.resolve({ locale: "en", id: "s235jr" }) });
    const matDetailRobots = matDetailEn.robots as { index?: boolean; follow?: boolean } | undefined;
    expect(matDetailRobots?.index).toBe(false);
    expect(matDetailRobots?.follow).toBe(true);
    expect(matDetailEn.alternates?.canonical).toBe("https://torqyx.com/en/materials/s235jr");

    localeMock.mockResolvedValue("tr");
    const refTr = await referenceMeta();
    expect(refTr.alternates?.canonical).toBe("https://torqyx.com/tr/referans");

    const contactTr = await contactMeta();
    expect(contactTr.alternates?.canonical).toBe("https://torqyx.com/tr/iletisim");

    const toolsTr = await toolsMeta();
    expect(toolsTr.alternates?.canonical).toBe("https://torqyx.com/tr/tools");

    const blogTr = await blogMeta();
    expect(blogTr.alternates?.canonical).toBe("https://torqyx.com/tr/blog");

    const tolWithState = await toleranceMeta({ searchParams: Promise.resolve({ state: "encoded123" }) });
    expect(tolWithState.alternates?.canonical).toBe("https://torqyx.com/tr/tools/tolerance-lab");
    expect((tolWithState.robots as { index?: boolean } | undefined)?.index).toBe(false);

    // Ensure toolCatalog metadata stays consistent
    expect(getToolCopy(toolCatalog[0], "tr").title.length).toBeGreaterThan(0);
  });
});
