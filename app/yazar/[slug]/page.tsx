import { permanentRedirect } from "next/navigation";
import { CANONICAL_AUTHOR } from "@/config/author";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";

type AuthorPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AuthorPage({ params }: AuthorPageProps) {
  await params;
  const locale = await getLocaleFromCookies();
  permanentRedirect(withLocalePrefix(CANONICAL_AUTHOR.aboutPath, locale));
}
