import ToolPageIntro from "@/components/tools/ToolPageIntro";
import ToolPageWithDocs from "@/components/tools/ToolPageWithDocs";
import { getLocaleFromCookies } from "@/utils/locale-server";
import ToolSeo from "@/components/tools/ToolSeo";
import { buildToolMetadata } from "@/utils/tool-seo";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  return buildToolMetadata("bearing-life", locale);
}

export default async function BearingLifePage() {
  const locale = await getLocaleFromCookies();
  return (
    <>
      <ToolSeo toolId="bearing-life" locale={locale} />
      <ToolPageIntro toolId="bearing-life" locale={locale} />
      <ToolPageWithDocs toolId="bearing-life" locale={locale} />
    </>
  );
}
