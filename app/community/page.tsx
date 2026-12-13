import { permanentRedirect } from "next/navigation";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";

export default async function CommunityRedirectPage() {
  const locale = await getLocaleFromCookies();
  permanentRedirect(withLocalePrefix("/faq", locale));
}
