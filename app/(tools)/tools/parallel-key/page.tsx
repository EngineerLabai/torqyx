import ToolPageIntro from "@/components/tools/ToolPageIntro";
import ToolPageWithDocs from "@/components/tools/ToolPageWithDocs";
import ToolSeo from "@/components/tools/ToolSeo";
import { getLocaleFromCookies } from "@/utils/locale-server";
import { buildToolMetadata } from "@/utils/tool-seo";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  return buildToolMetadata("parallel-key", locale);
}

export default async function ParallelKeyPage() {
  const locale = await getLocaleFromCookies();
  return (
    <>
      <ToolSeo toolId="parallel-key" locale={locale} />
      <ToolPageIntro toolId="parallel-key" locale={locale} />
      <ToolPageWithDocs toolId="parallel-key" locale={locale} />
    </>
  );
}
