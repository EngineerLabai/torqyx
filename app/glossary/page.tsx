import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import FormulaText from "@/components/tools/FormulaText";
import { getBrandCopy } from "@/config/brand";
import { GLOSSARY_GROUPS, GLOSSARY_LINK_LABELS, GLOSSARY_TERMS, getGlossaryTermPath } from "@/data/glossary-terms";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { getMessages } from "@/utils/messages";
import { buildPageMetadata } from "@/utils/metadata";
import { buildLocalizedCanonical } from "@/utils/seo";

const COPY = {
  tr: {
    seoTitle: "Makine Mühendisliği Sözlüğü: Terimler ve Formüller",
    seoDescription: `Gerilme, tolerans, akışkan, imalat ve standartlarla ilgili ${GLOSSARY_TERMS.length} terimin kısa tanımı, formülü ve tipik değeri tek sayfada.`,
    groupsLabel: "Konu başlıkları",
    ownPage: "Formül ve çözümlü örnek",
  },
  en: {
    seoTitle: "Mechanical Engineering Glossary: Terms and Formulas",
    seoDescription: `Short definitions, formulas, and typical values for ${GLOSSARY_TERMS.length} terms on stress, tolerances, fluids, manufacturing, and standards.`,
    groupsLabel: "Topics",
    ownPage: "Formula and worked example",
  },
} as const;

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  return buildPageMetadata({
    title: `${COPY[locale].seoTitle} | ${getBrandCopy(locale).siteName}`,
    description: COPY[locale].seoDescription,
    path: "/glossary",
    locale,
  });
}

export default async function GlossaryIndexPage() {
  const locale = await getLocaleFromCookies();
  const messages = getMessages(locale).pages.glossary;
  const copy = COPY[locale];
  const glossaryUrl = buildLocalizedCanonical("/glossary", locale);
  const groups = GLOSSARY_GROUPS.map((group) => ({
    ...group,
    terms: GLOSSARY_TERMS.filter((term) => term.group === group.id),
  }));

  const glossaryJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTermSet",
        name: messages.title,
        description: messages.description,
        url: glossaryUrl,
        inLanguage: locale === "tr" ? "tr-TR" : "en-US",
        hasDefinedTerm: GLOSSARY_TERMS.map((term) => ({
          "@type": "DefinedTerm",
          name: term[locale].term,
          description: term[locale].definition,
          url: buildLocalizedCanonical(getGlossaryTermPath(term.id), locale),
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: locale === "tr" ? "Ana sayfa" : "Home",
            item: buildLocalizedCanonical("/", locale),
          },
          { "@type": "ListItem", position: 2, name: messages.badge, item: glossaryUrl },
        ],
      },
    ],
  };

  return (
    <PageShell>
      <JsonLd data={glossaryJsonLd} />
      <PageHero
        title={messages.title}
        description={messages.description}
        eyebrow={messages.badge}
        imageSrc={getHeroImageSrc("glossary")}
        imageAlt={messages.imageAlt}
      />

      <nav aria-label={copy.groupsLabel} className="flex flex-wrap gap-2">
        {groups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            {group.title[locale]}
          </a>
        ))}
      </nav>

      {groups.map((group) => (
        <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 space-y-3">
          <h2 id={`${group.id}-title`} className="text-lg font-semibold text-slate-900">
            {group.title[locale]}
          </h2>
          <dl className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {group.terms.map((term) => {
              const href = term.standalone ? getGlossaryTermPath(term.id) : term.href;
              const label = term.standalone ? copy.ownPage : term.href && GLOSSARY_LINK_LABELS[term.href][locale];
              return (
                <div key={term.id} id={term.id} className="scroll-mt-24 px-5 py-4 target:bg-amber-50">
                  <dt className="text-base font-semibold text-slate-900">
                    <FormulaText text={term[locale].term} prose />
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-700">
                    <p>
                      <FormulaText text={term[locale].definition} prose />
                    </p>
                    {href && label ? (
                      <Link
                        href={withLocalePrefix(href, locale)}
                        className="mt-2 inline-block font-medium text-emerald-700 hover:underline"
                      >
                        {label}
                      </Link>
                    ) : null}
                  </dd>
                </div>
              );
            })}
          </dl>
        </section>
      ))}
    </PageShell>
  );
}
