import { Fragment } from "react";
import Link from "next/link";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { FAQ_MAX_QUESTIONS, getFaqPageData, resolveFaqAnswerText, type FaqItem } from "@/data/faq";
import { getHeroImageSrc } from "@/lib/assets";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { buildPageMetadata } from "@/utils/metadata";
import { buildBreadcrumbJsonLd } from "@/utils/seo";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const data = getFaqPageData(locale);

  return buildPageMetadata({
    title: data.title,
    seoTitle: data.seoTitle,
    description: data.seoDescription,
    seoDescription: data.seoDescription,
    path: "/faq",
    locale,
  });
}

function renderAnswerWithLink(item: FaqItem) {
  if (!item.link || !item.answerTemplate.includes("{link}")) {
    return resolveFaqAnswerText(item);
  }

  const [before, after] = item.answerTemplate.split("{link}");
  return (
    <>
      {before}
      <Link
        href={item.link.href}
        className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-600"
      >
        {item.link.label}
      </Link>
      {after}
    </>
  );
}

export default async function FaqPage() {
  const locale = await getLocaleFromCookies();
  const data = getFaqPageData(locale);
  const heroImage = getHeroImageSrc("faq");
  const allItems = data.groups.flatMap((group) => group.items).slice(0, FAQ_MAX_QUESTIONS);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: resolveFaqAnswerText(item),
      },
    })),
  };

  return (
    <PageShell>
      <JsonLd id="faq-page-jsonld" data={faqJsonLd} />
      <JsonLd
        id="faq-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd(
          [
            { name: locale === "tr" ? "Ana Sayfa" : "Home", path: "/" },
            { name: data.title, path: "/faq" },
          ],
          locale,
        )}
      />

      <PageHero
        eyebrow={data.badge}
        title={data.title}
        description={data.description}
        imageSrc={heroImage}
        imageAlt={data.imageAlt}
      />

      <section className="space-y-6">
        {data.groups.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-xl font-semibold text-slate-900">{group.title}</h2>
            <div className="space-y-4">
              {group.items.map((item) => (
                <article
                  key={item.id}
                  id={item.id}
                  className="space-y-2 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <h3 className="text-base font-semibold text-slate-900">{item.question}</h3>
                  <p className="text-sm leading-relaxed text-slate-700">
                    <Fragment>{renderAnswerWithLink(item)}</Fragment>
                  </p>
                </article>
              ))}
            </div>
          </section>
        ))}
      </section>
    </PageShell>
  );
}
