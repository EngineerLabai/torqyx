import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import type { Locale } from "@/utils/locale";
import { isContentIndexable } from "@/utils/content-quality";
import { getContentSupplement } from "@/utils/content-supplements";

const CONTENT_ROOT = path.join(process.cwd(), "content");

const CONTENT_DIRS = {
  blog: "blog",
  guides: "guides",
  glossary: "glossary",
  qa: "qa",
} as const;

const CONTENT_EXTENSIONS = new Set([".mdx", ".md"]);
const LOCALES: Locale[] = ["tr", "en"];

export type ContentType = keyof typeof CONTENT_DIRS;

export type ContentFrontmatter = {
  title: string;
  seoTitle?: string;
  description: string;
  seoDescription?: string;
  date: string;
  dateModified?: string;
  tags: string[];
  category: string;
  draft: boolean;
  readingTime?: number | string;
  canonical?: string;
  noindex?: boolean;
  image?: string;
  cover?: string;
  og?: string;
};

export type ContentItem = {
  slug: string;
  type: ContentType;
  title: string;
  seoTitle?: string;
  description: string;
  seoDescription?: string;
  date: string;
  dateModified?: string;
  tags: string[];
  category: string;
  draft: boolean;
  readingTimeMinutes: number;
  canonical?: string;
  noindex?: boolean;
  image?: string;
  cover?: string;
  og?: string;
  content: string;
};

export type ContentListItem = Omit<ContentItem, "content">;

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

type ParsedContentItem = ContentItem & { sourcePath: string };

type ContentQueryOptions = {
  includeDrafts?: boolean;
  locale?: Locale;
};

const REQUIRED_FIELDS: (keyof ContentFrontmatter)[] = [
  "title",
  "description",
  "date",
  "tags",
  "category",
  "draft",
];

const WORDS_PER_MINUTE = 200;

const getContentDirectory = (type: ContentType) => path.join(CONTENT_ROOT, CONTENT_DIRS[type]);

const parseContentFilename = (name: string) => {
  const match = /^(.*)\.(tr|en)(\.(?:mdx|md))$/i.exec(name);
  if (!match) return null;
  const slug = match[1];
  const locale = match[2] as Locale;
  const extension = match[3];
  return { slug, locale, extension };
};

const estimateReadingTime = (text: string) => {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.round(words / WORDS_PER_MINUTE);
  return Math.max(1, minutes || 1);
};

const normalizeReadingTime = (value: unknown, content: string) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return Math.max(1, Math.round(value));
  }

  if (typeof value === "string") {
    const parsed = Number.parseFloat(value);
    if (Number.isFinite(parsed)) {
      return Math.max(1, Math.round(parsed));
    }
  }

  return estimateReadingTime(content);
};

const stripMarkdown = (value: string) => {
  return value
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    // Only emphasis (`_word_`), not the subscripts in `f_B or S_F`: losing those broke the heading links.
    .replace(/(^|[^\p{L}\p{N}_])_([^_]+)_(?![\p{L}\p{N}_])/gu, "$1$2")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
};

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .replace(/ı/g, "i")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const extractToc = (content: string, minLevel = 2, maxLevel = 4): TocItem[] => {
  const slugger = new GithubSlugger();
  const items: TocItem[] = [];
  const lines = content.split(/\r?\n/);
  let inCodeBlock = false;

  for (const line of lines) {
    if (line.trim().startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = /^(#{2,4})\s+(.+)$/.exec(line);
    if (!match) continue;

    const level = match[1].length;
    if (level < minLevel || level > maxLevel) continue;

    let text = match[2].trim().replace(/\s+#*$/, "");
    text = stripMarkdown(text);
    if (!text) continue;

    items.push({
      id: slugger.slug(text),
      text,
      level,
    });
  }

  return items;
};

const GUIDE_REQUIRED_SECTION_GROUPS = [
  {
    label: "Problem / Amaç",
    alternatives: ["Problem / Amaç", "Problem / Objective"],
  },
  {
    label: "Varsayımlar",
    alternatives: ["Varsayımlar", "Assumptions"],
  },
  {
    label: "Adım adım yöntem",
    alternatives: ["Adım adım yöntem", "Step by step method"],
  },
  {
    label: "Sık hatalar",
    alternatives: ["Sık hatalar", "Common mistakes"],
  },
  {
    label: "İlgili hesaplayıcılar",
    alternatives: ["İlgili hesaplayıcılar", "Related calculators"],
  },
] as const;

const ensureGuideSections = (content: string, sourcePath: string) => {
  const toc = extractToc(content, 2, 4);
  const headings = new Set(toc.map((item) => normalizeText(item.text)));
  const missing = GUIDE_REQUIRED_SECTION_GROUPS.filter(
    (group) => !group.alternatives.some((section) => headings.has(normalizeText(section))),
  ).map((group) => group.label);

  if (missing.length > 0) {
    throw new Error(
      `[content] Guides must include sections (${missing.join(", ")}) in ${sourcePath}`,
    );
  }
};

const validateFrontmatter = (data: Record<string, unknown>, sourcePath: string): ContentFrontmatter => {
  const missing = REQUIRED_FIELDS.filter((field) => data[field] === undefined);
  if (missing.length > 0) {
    throw new Error(
      `[content] Missing frontmatter fields (${missing.join(", ")}) in ${sourcePath}`,
    );
  }

  const errors: string[] = [];

  if (data.seoTitle !== undefined && (typeof data.seoTitle !== "string" || data.seoTitle.trim().length === 0)) {
    errors.push("seoTitle must be a non-empty string when provided");
  }
  if (typeof data.title !== "string" || data.title.trim().length === 0) {
    errors.push("title must be a non-empty string");
  }
  if (data.seoDescription !== undefined && (typeof data.seoDescription !== "string" || data.seoDescription.trim().length === 0)) {
    errors.push("seoDescription must be a non-empty string when provided");
  }
  if (typeof data.description !== "string" || data.description.trim().length === 0) {
    errors.push("description must be a non-empty string");
  }
  if (typeof data.date !== "string" || Number.isNaN(Date.parse(data.date))) {
    errors.push("date must be a valid date string");
  }
  if (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== "string")) {
    errors.push("tags must be an array of strings");
  }
  if (typeof data.category !== "string" || data.category.trim().length === 0) {
    errors.push("category must be a non-empty string");
  }
  if (typeof data.draft !== "boolean") {
    errors.push("draft must be boolean");
  }
  if (data.readingTime !== undefined && typeof data.readingTime !== "number" && typeof data.readingTime !== "string") {
    errors.push("readingTime must be a number or string when provided");
  }
  if (data.canonical !== undefined && typeof data.canonical !== "string") {
    errors.push("canonical must be a string when provided");
  }
  if (data.noindex !== undefined && typeof data.noindex !== "boolean") {
    errors.push("noindex must be a boolean when provided");
  }
  if (data.updated !== undefined && (typeof data.updated !== "string" || Number.isNaN(Date.parse(data.updated)))) {
    errors.push("updated must be a valid date string when provided");
  }
  if (typeof data.dateModified === "string" && Number.isNaN(Date.parse(data.dateModified))) {
    errors.push("dateModified must be a valid date string when provided");
  }
  for (const mediaField of ["image", "cover", "og"] as const) {
    if (data[mediaField] !== undefined && typeof data[mediaField] !== "string") {
      errors.push(`${mediaField} must be a string when provided`);
    }
  }

  if (errors.length > 0) {
    throw new Error(`[content] Invalid frontmatter in ${sourcePath}: ${errors.join("; ")}`);
  }

  const frontmatter = data as ContentFrontmatter;

  return {
    title: frontmatter.title.trim(),
    seoTitle: typeof data.seoTitle === "string" ? data.seoTitle.trim() : undefined,
    description: frontmatter.description.trim(),
    seoDescription: typeof data.seoDescription === "string" ? data.seoDescription.trim() : undefined,
    date: frontmatter.date,
    tags: frontmatter.tags.map((tag) => tag.trim()).filter(Boolean),
    category: frontmatter.category.trim(),
    draft: frontmatter.draft,
    readingTime: frontmatter.readingTime,
    canonical: frontmatter.canonical,
    noindex: frontmatter.noindex,
    dateModified:
      typeof (data as Record<string, unknown>).updated === "string"
        ? ((data as Record<string, unknown>).updated as string)
        : typeof (data as Record<string, unknown>).dateModified === "string"
          ? ((data as Record<string, unknown>).dateModified as string)
          : undefined,
    image: typeof (data as Record<string, unknown>).image === "string" ? ((data as Record<string, unknown>).image as string).trim() || undefined : undefined,
    cover: typeof (data as Record<string, unknown>).cover === "string" ? ((data as Record<string, unknown>).cover as string).trim() || undefined : undefined,
    og: typeof (data as Record<string, unknown>).og === "string" ? ((data as Record<string, unknown>).og as string).trim() || undefined : undefined,
  };
};

const readContentFiles = async (type: ContentType, locale?: Locale) => {
  const dir = getContentDirectory(type);
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile() && CONTENT_EXTENSIONS.has(path.extname(entry.name)))
      .map((entry) => {
        const parsed = parseContentFilename(entry.name);
        if (!parsed) return null;
        if (locale && parsed.locale !== locale) return null;
        return {
          ...parsed,
          path: path.join(dir, entry.name),
        };
      })
      .filter((entry): entry is { slug: string; locale: Locale; extension: string; path: string } => Boolean(entry));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw error;
  }
};

const ensureUniqueSlugs = (items: ParsedContentItem[], type: ContentType, locale: Locale) => {
  const seen = new Map<string, string>();
  for (const item of items) {
    const existing = seen.get(item.slug);
    if (existing) {
      throw new Error(
        `[content] Duplicate slug "${item.slug}" in ${type} (${locale}): ${existing} and ${item.sourcePath}`,
      );
    }
    seen.set(item.slug, item.sourcePath);
  }
};

const parseContentFile = async (sourcePath: string, type: ContentType, slug: string, locale: Locale): Promise<ParsedContentItem> => {
  const raw = await fs.readFile(sourcePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = validateFrontmatter(data as Record<string, unknown>, sourcePath);

  if (type === "guides") {
    ensureGuideSections(content, sourcePath);
  }

  const enrichedContent = `${content.trim()}\n${getContentSupplement(type, slug, locale)}`.trim();
  const readingTimeMinutes = normalizeReadingTime(frontmatter.readingTime, enrichedContent);

  return {
    slug,
    type,
    title: frontmatter.title,
    seoTitle: frontmatter.seoTitle,
    description: frontmatter.description,
    seoDescription: frontmatter.seoDescription,
    date: frontmatter.date,
    tags: frontmatter.tags,
    category: frontmatter.category,
    draft: frontmatter.draft,
    readingTimeMinutes,
    canonical: frontmatter.canonical,
    noindex: frontmatter.noindex,
    dateModified: frontmatter.dateModified,
    image: frontmatter.image,
    cover: frontmatter.cover,
    og: frontmatter.og,
    content: enrichedContent,
    sourcePath,
  };
};

const resolveContentPath = async (type: ContentType, slug: string, locale: Locale) => {
  const dir = getContentDirectory(type);
  for (const extension of CONTENT_EXTENSIONS) {
    const filePath = path.join(dir, `${slug}.${locale}${extension}`);
    try {
      await fs.access(filePath);
      return filePath;
    } catch {
      // ignore
    }
  }
  return null;
};

export const getContentItems = async (type: ContentType, options: ContentQueryOptions = {}) => {
  const locale = options.locale ?? "tr";
  const files = await readContentFiles(type, locale);
  const items = await Promise.all(
    files.map((file) => parseContentFile(file.path, type, file.slug, file.locale)),
  );
  ensureUniqueSlugs(items, type, locale);

  const includeDrafts = options.includeDrafts ?? process.env.NODE_ENV !== "production";
  const filtered = includeDrafts ? items : items.filter((item) => !item.draft);

  return filtered
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .map((item) => ({
      slug: item.slug,
      type: item.type,
      title: item.title,
      seoTitle: item.seoTitle,
      description: item.description,
      seoDescription: item.seoDescription,
      date: item.date,
      dateModified: item.dateModified,
      tags: item.tags,
      category: item.category,
      draft: item.draft,
      readingTimeMinutes: item.readingTimeMinutes,
      canonical: item.canonical,
      noindex: item.noindex,
      content: item.content,
    }));
};

export const getContentList = async (type: ContentType, options: ContentQueryOptions = {}) => {
  const items = await getContentItems(type, options);
  return items.map((item) => ({
    slug: item.slug,
    type: item.type,
    title: item.title,
    seoTitle: item.seoTitle,
    description: item.description,
    seoDescription: item.seoDescription,
    date: item.date,
    dateModified: item.dateModified,
    tags: item.tags,
    category: item.category,
    draft: item.draft,
    readingTimeMinutes: item.readingTimeMinutes,
    canonical: item.canonical,
    noindex: item.noindex,
  }));
};

export const getIndexableContentItems = async (type: ContentType, options: ContentQueryOptions = {}) => {
  const items = await getContentItems(type, options);
  return items.filter(isContentIndexable);
};

export const getIndexableContentList = async (type: ContentType, options: ContentQueryOptions = {}) => {
  const items = await getIndexableContentItems(type, options);
  return items.map((item) => ({
    slug: item.slug,
    type: item.type,
    title: item.title,
    seoTitle: item.seoTitle,
    description: item.description,
    seoDescription: item.seoDescription,
    date: item.date,
    dateModified: item.dateModified,
    tags: item.tags,
    category: item.category,
    draft: item.draft,
    readingTimeMinutes: item.readingTimeMinutes,
    canonical: item.canonical,
  }));
};

export const getContentBySlug = async (type: ContentType, slug: string, options: ContentQueryOptions = {}) => {
  const locale = options.locale ?? "tr";
  const includeDrafts = options.includeDrafts ?? process.env.NODE_ENV !== "production";
  const resolvedPath = await resolveContentPath(type, slug, locale);
  if (!resolvedPath) return null;

  const item = await parseContentFile(resolvedPath, type, slug, locale);
  if (!includeDrafts && item.draft) return null;
  return item;
};

export const getContentSlugs = async (type: ContentType) => {
  const entries = await Promise.all(LOCALES.map((locale) => readContentFiles(type, locale)));
  const slugs = new Set(entries.flat().map((entry) => entry.slug));
  return Array.from(slugs.values());
};

export const getContentLocaleAvailability = async (type: ContentType, slug: string) => {
  const availability: Record<Locale, boolean> = { tr: false, en: false };
  await Promise.all(
    LOCALES.map(async (locale) => {
      const found = await resolveContentPath(type, slug, locale);
      availability[locale] = Boolean(found);
    }),
  );
  return availability;
};
