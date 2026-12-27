import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import MDXRenderer from "@/components/mdx/MDXRenderer";
import ActionCard from "@/components/ui/ActionCard";
import EditorialTrustLine from "@/components/content/EditorialTrustLine";
import AuthorBox from "@/components/content/AuthorBox";
import { getAuthorJsonLdRef, getPublisherJsonLdRef } from "@/config/author";
import FormulaText from "@/components/tools/FormulaText";
import { extractToc, getContentBySlug, getContentLocaleAvailability, getContentSlugs } from "@/utils/content";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { formatMessage, getMessages } from "@/utils/messages";
import { getRelatedForGuide } from "@/utils/related-items";
import { buildLanguageAlternates, buildLocalizedCanonical, clampSchemaHeadline, resolveArticleSchemaImageUrl } from "@/utils/seo";
import { NOINDEX_FOLLOW_ROBOTS, buildPageMetadata } from "@/utils/metadata";
import { withLocalePrefix } from "@/utils/locale-path";
import { isContentIndexable } from "@/utils/content-quality";

const formatDate = (value: string, locale: "tr" | "en") =>
  new Intl.DateTimeFormat(locale === "en" ? "en-US" : "tr-TR", { dateStyle: "medium" }).format(
    new Date(value),
  );


type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getContentSlugs("guides");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps) {
  const locale = await getLocaleFromCookies();
  const { slug } = await params;
  const notFoundCopy = getMessages(locale).pages.notFound;
  const fallbackCopy = getMessages(locale).pages.contentFallback;
  const [trGuide, enGuide] = await Promise.all([
    getContentBySlug("guides", slug, { locale: "tr" }),
    getContentBySlug("guides", slug, { locale: "en" }),
  ]);
  const guide = locale === "tr" ? trGuide : enGuide;
  const hasAnyLocale = Boolean(trGuide || enGuide);
  const bothIndexable = Boolean(trGuide && enGuide && isContentIndexable(trGuide) && isContentIndexable(enGuide));

  if (!guide) {
    const title = hasAnyLocale ? fallbackCopy.title : notFoundCopy.title;
    const description = hasAnyLocale ? fallbackCopy.description : notFoundCopy.description;
    return buildPageMetadata({
      title,
      description,
      path: `/guides/${slug}`,
      locale,
      alternatesLanguages: bothIndexable ? buildLanguageAlternates(`/guides/${slug}`) : null,
      noIndex: true,
    });
  }

  const isIndexable = isContentIndexable(guide);
  return buildPageMetadata({
    title: guide.title,
    seoTitle: guide.seoTitle,
    description: guide.description,
    seoDescription: guide.seoDescription,
    path: `/guides/${guide.slug}`,
    locale,
    type: "article",
    keywords: guide.tags,
    robots: isIndexable ? undefined : NOINDEX_FOLLOW_ROBOTS,
    alternatesLanguages: bothIndexable ? buildLanguageAlternates(`/guides/${guide.slug}`) : null,
    openGraph: {
      type: "article",
      publishedTime: guide.date,
      tags: guide.tags,
    },
  });
}

export default async function GuidePage({ params }: GuidePageProps) {
  const locale = await getLocaleFromCookies();
  const { slug } = await params;
  const fallbackCopy = getMessages(locale).pages.contentFallback;
  const [guide, availability] = await Promise.all([
    getContentBySlug("guides", slug, { locale }),
    getContentLocaleAvailability("guides", slug),
  ]);

  if (!guide) {
    const hasAnyLocale = availability.tr || availability.en;
    if (!hasAnyLocale) {
      notFound();
    }
    return (
      <PageShell>
        <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <h1 className="text-balance text-2xl font-semibold text-slate-900 md:text-3xl">{fallbackCopy.title}</h1>
          <p className="mt-3 text-sm text-slate-600">{fallbackCopy.description}</p>
        </article>
      </PageShell>
    );
  }

  const copy = getMessages(locale).pages.guides;
  const canonical = buildLocalizedCanonical(`/guides/${guide.slug}`, locale);
  const headline = clampSchemaHeadline(guide.seoTitle || guide.title);
  const articleImage = resolveArticleSchemaImageUrl({
    image: guide.image,
    cover: guide.cover,
    og: guide.og,
    title: guide.title,
    description: guide.description,
    locale,
    path: `/guides/${guide.slug}`,
  });
  const listHref = withLocalePrefix("/guides", locale);
  const related = await getRelatedForGuide(guide, { locale });
  const articleJsonLd = {
    "@type": "TechArticle",
    headline,
    description: guide.description,
    datePublished: guide.date,
    ...(guide.dateModified && guide.dateModified !== guide.date ? { dateModified: guide.dateModified } : {}),
    url: canonical,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonical,
    },
    author: getAuthorJsonLdRef(),
    publisher: getPublisherJsonLdRef(),
    image: [articleImage],
    keywords: guide.tags.join(", "),
    inLanguage: locale === "tr" ? "tr-TR" : "en-US",
  };
  const breadcrumbJsonLd = {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: locale === "tr" ? "Ana sayfa" : "Home",
        item: buildLocalizedCanonical("/", locale),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: copy.badge,
        item: buildLocalizedCanonical("/guides", locale),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: canonical,
      },
    ],
  };
  const graphNodes = [articleJsonLd, breadcrumbJsonLd];
  const guideJsonLd = {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };

  const toc = extractToc(guide.content);

  return (
    <PageShell>
      <JsonLd data={guideJsonLd} />
      <article className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <div className="space-y-4">
          <Link href={listHref} className="text-xs font-semibold text-sky-700 hover:underline">
            {copy.back}
          </Link>
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500">
            <span className="rounded-full bg-sky-50 px-2 py-0.5 text-sky-700">{guide.category}</span>
            <span>{formatDate(guide.date, locale)}</span>
            <span>|</span>
            <span>{formatMessage(copy.readingTime, { count: guide.readingTimeMinutes })}</span>
          </div>
          <h1 className="text-balance text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">
            {guide.title}
          </h1>
          <p className="text-[15px] leading-relaxed text-slate-600 md:text-base">{guide.description}</p>
          <EditorialTrustLine
            locale={locale}
            publishedDate={formatDate(guide.date, locale)}
            lastUpdated={guide.dateModified ? formatDate(guide.dateModified, locale) : undefined}
          />
          <div className="flex flex-wrap gap-2">
            {guide.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-600">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <aside className="order-1 lg:order-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 shadow-sm lg:sticky lg:top-24">
              <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.tocTitle}</div>
              {toc.length === 0 ? (
                <p className="text-xs text-slate-500">{copy.tocEmpty}</p>
              ) : (
                <ul className="space-y-2 text-xs text-slate-600">
                  {toc.map((item) => (
                    <li key={item.id} className={item.level === 3 ? "hidden pl-4 lg:list-item" : item.level === 4 ? "hidden pl-7 lg:list-item" : "pl-0"}>
                      <a href={`#${item.id}`} className="hover:text-sky-700">
                        <FormulaText text={item.text} prose />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>

          <div className="order-2 space-y-6 mdx-content lg:order-1">
            <MDXRenderer source={guide.content} locale={locale} />
            <AuthorBox locale={locale} />
            <GuideRelatedLinks related={related} locale={locale} />
          </div>
        </div>
      </article>
    </PageShell>
  );
}

function GuideRelatedLinks({
  related,
  locale,
}: {
  related: Awaited<ReturnType<typeof getRelatedForGuide>>;
  locale: "tr" | "en";
}) {
  const hasLinks = related.guides.length > 0 || related.glossary.length > 0 || related.tools.length > 0;
  if (!hasLinks) return null;

  const copy =
    locale === "tr"
      ? {
          heading: "İlgili mühendislik bağlantıları",
          description: "Bu rehberle aynı kavramları kullanan hesaplayıcılar, terimler ve tamamlayıcı rehberler.",
          tools: related.tools.length > 1 ? "İlgili hesaplayıcılar" : "İlgili hesaplayıcı",
          guides: "Rehberler",
          glossary: "Sözlük",
          openTool: "Hesaplayıcıyı aç",
          read: "Oku",
        }
      : {
          heading: "Related engineering links",
          description: "Calculators, terms, and companion guides that share the same engineering concepts.",
          tools: related.tools.length > 1 ? "Related calculators" : "Related calculator",
          guides: "Guides",
          glossary: "Glossary",
          openTool: "Open calculator",
          read: "Read",
        };

  return (
    <section className="border-t border-slate-200 pt-6">
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-slate-900">{copy.heading}</h2>
        <p className="text-sm leading-relaxed text-slate-600">{copy.description}</p>
      </div>

      {related.tools.length > 0 ? (
        <div className="mt-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.tools}</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {related.tools.map((tool) => (
              <ActionCard
                key={tool.id}
                title={tool.title}
                description={tool.description}
                href={withLocalePrefix(tool.href, locale)}
                badge={tool.category}
                toolId={tool.id}
                ctaLabel={copy.openTool}
              />
            ))}
          </div>
        </div>
      ) : null}

      {related.guides.length > 0 ? (
        <div className="mt-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.guides}</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {related.guides.map((item) => (
              <ActionCard
                key={item.slug}
                title={item.title}
                description={item.description}
                href={withLocalePrefix(`/guides/${item.slug}`, locale)}
                badge={item.category}
                ctaLabel={copy.read}
              />
            ))}
          </div>
        </div>
      ) : null}

      {related.glossary.length > 0 ? (
        <div className="mt-5 space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{copy.glossary}</h3>
          <div className="grid gap-3 md:grid-cols-2">
            {related.glossary.map((item) => (
              <ActionCard
                key={item.slug}
                title={item.title}
                description={item.description}
                href={withLocalePrefix(`/glossary/${item.slug}`, locale)}
                badge={item.category}
                ctaLabel={copy.read}
              />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
