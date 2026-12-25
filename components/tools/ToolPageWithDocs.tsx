import ToolPageClient from "@/components/tools/ToolPageClient";
import { getToolDocsResponse } from "@/lib/toolDocs/loadToolDoc";
import type { Locale } from "@/utils/locale";

type ToolPageWithDocsProps = {
  toolId: string;
  locale: Locale;
};

/**
 * Render this without a Suspense boundary. Large boundaries are streamed as a hidden block at the end
 * of the page, so crawlers that do not run scripts saw the calculators without their main text.
 */
export default async function ToolPageWithDocs({ toolId, locale }: ToolPageWithDocsProps) {
  const initialDocs = await getToolDocsResponse(toolId, locale);

  return <ToolPageClient toolId={toolId} initialDocs={initialDocs} hideIntro />;
}
