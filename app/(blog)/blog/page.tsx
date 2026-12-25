import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/utils/seo";
import { getHeroImageSrc } from "@/lib/assets";
import { getIndexableContentList } from "@/utils/content";
import { getBrandCopy } from "@/config/brand";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { formatMessage, getMessages } from "@/utils/messages";
import { buildPageMetadata } from "@/utils/metadata";
import { withLocalePrefix } from "@/utils/locale-path";
import { slugify } from "@/utils/slugify";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const copy = getMessages(locale).pages.blog;
  const brandContent = getBrandCopy(locale);

  return buildPageMetadata({
    title: `${copy.title} | ${brandContent.siteName}`,
    description: copy.description,
    path: "/blog",
    locale,
  });
}

const uniqueSorted = (items: string[], locale: "tr" | "en") =>
  Array.from(new Set(items)).sort((a, b) => a.localeCompare(b, locale === "en" ? "en-US" : "tr-TR"));

const formatDate = (value: string, locale: "tr" | "en") =>
  new Intl.DateTimeFormat(locale === "en" ? "en-US" : "tr-TR", { dateStyle: "medium" }).format(
    new Date(value),
  );

export default async function BlogIndexPage() {
  const locale = await getLocaleFromCookies();
  const copy = getMessages(locale).pages.blog;
  const heroImage = getHeroImageSrc("blog");
  const posts = await getIndexableContentList("blog", { locale });
  const postGroups = uniqueSorted(posts.map((post) => post.category), locale).map((category) => ({
    category,
    id: slugify(category),
    posts: posts.filter((post) => post.category === category),
  }));

  const chipClass =
    "inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-semibold text-slate-600 transition hover:border-brand hover:text-brand md:text-xs";

  return (
    <PageShell>
      <JsonLd id="blog-breadcrumb-jsonld" data={buildBreadcrumbJsonLd([{ name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" }, { name: copy.badge, path: "/blog" }], locale)} />
      <PageHero
        title={copy.title}
        description={copy.description}
        eyebrow={copy.badge}
        imageSrc={heroImage}
        imageAlt={
          locale === "tr"
            ? "TORQYX teknik mühendislik blogu görseli"
            : "TORQYX engineering blog visual"
        }
      />

      <nav
        aria-label={copy.categoriesTitle}
        className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.categoriesTitle}</div>
          <div className="flex flex-wrap gap-2">
            {postGroups.map((group) => (
              <a key={group.id} href={`#${group.id}`} className={chipClass}>
                {group.category} ({group.posts.length})
              </a>
            ))}
          </div>
        </div>
      </nav>

      {postGroups.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 space-y-4">
          <h2 id={`${group.id}-title`} className="text-xl font-semibold text-slate-900">
            {group.category}
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {group.posts.map((post) => (
              <Link
                key={post.slug}
                href={withLocalePrefix(`/blog/${post.slug}`, locale)}
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand hover:shadow-md"
              >
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                  <span>{formatDate(post.date, locale)}</span>
                  <span>|</span>
                  <span>{formatMessage(copy.readingTime, { count: post.readingTimeMinutes })}</span>
                </div>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-slate-900 group-hover:text-brand">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{post.description}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </PageShell>
  );
}
