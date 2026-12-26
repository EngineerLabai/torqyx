import fs from "node:fs";
import path from "node:path";
import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";
import proxy from "@/proxy";
import { localePath, resolveInternalPath, withLocalePrefix } from "@/utils/locale-path";
import { buildLanguageAlternates } from "@/utils/seo";

vi.mock("server-only", () => ({}));

const getContentSlugsSync = (dirName: "guides" | "blog"): string[] => {
  const dir = path.join(process.cwd(), "content", dirName);
  const files = fs.readdirSync(dir);
  return Array.from(
    new Set(files.filter((f) => f.endsWith(".tr.mdx")).map((f) => f.replace(/\.tr\.mdx$/, ""))),
  ).sort();
};

describe("EN guide and blog slug localization", () => {
  it("maps every guide and blog TR slug to a distinct, ASCII EN slug bijectively", () => {
    for (const type of ["guides", "blog"] as const) {
      const slugs = getContentSlugsSync(type);
      const seenEn = new Set<string>();

      for (const slug of slugs) {
        const internalPath = `/${type}/${slug}`;
        const trPublic = localePath("tr", internalPath);
        const enPublic = localePath("en", internalPath);
        const enSlug = enPublic.slice(`/en/${type}/`.length);

        expect(trPublic).toBe(`/tr/${type}/${slug}`);
        expect(enPublic.startsWith(`/en/${type}/`)).toBe(true);
        expect(enSlug, `${internalPath} must use localized EN slug`).not.toBe(slug);
        expect(/^[a-z0-9-]+$/.test(enSlug), `Invalid EN slug: ${enSlug}`).toBe(true);
        expect(seenEn.has(enSlug), `Duplicate EN slug: ${enSlug}`).toBe(false);
        seenEn.add(enSlug);

        expect(resolveInternalPath(enPublic)).toBe(internalPath);
        expect(withLocalePrefix(enPublic, "tr")).toBe(trPublic);
      }
    }
  });

  it("emits localized slugs in hreflang alternates", () => {
    const guideAlt = buildLanguageAlternates("/guides/rulman-secimi-icin-hizli-rehber");
    expect(guideAlt.tr).toBe("https://torqyx.com/tr/guides/rulman-secimi-icin-hizli-rehber");
    expect(guideAlt.en).toBe("https://torqyx.com/en/guides/quick-bearing-selection-guide");
    expect(guideAlt["x-default"]).toBe("https://torqyx.com/tr/guides/rulman-secimi-icin-hizli-rehber");

    const blogAlt = buildLanguageAlternates("/blog/darcy-weisbach-boru-basinc-kaybi");
    expect(blogAlt.tr).toBe("https://torqyx.com/tr/blog/darcy-weisbach-boru-basinc-kaybi");
    expect(blogAlt.en).toBe("https://torqyx.com/en/blog/darcy-weisbach-pipe-pressure-loss");
  });

  it("redirects legacy /en/(guides|blog)/<tr-slug> URLs with 301 to localized EN slugs", () => {
    const oldGuideReq = new NextRequest("https://torqyx.com/en/guides/kama-tasarimi-101");
    const oldGuideRes = proxy(oldGuideReq);
    expect(oldGuideRes.status).toBe(301);
    expect(new URL(oldGuideRes.headers.get("location") ?? "").pathname).toBe(
      "/en/guides/parallel-key-design-101",
    );

    const oldBlogReq = new NextRequest("https://torqyx.com/en/blog/civata-on-yuku-vdi-2230");
    const oldBlogRes = proxy(oldBlogReq);
    expect(oldBlogRes.status).toBe(301);
    expect(new URL(oldBlogRes.headers.get("location") ?? "").pathname).toBe(
      "/en/blog/bolt-preload-vdi-2230",
    );

    const legacyMergedReq = new NextRequest("https://torqyx.com/en/blog/excel-mi-torqyx-mi");
    const legacyMergedRes = proxy(legacyMergedReq);
    expect(legacyMergedRes.status).toBe(301);
    expect(new URL(legacyMergedRes.headers.get("location") ?? "").pathname).toBe(
      "/en/blog/7-risks-engineering-calculations-excel",
    );
  });

  it("rewrites canonical /en/(guides|blog)/<en-slug> requests internally without redirect", () => {
    const req = new NextRequest("https://torqyx.com/en/guides/parallel-key-design-101");
    const res = proxy(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("x-middleware-rewrite")).toBe(
      "https://torqyx.com/guides/kama-tasarimi-101",
    );
  });

  it("eliminates GSC 404 artifacts via 410 Gone and 301 tag/feed redirects", () => {
    expect(proxy(new NextRequest("https://torqyx.com/&")).status).toBe(410);
    expect(proxy(new NextRequest("https://torqyx.com/$")).status).toBe(410);

    const stainlessTagRes = proxy(new NextRequest("https://torqyx.com/tr/tags/paslanmaz"));
    expect(stainlessTagRes.status).toBe(301);
    expect(new URL(stainlessTagRes.headers.get("location") ?? "").pathname).toBe(
      "/tr/guides/korozyon-direnci-paslanmaz-celik-secimi",
    );

    const strainTagRes = proxy(new NextRequest("https://torqyx.com/tr/tags/sekil-degistirme"));
    expect(strainTagRes.status).toBe(301);
    expect(new URL(strainTagRes.headers.get("location") ?? "").pathname).toBe(
      "/tr/tools/simple-stress",
    );

    const feedRes = proxy(new NextRequest("https://torqyx.com/tr/changelog/feed.xml"));
    expect(feedRes.status).toBe(308);
    expect(new URL(feedRes.headers.get("location") ?? "").pathname).toBe("/changelog/feed.xml");

    const bingRes = proxy(new NextRequest("https://torqyx.com/BingSiteAuth.xml"));
    expect(bingRes.status).toBe(200);
    expect(fs.existsSync(path.join(process.cwd(), "public", "BingSiteAuth.xml"))).toBe(true);
  });
});
