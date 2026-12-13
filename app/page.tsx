import WebPageJsonLd from "@/components/seo/WebPageJsonLd";
import { PAID_PLANS_ENABLED } from "@/config/features";
import HeroSection from "@/sections/home/HeroSection";
import FeaturedGuidesSection from "@/sections/home/FeaturedGuidesSection";
import PopularCalculatorsSection from "@/sections/home/PopularCalculatorsSection";
import PopularToolsSection from "@/sections/home/PopularToolsSection";
import ValuePropsSection from "@/sections/home/ValuePropsSection";
import { getBrandCopy } from "@/config/brand";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { getMessages } from "@/utils/messages";
import { buildPageMetadata } from "@/utils/metadata";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  const brandContent = getBrandCopy(locale);
  const copy = getMessages(locale).home.seo;
  const description =
    locale === "tr"
      ? "Cıvata, tork, dişli ve rulman için görünür formüller, birim kontrolleri ve araca özgü referanslarla izlenebilir mekanik hesap akışları."
      : copy.description;
  const baseTitle = locale === "tr" ? "Mekanik Mühendislik Hesaplayıcıları" : "Mechanical Engineering Calculators";
  const base = buildPageMetadata({
    title: baseTitle,
    description,
    path: "/",
    locale,
    openGraph: {
      siteName: brandContent.siteName,
    },
  });

  if (locale !== "tr") {
    return base;
  }

  return {
    ...base,
    title: "TORQYX — Mekanik Mühendislik Hesaplayıcıları",
    description,
    openGraph: {
      ...(base.openGraph ?? {}),
      title: "TORQYX — Mekanik Mühendislik Hesaplayıcıları",
      description,
    },
    twitter: {
      ...(base.twitter ?? {}),
      title: "TORQYX — Mekanik Mühendislik Hesaplayıcıları",
      description,
    },
  };
}

export default async function Home() {
  const locale = await getLocaleFromCookies();
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <WebPageJsonLd />
      <HeroSection locale={locale} />
      {PAID_PLANS_ENABLED ? <ValuePropsSection locale={locale} /> : null}
      <FeaturedGuidesSection locale={locale} />
      <PopularCalculatorsSection locale={locale} />
      <PopularToolsSection locale={locale} />
    </main>
  );
}
