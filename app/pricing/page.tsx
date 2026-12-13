import { notFound, permanentRedirect } from "next/navigation";
import { PAID_PLANS_ENABLED } from "@/config/features";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { withLocalePrefix } from "@/utils/locale-path";

export default async function PricingPage() {
  /* seo-h1: delegated-to-child */
  if (!PAID_PLANS_ENABLED) {
    notFound();
  }
  const locale = await getLocaleFromCookies();
  permanentRedirect(withLocalePrefix("/tools", locale));
}
