import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import PageShell from "@/components/layout/PageShell";
import JsonLd from "@/components/seo/JsonLd";
import { authors, getAuthorBySlug } from "@/config/authors";
import { getBrandCopy } from "@/config/brand";
import { getHeroImageSrc } from "@/lib/assets";
import { getIndexableContentList } from "@/utils/content";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";
import { buildPageMetadata } from "@/utils/metadata";
import { buildBreadcrumbJsonLd, buildLanguageAlternates, buildLocalizedCanonical } from "@/utils/seo";
import { Award, Briefcase, ExternalLink, GraduationCap, UserCheck } from "lucide-react";

type AuthorPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({ params }: AuthorPageProps) {
  const locale = await getLocaleFromCookies();
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  const brandContent = getBrandCopy(locale);

  if (!author) {
    return buildPageMetadata({
      title: locale === "tr" ? "Yazar Bulunamadı" : "Author Not Found",
      description: "",
      path: `/yazar/${slug}`,
      locale,
      noIndex: true,
    });
  }

  const displayName = author.name.includes("[DOLDUR")
    ? locale === "tr"
      ? "Yazar Profili"
      : "Author Profile"
    : author.name;
  const title = `${displayName} — ${locale === "tr" ? author.title : author.titleEn}`;
  const description =
    locale === "tr"
      ? `${author.title}: eğitim, uzmanlık alanları, çalıştığı sektörler ve TORQYX teknik içerikleri.`
      : `${author.titleEn}: education, engineering specialties, industry experience, and published TORQYX guides.`;

  return buildPageMetadata({
    title: `${title} | ${brandContent.siteName}`,
    description,
    path: `/yazar/${author.slug}`,
    locale,
    alternatesLanguages: buildLanguageAlternates(`/yazar/${author.slug}`),
  });
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const locale = await getLocaleFromCookies();
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) {
    notFound();
  }

  const isEn = locale === "en";
  const [guides, blogPosts] = await Promise.all([
    getIndexableContentList("guides", { locale }),
    getIndexableContentList("blog", { locale }),
  ]);

  const roleTitle = isEn ? author.titleEn : author.title;
  const education = isEn ? author.educationEn : author.education;
  const specialties = isEn ? author.specialtiesEn : author.specialties;
  const sectors = isEn ? author.sectorsEn : author.sectors;
  const bio = isEn ? author.bioEn : author.bio;
  const hasRealLinkedin = Boolean(author.linkedinUrl && !author.linkedinUrl.includes("[DOLDUR"));
  const canonical = buildLocalizedCanonical(`/yazar/${author.slug}`, locale);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    jobTitle: roleTitle,
    url: canonical,
    description: bio,
    knowsAbout: specialties,
    ...(hasRealLinkedin ? { sameAs: [author.linkedinUrl] } : {}),
  };

  return (
    <PageShell>
      <JsonLd id="author-person-jsonld" data={personJsonLd} />
      <JsonLd
        id="author-breadcrumb-jsonld"
        data={buildBreadcrumbJsonLd(
          [
            { name: isEn ? "Home" : "Ana Sayfa", path: "/" },
            { name: isEn ? "About" : "Hakkında", path: "/hakkinda" },
            { name: author.name.includes("[DOLDUR") ? (isEn ? "Author" : "Yazar") : author.name, path: `/yazar/${author.slug}` },
          ],
          locale,
        )}
      />

      <PageHero
        title={`${author.name} — ${roleTitle}`}
        description={bio}
        eyebrow={isEn ? "Author & Technical Reviewer" : "Yazar ve Teknik Sorumlu"}
        imageSrc={getHeroImageSrc("about")}
        imageAlt={roleTitle}
      />

      <article className="space-y-8 rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm md:p-8 md:text-base">
        <section className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 font-semibold text-slate-900">
              <GraduationCap className="h-4 w-4 text-brand" />
              <span>{isEn ? "Education" : "Eğitim"}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 md:text-sm">{education}</p>
          </div>

          <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
            <div className="flex items-center gap-2 font-semibold text-slate-900">
              <Briefcase className="h-4 w-4 text-brand" />
              <span>{isEn ? "Experience & Sectors" : "Deneyim ve Sektörler"}</span>
            </div>
            <p className="mt-2 text-xs text-slate-600 md:text-sm">
              {isEn ? "Experience:" : "Deneyim:"} {author.experienceYears}
            </p>
            <p className="mt-1 text-xs text-slate-600 md:text-sm">{sectors.join(" · ")}</p>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <Award className="h-4 w-4 text-brand" />
            <h2 className="text-base font-semibold md:text-lg">
              {isEn ? "Engineering Specialties" : "Uzmanlık Alanları"}
            </h2>
          </div>
          <ul className="flex flex-wrap gap-2">
            {specialties.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <UserCheck className="h-4 w-4 text-brand" />
            <h2 className="text-base font-semibold md:text-lg">
              {isEn ? "Verification & Profile Links" : "Doğrulama ve Profil Bağlantıları"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            {hasRealLinkedin ? (
              <a
                href={author.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 hover:border-brand hover:text-brand"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-800">
                LinkedIn: {author.linkedinUrl ?? "[DOLDUR: LinkedIn URL]"}
              </span>
            )}
            <Link
              href={withLocalePrefix("/editoryal-politika", locale)}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 hover:border-brand hover:text-brand"
            >
              {isEn ? "Editorial Policy" : "Editoryal Politika"}
            </Link>
            <Link
              href={withLocalePrefix("/metodoloji", locale)}
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-800 hover:border-brand hover:text-brand"
            >
              {isEn ? "Calculation Methodology" : "Hesaplama Metodolojisi"}
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            {isEn ? "Published Engineering Guides" : "Yayınlanan Mühendislik Rehberleri"}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {guides.slice(0, 12).map((item) => (
              <Link
                key={item.slug}
                href={withLocalePrefix(`/guides/${item.slug}`, locale)}
                className="rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-800 transition hover:border-brand hover:text-brand"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-base font-semibold text-slate-900 md:text-lg">
            {isEn ? "Published Technical Articles" : "Yayınlanan Teknik Makaleler"}
          </h2>
          <div className="grid gap-2 sm:grid-cols-2">
            {blogPosts.slice(0, 12).map((item) => (
              <Link
                key={item.slug}
                href={withLocalePrefix(`/blog/${item.slug}`, locale)}
                className="rounded-xl border border-slate-200 p-3 text-xs font-medium text-slate-800 transition hover:border-brand hover:text-brand"
              >
                {item.title}
              </Link>
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
