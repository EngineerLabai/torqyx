import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const ALLOWLIST_PATH = path.join(ROOT, "scripts", "content-leaks-allowlist.json");
const UI_SCAN_DIRS = ["app", "components", "messages"];
const IGNORED_DIRS = new Set(["node_modules", ".next", ".git", "coverage"]);
const TURKISH_CHAR_PATTERN = /[çğıöşüÇĞİÖŞÜ]/;

const EDITORIAL_AND_PLACEHOLDER_PATTERNS = [
  { name: "editorial note heading/phrase", regex: /\btasarim ve yayin notu\b/ },
  { name: "editorial publishing note", regex: /\byayin notu\b/ },
  { name: "image placeholder note", regex: /\b(?:gorsel eklenecek|buraya gorsel|gorsel eklenmeli)\b/ },
  { name: "generated image placeholder caption", regex: /\bbu yazi icin olusturulan\b.*\bgorseli\b/ },
  { name: "empty glossary formula placeholder (TR)", regex: /\bbu terim icin formuller eklenmedi\b/ },
  { name: "empty glossary formula placeholder (EN)", regex: /\bno formulas added for this term\b/ },
];

const CONTENT_EDITORIAL_PATTERNS = [
  { name: "EN publication note", regex: /\bpublication note\b/ },
  { name: "EN design note", regex: /\bdesign note\b/ },
  { name: "EN design and publication note", regex: /\bdesign and publication\b/ },
  { name: "EN image placeholder caption", regex: /\bimage created for this\b/ },
  { name: "EN placeholder text", regex: /\bplaceholder\b/ },
  { name: "TODO marker", regex: /\btodo\b/ },
  { name: "lorem placeholder text", regex: /\blorem\b/ },
];

const POLICY_AND_CLAIM_PATTERNS = [
  { name: "SaaS credit card copy (TR)", regex: /\bkredi karti gerekmez\b/ },
  { name: "SaaS credit card copy (EN)", regex: /\bno credit card required\b/ },
  { name: "SaaS switching kicker (TR)", regex: /\bneden gecis yapiliyor\b/ },
  { name: "SaaS switching kicker (EN)", regex: /\bwhy teams switch\b/ },
  { name: "Engineering Board persona (TR)", regex: /\bmuhendislik kurulu\b/ },
  { name: "Engineering Desk persona (TR)", regex: /\bmuhendislik masasi\b/ },
  { name: "Engineering Board persona (EN)", regex: /\bengineering board\b/ },
  { name: "Engineering Editorial Board persona (EN)", regex: /\bengineering editorial board\b/ },
  { name: "Engineering Desk persona (EN)", regex: /\bengineering desk\b/ },
  { name: "Mechanical Engineer & Founder persona (TR)", regex: /\bmakine muhendisi\s*&\s*kurucu\b/ },
  { name: "Mechanical Engineer & Founder persona (EN)", regex: /\bmechanical engineer\s*&\s*founder\b/ },
  { name: "TORQYX Muhendislik without Ekibi (TR)", regex: /\btorqyx muhendislik\b(?!\s+ekibi\b)/ },
  { name: "GitHub claim or URL", regex: /(?:github\.com|\bgithub\b)/ },
  { name: "Community navigation label (TR)", regex: /\btopluluk\b/ },
  { name: "Fake community author Ayse Yilmaz", regex: /\bayse yilmaz\b/ },
  { name: "Fake community author Ayla Y.", regex: /\bayla y\b/ },
  { name: "Fake community author Mehmet A.", regex: /\bmehmet a\b/ },
  { name: "Fake community author Selin K.", regex: /\bselin k\b/ },
  { name: "Fake community reply author", regex: /\b(?:kadir|elif|selim|hakan|derya)\b/ },
];

const UI_BETA_PROSE_PATTERN =
  /\b(?:in beta|beta engine|beta motoru?|beta asamas\w*|aktif \(beta\)|active \(beta\))\b/;
const UI_CAPITALIZED_BETA_PATTERN = /\b(?:Beta|BETA)\b/;

/**
 * Normalize Turkish diacritics and casing so leak patterns match consistently.
 */
function normalizeTr(value) {
  return value
    .toLowerCase()
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/\u0307/g, "");
}

/**
 * Recursively collect files matching allowed extensions under a directory.
 */
function walkFiles(dirPath, extensions, out = []) {
  if (!fs.existsSync(dirPath)) return out;

  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) {
        walkFiles(path.join(dirPath, entry.name), extensions, out);
      }
      continue;
    }

    if (extensions.has(path.extname(entry.name).toLowerCase())) {
      out.push(path.join(dirPath, entry.name));
    }
  }

  return out;
}

/**
 * Load allowlist terms permitted inside *.en.mdx files and technical beta contexts.
 */
function loadAllowlist() {
  if (!fs.existsSync(ALLOWLIST_PATH)) {
    return { enMdxTurkishCharAllowlist: [], betaTechnicalPhrases: [] };
  }
  const raw = JSON.parse(fs.readFileSync(ALLOWLIST_PATH, "utf8"));
  return {
    enMdxTurkishCharAllowlist: Array.isArray(raw.enMdxTurkishCharAllowlist) ? raw.enMdxTurkishCharAllowlist : [],
    betaTechnicalPhrases: Array.isArray(raw.betaTechnicalPhrases) ? raw.betaTechnicalPhrases : [],
  };
}

function stripAllowlistedTerms(line, allowlist) {
  let result = line;
  for (const term of allowlist) {
    result = result.split(term).join("");
  }
  return result;
}

function stripTechnicalBetaTerms(line, betaTechnicalPhrases) {
  let result = line;
  for (const phrase of betaTechnicalPhrases) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(escaped, "gi"), "");
  }
  return result;
}

/**
 * Extract body paragraphs (>120 normalized chars) outside frontmatter and fenced code blocks.
 */
function collectBodyParagraphs(lines) {
  const paragraphs = [];
  let inFrontmatter = false;
  let inCodeBlock = false;
  let buffer = [];
  let startLine = 1;

  const flush = () => {
    if (buffer.length === 0) return;
    const text = buffer.join(" ").replace(/\s+/g, " ").trim();
    if (text.length > 120) {
      paragraphs.push({ line: startLine, text });
    }
    buffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (i === 0 && trimmed === "---") {
      inFrontmatter = true;
      continue;
    }
    if (inFrontmatter) {
      if (trimmed === "---") inFrontmatter = false;
      continue;
    }
    if (trimmed.startsWith("```")) {
      flush();
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    if (trimmed === "" || /^#{1,6}\s/.test(trimmed) || trimmed.startsWith("<") || trimmed.startsWith("|")) {
      flush();
      continue;
    }

    if (buffer.length === 0) {
      startLine = i + 1;
    }
    buffer.push(trimmed);
  }

  flush();
  return paragraphs;
}

function collectJsonStringValues(value, pathKey = "", acc = []) {
  if (typeof value === "string") {
    acc.push({ pathKey, value });
    return acc;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectJsonStringValues(item, `${pathKey}[${index}]`, acc));
    return acc;
  }
  if (value && typeof value === "object") {
    for (const [key, val] of Object.entries(value)) {
      collectJsonStringValues(val, pathKey ? `${pathKey}.${key}` : key, acc);
    }
  }
  return acc;
}

const failures = [];
const { enMdxTurkishCharAllowlist, betaTechnicalPhrases } = loadAllowlist();
const contentFiles = walkFiles(CONTENT_DIR, new Set([".mdx", ".md"]));

for (const filePath of contentFiles) {
  const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

  for (let i = 0; i < lines.length; i++) {
    const lineNum = i + 1;
    const normalizedLine = normalizeTr(lines[i]);

    for (const pattern of EDITORIAL_AND_PLACEHOLDER_PATTERNS) {
      if (pattern.regex.test(normalizedLine)) {
        failures.push(`${relPath}:${lineNum} [${pattern.name}] ${lines[i].trim()}`);
      }
    }

    for (const pattern of CONTENT_EDITORIAL_PATTERNS) {
      if (pattern.regex.test(normalizedLine)) {
        failures.push(`${relPath}:${lineNum} [${pattern.name}] ${lines[i].trim()}`);
      }
    }

    for (const pattern of POLICY_AND_CLAIM_PATTERNS) {
      if (pattern.regex.test(normalizedLine)) {
        failures.push(`${relPath}:${lineNum} [${pattern.name}] ${lines[i].trim()}`);
      }
    }

    const betaStripped = stripTechnicalBetaTerms(lines[i], betaTechnicalPhrases);
    if (/\bbeta\b/i.test(betaStripped)) {
      failures.push(`${relPath}:${lineNum} [user-visible Beta label] ${lines[i].trim()}`);
    }

    if (filePath.toLowerCase().endsWith(".en.mdx")) {
      const stripped = stripAllowlistedTerms(lines[i], enMdxTurkishCharAllowlist);
      if (TURKISH_CHAR_PATTERN.test(stripped)) {
        failures.push(`${relPath}:${lineNum} [turkish character in *.en.mdx] ${lines[i].trim()}`);
      }
    }
  }

  const seenParagraphs = new Map();
  for (const paragraph of collectBodyParagraphs(lines)) {
    const firstLine = seenParagraphs.get(paragraph.text);
    if (firstLine !== undefined) {
      failures.push(
        `${relPath}:${paragraph.line} [duplicate paragraph >120 chars; first at line ${firstLine}]`,
      );
    } else {
      seenParagraphs.set(paragraph.text, paragraph.line);
    }
  }
}

for (const dirName of UI_SCAN_DIRS) {
  const files = walkFiles(path.join(ROOT, dirName), new Set([".ts", ".tsx", ".json"]));
  for (const filePath of files) {
    const relPath = path.relative(ROOT, filePath).replace(/\\/g, "/");

    if (filePath.endsWith(".json")) {
      const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
      for (const { pathKey, value } of collectJsonStringValues(parsed)) {
        const normalizedVal = normalizeTr(value);
        for (const pattern of [
          ...EDITORIAL_AND_PLACEHOLDER_PATTERNS,
          ...POLICY_AND_CLAIM_PATTERNS,
        ]) {
          if (pattern.regex.test(normalizedVal)) {
            failures.push(`${relPath}:${pathKey} [${pattern.name}] ${value}`);
          }
        }
        const betaStripped = stripTechnicalBetaTerms(value, betaTechnicalPhrases);
        if (/\bbeta\b/i.test(betaStripped)) {
          failures.push(`${relPath}:${pathKey} [user-visible Beta label] ${value}`);
        }
      }
      continue;
    }

    const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const normalizedLine = normalizeTr(line);

      for (const pattern of [
        ...EDITORIAL_AND_PLACEHOLDER_PATTERNS,
        ...POLICY_AND_CLAIM_PATTERNS,
      ]) {
        if (pattern.regex.test(normalizedLine)) {
          failures.push(`${relPath}:${i + 1} [${pattern.name}] ${line.trim()}`);
        }
      }

      const betaStripped = stripTechnicalBetaTerms(line, betaTechnicalPhrases);
      if (
        UI_BETA_PROSE_PATTERN.test(normalizeTr(betaStripped)) ||
        UI_CAPITALIZED_BETA_PATTERN.test(betaStripped)
      ) {
        failures.push(`${relPath}:${i + 1} [user-visible Beta label] ${line.trim()}`);
      }
    }
  }
}

if (failures.length > 0) {
  console.error(`[content-leaks] Found ${failures.length} content leak issue(s):`);
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log("[content-leaks] Content leak scan passed (0 issues).");
