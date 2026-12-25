import ToolPageIntro from "@/components/tools/ToolPageIntro";
import ToolPageWithDocs from "@/components/tools/ToolPageWithDocs";
import { getLocaleFromCookies } from "@/utils/locale-server";
import ToolSeo from "@/components/tools/ToolSeo";
import { buildToolMetadata } from "@/utils/tool-seo";

export async function generateMetadata() {
  const locale = await getLocaleFromCookies();
  return buildToolMetadata("shaft-torsion", locale);
}

export default async function ShaftTorsionPage() {
  const locale = await getLocaleFromCookies();
  return (
    <>
      <ToolSeo toolId="shaft-torsion" locale={locale} />
      <ToolPageIntro toolId="shaft-torsion" locale={locale} />
      <ToolPageWithDocs toolId="shaft-torsion" locale={locale} />
    </>
  );
}
