import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";
import { GET as getRobotsTxt } from "@/app/robots.txt/route";
import { INDEXNOW_HOST, INDEXNOW_KEY, INDEXNOW_KEY_PATH } from "@/config/indexnow";
import { buildLlmsTxt } from "@/lib/llms";
import {
  ALLOWED_AI_CRAWLERS,
  BLOCKED_AI_CRAWLERS,
  CONTENT_SIGNAL_LINE,
  ROBOTS_DISALLOW_PATHS,
  buildRobotsTxt,
  getRobotsConfig,
} from "@/lib/robots";
import { buildSitemapEntries } from "@/lib/sitemap-entries";
import proxy from "@/proxy";
import { toolCatalog } from "@/tools/_shared/catalog";
import { buildToolApplicationSchema } from "@/tools/_shared/seo";
import { buildToolJsonLd } from "@/utils/tool-seo";

vi.mock("server-only", () => ({}));

describe("robots.txt, llms.txt, IndexNow, and localized featureList", () => {
  it("robots.txt repeats the same Disallow list across * and AI bots, blocks Bytespider, keeps media/OG paths open, and includes Sitemap", async () => {
    const res = await getRobotsTxt();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("text/plain");

    const body = await res.text();
    expect(body).toBe(buildRobotsTxt());

    const config = getRobotsConfig();
    const starRule = config.rules.find((r) => r.userAgent === "*");
    expect(starRule).toBeDefined();
    expect(starRule?.contentSignal).toBe(CONTENT_SIGNAL_LINE);
    expect(starRule?.disallow).toEqual([...ROBOTS_DISALLOW_PATHS]);

    for (const bot of ALLOWED_AI_CRAWLERS) {
      const rule = config.rules.find((r) => r.userAgent === bot);
      expect(rule, `Missing AI bot rule for ${bot}`).toBeDefined();
      expect(rule?.disallow, `Mismatched Disallow list for ${bot}`).toEqual([...ROBOTS_DISALLOW_PATHS]);
      expect(body).toContain(`User-agent: ${bot}`);
    }

    for (const blocked of BLOCKED_AI_CRAWLERS) {
      const rule = config.rules.find((r) => r.userAgent === blocked);
      expect(rule).toBeDefined();
      expect(rule?.disallow).toEqual(["/"]);
      expect(body).toContain(`User-agent: ${blocked}\nDisallow: /`);
    }

    for (const openPath of ["/og", "/images", "/_next/static"]) {
      expect(ROBOTS_DISALLOW_PATHS.some((rule) => openPath.startsWith(rule))).toBe(false);
    }

    expect(body).toContain("User-agent: Mediapartners-Google\nAllow: /");
    expect(body).toContain("Sitemap: https://torqyx.com/sitemap.xml");
  });

  it("llms.txt returns HTTP 200 and contains only canonical URLs present in the sitemap", async () => {
    const [res, sitemapEntries] = await Promise.all([getLlmsTxt(), buildSitemapEntries()]);
    expect(res.status).toBe(200);

    const text = await res.text();
    expect(text).toBe(await buildLlmsTxt());
    expect(text).toContain("# TORQYX");
    expect(text).toContain("## Calculators");
    expect(text).toContain("## Guides");
    expect(text).toContain("## Reference tables");
    expect(text).toContain("## About");
    expect(text).toContain("## Türkçe");

    const sitemapUrls = new Set(sitemapEntries.map((entry) => entry.url));
    expect(text).not.toContain("/materials");
    const linkMatches = [...text.matchAll(/\[[^\]]+\]\((https:\/\/[^)]+)\)/g)].map((m) => m[1]);
    expect(linkMatches.length).toBeGreaterThan(15);

    for (const url of linkMatches) {
      expect(sitemapUrls.has(url), `URL in llms.txt missing from sitemap: ${url}`).toBe(true);
    }

    const trSection = text.split("## Türkçe")[1] ?? "";
    const trLinks = [...trSection.matchAll(/\[[^\]]+\]\((https:\/\/[^)]+)\)/g)];
    expect(trLinks.length).toBeGreaterThan(0);
    expect(trLinks.length).toBeLessThanOrEqual(15);

    const proxyRes = proxy(new NextRequest(`https://${INDEXNOW_HOST}/llms.txt`));
    expect(proxyRes.status).toBe(200);
    expect(proxyRes.headers.get("location")).toBeNull();
  }, 30000);

  it("serves a 32-char hex IndexNow key file without locale redirect and validates submission script", () => {
    expect(INDEXNOW_KEY).toMatch(/^[0-9a-f]{32}$/);
    const keyFilePath = path.join(process.cwd(), "public", `${INDEXNOW_KEY}.txt`);
    expect(fs.existsSync(keyFilePath)).toBe(true);
    expect(fs.readFileSync(keyFilePath, "utf8").trim()).toBe(INDEXNOW_KEY);

    const proxyRes = proxy(new NextRequest(`https://${INDEXNOW_HOST}${INDEXNOW_KEY_PATH}`));
    expect(proxyRes.status).toBe(200);
    expect(proxyRes.headers.get("location")).toBeNull();

    const tempBadUrls = path.join(os.tmpdir(), `torqyx-bad-urls-${Date.now()}.txt`);
    fs.writeFileSync(tempBadUrls, "https://example.com/tr/tools\n", "utf8");
    try {
      expect(() =>
        execFileSync("node", ["scripts/indexnow-submit.mjs", "--urls", tempBadUrls, "--dry-run"], {
          encoding: "utf8",
        }),
      ).toThrow();
    } finally {
      fs.rmSync(tempBadUrls, { force: true });
    }
  });

  it("emits localized, tool-specific WebApplication featureList items (max 5) without generic boilerplate on TR", () => {
    const genericEnglish = [
      "Deterministic engineering calculations",
      "Mechanical workflows",
      "Engineering utility",
      "Validation baseline:",
      "Reference baseline:",
      "Supports ",
    ];

    for (const schema of [
      buildToolApplicationSchema("bolt-calculator", "tr"),
      buildToolJsonLd("bolt-calculator", "tr"),
      buildToolApplicationSchema("gear-design/calculators/module-calculator", "tr"),
      buildToolJsonLd("gear-design/calculators/force-torque-calculator", "tr"),
    ]) {
      expect(schema.featureList).toBeDefined();
      expect(schema.featureList!.length).toBeGreaterThan(0);
      expect(schema.featureList!.length).toBeLessThanOrEqual(5);
      for (const item of schema.featureList!) {
        for (const banned of genericEnglish) {
          expect(item).not.toContain(banned);
        }
      }
    }

    for (const tool of toolCatalog) {
      for (const locale of ["tr", "en"] as const) {
        const jsonLd = buildToolJsonLd(tool.id, locale);
        if (jsonLd.featureList !== undefined) {
          expect(jsonLd.featureList.length).toBeGreaterThan(0);
          expect(jsonLd.featureList.length).toBeLessThanOrEqual(5);
          if (locale === "tr") {
            for (const item of jsonLd.featureList) {
              for (const banned of genericEnglish) {
                expect(item, `${tool.id} leaked English boilerplate`).not.toContain(banned);
              }
            }
          }
        }
      }
    }

    // Deduplicate overlapping Shigley reference on bolt-calculator
    const boltTrRefs = buildToolApplicationSchema("bolt-calculator", "tr").featureList?.find((x) =>
      x.startsWith("Standartlar"),
    );
    expect(boltTrRefs).toBeDefined();
    expect(boltTrRefs!.match(/Shigley's Mechanical Engineering Design/g)?.length).toBe(1);

    // Tools without catalog/documentation data omit featureList entirely
    const unmappedSchema = buildToolJsonLd("gear-calculators", "tr");
    expect(unmappedSchema.featureList).toBeUndefined();
  });

  it("removes unapproved verification-process claims from policy metadata/llms.txt and preserves localized hash routes & tool copy", async () => {
    const [{ withLocalePrefix }, { getBasicEngineeringCopy }, { torquePowerTool }] = await Promise.all([
      import("@/utils/locale-path"),
      import("@/tools/basic-engineering/copy"),
      import("@/tools/registry"),
    ]);

    const llms = await buildLlmsTxt();
    for (const banned of ["doğrulama süreci", "verification process", "formula verification", "formül doğrulama"]) {
      expect(llms.toLowerCase()).not.toContain(banned);
    }

    expect(withLocalePrefix("/reference#threads", "tr")).toBe("/tr/referans#threads");
    expect(getBasicEngineeringCopy("tr").input.title).toBe("Girdiler");
    expect(getBasicEngineeringCopy("en").input.title).toBe("Inputs");
    expect(torquePowerTool.inputs[0].labelEn).toBe("Power");
    expect(torquePowerTool.calculate({ powerKw: -1, rpm: 1500, mechEff: 95 }, "en").error).toContain("must be positive");
  });
});
