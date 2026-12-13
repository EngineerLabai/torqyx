import fs from "node:fs";
import path from "node:path";
import { createElement, type ComponentType, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import proxy from "@/proxy";
import { COMMENTS_ENABLED } from "@/config/features";
import { navConfig } from "@/config/nav";
import { FAQ_MAX_QUESTIONS, getFaqPageData, resolveFaqAnswerText } from "@/data/faq";
import { buildSitemapEntries } from "@/lib/sitemap-entries";
import { resolveInternalPath, withLocalePrefix } from "@/utils/locale-path";
import { resolveSeoTitle } from "@/utils/metadata";
import trMessages from "@/messages/tr.json";
import enMessages from "@/messages/en.json";

const localeMock = vi.fn(async () => "tr" as "tr" | "en");

vi.mock("server-only", () => ({}));
vi.mock("@/utils/locale-server", () => ({
  getLocaleFromCookies: localeMock,
}));

function extractJsonLdObjects(html: string): Array<Record<string, unknown>> {
  const matches = html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
  const parsed: Array<Record<string, unknown>> = [];
  for (const match of matches) {
    try {
      const obj = JSON.parse(match[1]) as Record<string, unknown>;
      parsed.push(obj);
    } catch {
      // ignore non-json script
    }
  }
  return parsed;
}

describe("FAQ canonicalization, community cleanup, and comment gating", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localeMock.mockResolvedValue("tr");
  });

  it("maps TR /tr/sss and EN /en/faq canonically and includes them in split sitemaps without /community", async () => {
    expect(withLocalePrefix("/faq", "tr")).toBe("/tr/sss");
    expect(withLocalePrefix("/faq", "en")).toBe("/en/faq");
    expect(resolveInternalPath("/tr/sss")).toBe("/faq");
    expect(resolveInternalPath("/en/faq")).toBe("/faq");

    const [trEntries, enEntries] = await Promise.all([
      buildSitemapEntries("tr"),
      buildSitemapEntries("en"),
    ]);
    const trPaths = trEntries.map((entry) => new URL(entry.url).pathname);
    const enPaths = enEntries.map((entry) => new URL(entry.url).pathname);

    expect(trPaths).toContain("/tr/sss");
    expect(enPaths).toContain("/en/faq");
    for (const badPath of ["/tr/community", "/en/community", "/tr/forum", "/en/forum", "/tr/qa", "/en/qa"]) {
      expect(trPaths).not.toContain(badPath);
      expect(enPaths).not.toContain(badPath);
    }
  }, 30000);

  it("permanently redirects (308) community, forum, qa, and legacy faq aliases to /tr/sss and /en/faq", () => {
    const trRedirects = [
      "/community",
      "/community/m12-civata-torku",
      "/tr/community",
      "/tr/community/any-slug",
      "/topluluk",
      "/topluluk/alt-yol",
      "/tr/topluluk",
      "/forum",
      "/tr/forum",
      "/qa",
      "/tr/qa",
      "/tr/faq",
    ];
    for (const pathname of trRedirects) {
      const res = proxy(new NextRequest(`https://torqyx.com${pathname}`));
      expect(res.status, pathname).toBe(308);
      expect(new URL(res.headers.get("location") ?? "").pathname, pathname).toBe("/tr/sss");
    }

    const enRedirects = [
      "/en/community",
      "/en/community/m12-civata-torku",
      "/en/topluluk",
      "/en/forum",
      "/en/qa",
      "/en/sss",
    ];
    for (const pathname of enRedirects) {
      const res = proxy(new NextRequest(`https://torqyx.com${pathname}`));
      expect(res.status, pathname).toBe(308);
      expect(new URL(res.headers.get("location") ?? "").pathname, pathname).toBe("/en/faq");
    }

    const canonicalTr = proxy(new NextRequest("https://torqyx.com/tr/sss"));
    expect(canonicalTr.status).toBe(200);
    expect(canonicalTr.headers.get("x-middleware-rewrite")).toBe("https://torqyx.com/faq");

    const canonicalEn = proxy(new NextRequest("https://torqyx.com/en/faq"));
    expect(canonicalEn.status).toBe(200);
    expect(canonicalEn.headers.get("x-middleware-rewrite")).toBe("https://torqyx.com/faq");
  });

  it("removes fabricated community files, persona entries, and Topluluk nav labels cleanly", () => {
    const root = process.cwd();
    for (const deletedFile of [
      "app/community/data.ts",
      "components/community/QaBoard.tsx",
      "components/community/CommunityAuthCta.tsx",
    ]) {
      expect(fs.existsSync(path.join(root, deletedFile)), deletedFile).toBe(false);
    }

    for (const messages of [trMessages, enMessages]) {
      const labels = messages.nav.labels as Record<string, string>;
      const descriptions = messages.nav.descriptions as Record<string, string>;
      const pages = messages.pages as Record<string, unknown>;
      const components = messages.components as Record<string, unknown>;

      expect(labels.linkCommunity).toBeUndefined();
      expect(labels.sectionCommunity).toBeUndefined();
      expect(labels.linkQa).toBeUndefined();
      expect(descriptions.sectionCommunity).toBeUndefined();
      expect(pages.community).toBeUndefined();
      expect(pages.qa).toBeUndefined();
      expect(pages.communityComingSoon).toBeUndefined();
      expect(components.qaBoard).toBeUndefined();
    }

    expect(navConfig.referenceLinks.some((item) => item.id === "faq")).toBe(true);
    expect(navConfig.footerLinks.some((item) => item.id === "faq")).toBe(true);
  });

  it("renders up to 20 FAQ questions across exact 4 groups, 40-80 words per answer, matching FAQPage JSON-LD, and bounded SEO metadata", async () => {
    const [{ default: FaqPage, generateMetadata }, { LocaleProvider }] = await Promise.all([
      import("@/app/faq/page"),
      import("@/components/i18n/LocaleProvider"),
    ]);

    const LocaleWrapper = LocaleProvider as ComponentType<{
      initialLocale: "tr" | "en";
      children?: ReactNode;
    }>;

    const expectedGroups: Record<"tr" | "en", string[]> = {
      tr: [
        "Araçlar ve hesaplar",
        "Hesap ve kayıt",
        "Reklamlar, çerezler ve gizlilik",
        "Hata bildirimi ve iletişim",
      ],
      en: [
        "Tools and calculations",
        "Accounts and saving",
        "Ads, cookies, and privacy",
        "Bug reports and contact",
      ],
    };

    for (const locale of ["tr", "en"] as const) {
      localeMock.mockResolvedValue(locale);
      const data = getFaqPageData(locale);
      expect(data.groups.map((group) => group.title)).toEqual(expectedGroups[locale]);

      const allItems = data.groups.flatMap((group) => group.items);
      expect(allItems.length).toBeGreaterThan(0);
      expect(allItems.length).toBeLessThanOrEqual(FAQ_MAX_QUESTIONS);

      for (const item of allItems) {
        const answerText = resolveFaqAnswerText(item);
        const wordCount = answerText.trim().split(/\s+/).filter(Boolean).length;
        expect(wordCount, `${locale}:${item.id}`).toBeGreaterThanOrEqual(40);
        expect(wordCount, `${locale}:${item.id}`).toBeLessThanOrEqual(80);
      }

      const resolvedSeo = resolveSeoTitle({
        title: data.title,
        seoTitle: data.seoTitle,
        locale,
      });
      expect(resolvedSeo.fullTitle.length, `${locale} seo title`).toBeLessThanOrEqual(60);

      const meta = await generateMetadata();
      const desc = String(meta.description ?? "");
      expect(desc.length, `${locale} seo desc`).toBeGreaterThanOrEqual(120);
      expect(desc.length, `${locale} seo desc`).toBeLessThanOrEqual(155);

      const html = renderToStaticMarkup(
        createElement(LocaleWrapper, { initialLocale: locale }, await FaqPage()),
      );

      const h1Matches = html.match(/<h1\b/gi) ?? [];
      const h2Matches = html.match(/<h2\b/gi) ?? [];
      const h3Matches = html.match(/<h3\b/gi) ?? [];
      expect(h1Matches).toHaveLength(1);
      expect(h2Matches).toHaveLength(4);
      expect(h3Matches).toHaveLength(allItems.length);

      const jsonLdBlocks = extractJsonLdObjects(html);
      const faqSchema = jsonLdBlocks.find((block) => block["@type"] === "FAQPage");
      expect(faqSchema).toBeDefined();
      const mainEntity = (faqSchema?.mainEntity as Array<{ name: string; acceptedAnswer: { text: string } }>) ?? [];
      expect(mainEntity).toHaveLength(allItems.length);
      expect(mainEntity).toHaveLength(h3Matches.length);

      for (let i = 0; i < allItems.length; i += 1) {
        expect(mainEntity[i].name).toBe(allItems[i].question);
        expect(mainEntity[i].acceptedAnswer.text).toBe(resolveFaqAnswerText(allItems[i]));
        expect(html).toContain(allItems[i].question);
      }
    }
  });

  it("gates unmoderated comments behind COMMENTS_ENABLED = false across UI, API, and Privacy Policy", async () => {
    expect(COMMENTS_ENABLED).toBe(false);

    const [
      { default: CommentStream },
      { GET: getComments, POST: postComments },
      { default: PrivacyPolicyPage },
      { LocaleProvider },
    ] = await Promise.all([
      import("@/components/community/CommentStream"),
      import("@/app/api/comments/route"),
      import("@/app/gizlilik/page"),
      import("@/components/i18n/LocaleProvider"),
    ]);

    const LocaleWrapper = LocaleProvider as ComponentType<{
      initialLocale: "tr" | "en";
      children?: ReactNode;
    }>;

    const commentStreamHtml = renderToStaticMarkup(
      createElement(LocaleWrapper, { initialLocale: "tr" }, createElement(CommentStream)),
    );
    expect(commentStreamHtml).toBe("");

    const getRes = await getComments();
    const postRes = await postComments();
    expect(getRes.ok).toBe(false);
    expect(postRes.ok).toBe(false);
    expect(postRes.status).toBe(403);

    localeMock.mockResolvedValue("tr");
    const privacyTrHtml = renderToStaticMarkup(
      createElement(LocaleWrapper, { initialLocale: "tr" }, await PrivacyPolicyPage()),
    );
    expect(privacyTrHtml).not.toContain("yorum akışı");
    expect(privacyTrHtml).not.toContain("<code>comments</code>");

    localeMock.mockResolvedValue("en");
    const privacyEnHtml = renderToStaticMarkup(
      createElement(LocaleWrapper, { initialLocale: "en" }, await PrivacyPolicyPage()),
    );
    expect(privacyEnHtml).not.toContain("comment stream");
    expect(privacyEnHtml).not.toContain("<code>comments</code>");
  });

  it("removes plan, premium, free account, NextAuth, and Firebase terms from data/faq.ts and includes PDF FAQ", () => {
    const faqSource = fs.readFileSync(path.join(process.cwd(), "data", "faq.ts"), "utf8");
    const forbiddenPatterns: RegExp[] = [
      /ücretsiz hesap/i,
      /free account/i,
      /\bplan(?:lar[ıiuü]?|s)?\b/i,
      /premium/i,
      /nextauth/i,
      /firebase/i,
    ];

    for (const pattern of forbiddenPatterns) {
      expect(faqSource, `data/faq.ts matched ${pattern}`).not.toMatch(pattern);
    }

    const trQuestions = getFaqPageData("tr").groups.flatMap((g) => g.items.map((i) => i.question));
    const enQuestions = getFaqPageData("en").groups.flatMap((g) => g.items.map((i) => i.question));

    expect(trQuestions).toContain("Hesap sonuçlarını PDF olarak indirebilir miyim?");
    expect(enQuestions).toContain("Can I download calculation results as a PDF?");
    expect(trQuestions).not.toContain("Sitede neden herkese açık kullanıcı yorumları bulunmuyor?");
    expect(enQuestions).not.toContain("Why are public user comments currently turned off?");

    for (const locale of ["tr", "en"] as const) {
      const combined = getFaqPageData(locale)
        .groups.flatMap((g) => g.items.map((i) => `${i.question} ${resolveFaqAnswerText(i)}`))
        .join("\n");
      for (const pattern of forbiddenPatterns) {
        expect(combined, `${locale} FAQ output matched ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});
