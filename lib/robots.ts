import { IS_INDEXING_ENABLED, buildCanonical } from "@/utils/seo";

/** Single canonical Disallow list shared across `User-agent: *` and all explicit AI crawlers. */
export const ROBOTS_DISALLOW_PATHS = [
  "/api/",
  "/dashboard",
  "/login",
  "/saved-calculations",
  "/health",
] as const;

export const CONTENT_SIGNAL_LINE = "Content-Signal: search=yes, ai-input=yes, ai-train=yes" as const;

/** AI search, retrieval, and training user agents explicitly allowed under ROBOTS_DISALLOW_PATHS. */
export const ALLOWED_AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
] as const;

export const BLOCKED_AI_CRAWLERS = ["Bytespider"] as const;

export type RobotsRuleSection = {
  userAgent: string;
  allow?: readonly string[];
  disallow?: readonly string[];
  contentSignal?: string;
};

export type RobotsConfigSnapshot = {
  rules: RobotsRuleSection[];
  sitemap: string[];
};

/** Structured representation of robots.txt rules for programmatic checks and serialization. */
export function getRobotsConfig(): RobotsConfigSnapshot {
  const defaultSitemap = buildCanonical("/sitemap.xml") ?? "/sitemap.xml";

  if (!IS_INDEXING_ENABLED) {
    return {
      rules: [
        {
          userAgent: "*",
          disallow: ["/"],
        },
      ],
      sitemap: [defaultSitemap],
    };
  }

  const aiRules: RobotsRuleSection[] = ALLOWED_AI_CRAWLERS.map((userAgent) => ({
    userAgent,
    allow: ["/"],
    disallow: [...ROBOTS_DISALLOW_PATHS],
  }));

  const blockedRules: RobotsRuleSection[] = BLOCKED_AI_CRAWLERS.map((userAgent) => ({
    userAgent,
    disallow: ["/"],
  }));

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/"],
        contentSignal: CONTENT_SIGNAL_LINE,
        disallow: [...ROBOTS_DISALLOW_PATHS],
      },
      ...aiRules,
      ...blockedRules,
      {
        userAgent: "Mediapartners-Google",
        allow: ["/"],
      },
      {
        userAgent: "Google-adstxt",
        allow: ["/", "/ads.txt"],
      },
    ],
    sitemap: [
      buildCanonical("/sitemap.xml") ?? "/sitemap.xml",
      buildCanonical("/sitemap-tr.xml") ?? "/sitemap-tr.xml",
      buildCanonical("/sitemap-en.xml") ?? "/sitemap-en.xml",
    ],
  };
}

/** Serialize `/robots.txt` body verbatim with Content-Signal support. */
export function buildRobotsTxt(): string {
  const config = getRobotsConfig();
  const blocks = config.rules.map((rule) => {
    const lines: string[] = [`User-agent: ${rule.userAgent}`];
    if (rule.allow) {
      for (const path of rule.allow) {
        lines.push(`Allow: ${path}`);
      }
    }
    if (rule.contentSignal) {
      lines.push(rule.contentSignal);
    }
    if (rule.disallow) {
      for (const path of rule.disallow) {
        lines.push(`Disallow: ${path}`);
      }
    }
    return lines.join("\n");
  });

  const sitemapLines = config.sitemap.map((url) => `Sitemap: ${url}`);
  return `${blocks.join("\n\n")}\n\n${sitemapLines.join("\n")}\n`;
}
