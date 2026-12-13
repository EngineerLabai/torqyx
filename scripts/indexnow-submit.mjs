import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITEMAP_DIR = path.join(ROOT, ".next", "server", "app");

function loadIndexNowConfig() {
  const source = fs.readFileSync(path.join(ROOT, "config", "indexnow.ts"), "utf8");
  const readConst = (name) => {
    const match = source.match(new RegExp(`export const ${name}\\s*=\\s*"([^"]+)"`));
    if (!match) {
      throw new Error(`[indexnow] Missing string constant ${name} in config/indexnow.ts`);
    }
    return match[1];
  };
  const maxBatchMatch = source.match(/export const INDEXNOW_MAX_URLS_PER_BATCH\s*=\s*([0-9_]+)/);
  const maxUrlsPerBatch = maxBatchMatch ? Number(maxBatchMatch[1].replace(/_/g, "")) : 10_000;

  return {
    key: readConst("INDEXNOW_KEY"),
    host: readConst("INDEXNOW_HOST"),
    endpoint: readConst("INDEXNOW_ENDPOINT"),
    keyPath: `/${readConst("INDEXNOW_KEY")}.txt`,
    keyLocation: `https://${readConst("INDEXNOW_HOST")}/${readConst("INDEXNOW_KEY")}.txt`,
    maxUrlsPerBatch,
  };
}

function parseLocUrls(xml) {
  const urls = [];
  const regex = /<loc>([^<]+)<\/loc>/g;
  let match = regex.exec(xml);
  while (match) {
    urls.push(match[1].trim());
    match = regex.exec(xml);
  }
  return urls;
}

async function fetchXmlText(url) {
  const res = await fetch(url, { headers: { Accept: "application/xml, text/xml" } });
  if (!res.ok) {
    throw new Error(`[indexnow] Failed to fetch ${url} (HTTP ${res.status})`);
  }
  return res.text();
}

async function readSitemapUrlsFromXml(xml, resolveChildXml) {
  const locs = parseLocUrls(xml);
  if (/<sitemapindex[\s>]/i.test(xml)) {
    const all = [];
    for (const childUrl of locs) {
      const childXml = await resolveChildXml(childUrl);
      if (childXml) {
        all.push(...(await readSitemapUrlsFromXml(childXml, resolveChildXml)));
      }
    }
    return all;
  }
  return locs;
}

async function collectAllSitemapUrls(host, forceLive = false) {
  const rootBodyPath = path.join(SITEMAP_DIR, "sitemap.xml.body");
  if (!forceLive && fs.existsSync(rootBodyPath)) {
    const rootXml = fs.readFileSync(rootBodyPath, "utf8");
    const urls = await readSitemapUrlsFromXml(rootXml, async (childUrl) => {
      const fileName = path.basename(new URL(childUrl).pathname);
      const localChild = path.join(SITEMAP_DIR, `${fileName}.body`);
      if (fs.existsSync(localChild)) {
        return fs.readFileSync(localChild, "utf8");
      }
      return fetchXmlText(childUrl);
    });
    return { source: "build output (.next/server/app/sitemap*.xml.body)", urls };
  }

  const rootUrl = `https://${host}/sitemap.xml`;
  const rootXml = await fetchXmlText(rootUrl);
  const urls = await readSitemapUrlsFromXml(rootXml, fetchXmlText);
  return { source: rootUrl, urls };
}

function loadEnAliasMap() {
  const source = fs.readFileSync(path.join(ROOT, "utils", "locale-path.ts"), "utf8");
  const enBlockMatch = source.match(/en:\s*\{([\s\S]*?)\n  \},/);
  const map = new Map();
  if (!enBlockMatch) return map;

  const entryRegex = /"([^"]+)":\s*"([^"]+)"/g;
  let match = entryRegex.exec(enBlockMatch[1]);
  while (match) {
    map.set(match[1], match[2]);
    match = entryRegex.exec(enBlockMatch[1]);
  }
  return map;
}

function loadCatalogToolHrefs() {
  const source = fs.readFileSync(path.join(ROOT, "tools", "_shared", "catalog.ts"), "utf8");
  const hrefs = new Set();
  const hrefRegex = /href:\s*"(\/tools\/[^"]+)"/g;
  let match = hrefRegex.exec(source);
  while (match) {
    hrefs.add(match[1]);
    match = hrefRegex.exec(source);
  }
  return hrefs;
}

function collectChangedContentUrls(gitRef, host) {
  const raw = execFileSync("git", ["diff", "--name-only", gitRef, "--", "content/"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const changedFiles = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const enAliases = loadEnAliasMap();
  const toolHrefs = loadCatalogToolHrefs();
  const urls = [];
  const unmapped = [];

  for (const file of changedFiles) {
    const normalized = file.replace(/\\/g, "/");
    if (!fs.existsSync(path.join(ROOT, normalized))) {
      unmapped.push(`${normalized} (dosya silinmiş veya çalışma dizininde yok)`);
      continue;
    }

    const blogOrGuideMatch = normalized.match(/^content\/(blog|guides)\/([^/]+)\.(tr|en)\.mdx$/);
    if (blogOrGuideMatch) {
      const [, section, slug, locale] = blogOrGuideMatch;
      const basePath = `/${section}/${slug}`;
      const localized = locale === "en" ? enAliases.get(basePath) ?? basePath : basePath;
      urls.push(`https://${host}/${locale}${localized}`);
      continue;
    }

    const glossaryMatch = normalized.match(/^content\/glossary\/([^/]+)\.(tr|en)\.mdx$/);
    if (glossaryMatch) {
      const [, slug, locale] = glossaryMatch;
      urls.push(`https://${host}/${locale}/glossary/${slug}`);
      continue;
    }

    const changelogMatch = normalized.match(/^content\/changelog\/[^/]+\.(tr|en)\.json$/);
    if (changelogMatch) {
      if (changelogMatch[1] === "tr") {
        urls.push(`https://${host}/tr/changelog`);
      } else {
        unmapped.push(`${normalized} (/en/changelog indeksli değil)`);
      }
      continue;
    }

    const toolDocMatch = normalized.match(/^content\/tools\/(.+)\.(tr|en)\.mdx$/);
    if (toolDocMatch) {
      const [, slugPath, locale] = toolDocMatch;
      if (/\/(explanation|examples)$/.test(slugPath)) {
        const parentHref = `/tools/${slugPath.replace(/\/(explanation|examples)$/, "")}`;
        if (toolHrefs.has(parentHref)) {
          urls.push(`https://${host}/${locale}${parentHref}`);
          continue;
        }
      }
      const directHref = `/tools/${slugPath}`;
      if (toolHrefs.has(directHref)) {
        urls.push(`https://${host}/${locale}${directHref}`);
        continue;
      }
    }

    unmapped.push(normalized);
  }

  return { changedFiles, urls, unmapped };
}

function validateAndDedupeUrls(rawUrls, expectedHost) {
  const deduped = [];
  const seen = new Set();
  const invalid = [];

  for (const raw of rawUrls) {
    const candidate = raw.trim();
    if (!candidate || candidate.startsWith("#")) continue;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== "https:" || parsed.hostname !== expectedHost) {
        invalid.push(`${candidate} (yalnızca https://${expectedHost} kabul edilir)`);
        continue;
      }
      const canonical = parsed.toString();
      if (!seen.has(canonical)) {
        seen.add(canonical);
        deduped.push(canonical);
      }
    } catch {
      invalid.push(`${candidate} (geçersiz URL)`);
    }
  }

  return { urls: deduped, invalid };
}

function parseCliArgs(argv) {
  const args = {
    all: false,
    live: false,
    dryRun: false,
    urlsFile: null,
    changedRef: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--all") {
      args.all = true;
    } else if (token === "--live") {
      args.live = true;
    } else if (token === "--dry-run") {
      args.dryRun = true;
    } else if (token === "--urls") {
      args.urlsFile = argv[i + 1] ?? null;
      i += 1;
    } else if (token === "--changed") {
      args.changedRef = argv[i + 1] ?? null;
      i += 1;
    } else if (token === "--help" || token === "-h") {
      return { ...args, help: true };
    } else {
      throw new Error(`Bilinmeyen argüman: ${token}`);
    }
  }

  return args;
}

function printUsage() {
  console.log("Kullanım:");
  console.log("  npm run indexnow -- --all [--dry-run] [--live]");
  console.log("  npm run indexnow -- --urls <dosya> [--dry-run]");
  console.log("  npm run indexnow -- --changed <git-ref> [--dry-run]");
}

async function main() {
  const args = parseCliArgs(process.argv.slice(2));
  if (args.help || (!args.all && !args.urlsFile && !args.changedRef)) {
    printUsage();
    process.exit(args.help ? 0 : 1);
  }

  const config = loadIndexNowConfig();
  let collected = [];
  let sourceLabel = "";

  if (args.all) {
    const result = await collectAllSitemapUrls(config.host, args.live);
    collected = result.urls;
    sourceLabel = result.source;
  } else if (args.urlsFile) {
    const resolved = path.resolve(ROOT, args.urlsFile);
    const content = fs.readFileSync(resolved, "utf8");
    collected = content.split(/\r?\n/);
    sourceLabel = args.urlsFile;
  } else if (args.changedRef) {
    const result = collectChangedContentUrls(args.changedRef, config.host);
    collected = result.urls;
    sourceLabel = `git diff ${args.changedRef} -- content/ (${result.changedFiles.length} dosya)`;
    if (result.unmapped.length > 0) {
      console.log(`Çevrilemeyen dosyalar (${result.unmapped.length}):`);
      for (const item of result.unmapped) {
        console.log(`  - ${item}`);
      }
    }
  }

  const { urls, invalid } = validateAndDedupeUrls(collected, config.host);
  if (invalid.length > 0) {
    console.error("Geçersiz URL veya izin verilmeyen host tespit edildi:");
    for (const bad of invalid) {
      console.error(`  - ${bad}`);
    }
    process.exit(1);
  }

  console.log(`Kaynak: ${sourceLabel}`);
  console.log(`Toplam geçerli URL sayısı: ${urls.length}`);
  console.log(`Anahtar konumu: ${config.keyLocation}`);

  if (urls.length === 0) {
    console.log("Gönderilecek URL bulunamadı.");
    return;
  }

  if (args.dryRun) {
    console.log("[dry-run] İstek gönderilmedi. İlk URL listesi:");
    for (const url of urls) {
      console.log(`  ${url}`);
    }
    return;
  }

  for (let offset = 0; offset < urls.length; offset += config.maxUrlsPerBatch) {
    const batch = urls.slice(offset, offset + config.maxUrlsPerBatch);
    const payload = {
      host: config.host,
      key: config.key,
      keyLocation: config.keyLocation,
      urlList: batch,
    };

    const res = await fetch(config.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    const bodyText = await res.text();
    const ok = res.status === 200 || res.status === 202;
    console.log(
      `[indexnow] Batch (${batch.length} URL) -> HTTP ${res.status} ${ok ? "(başarılı)" : "(hata)"}`,
    );
    if (!ok) {
      console.error(bodyText || res.statusText);
      process.exit(1);
    }
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
