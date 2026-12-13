import type { StructuredDataByType, StructuredDataType } from "@/types/structured-data";

type JsonLdProps<TType extends StructuredDataType = StructuredDataType> = {
  type?: TType;
  data: StructuredDataByType[TType] | Record<string, unknown>;
  id?: string;
};

export default function JsonLd<TType extends StructuredDataType = StructuredDataType>({
  type,
  data,
  id,
}: JsonLdProps<TType>) {
  const raw = data as Record<string, unknown>;
  const payload: Record<string, unknown> = type
    ? {
        ...raw,
        "@context": "https://schema.org",
        "@type": type,
      }
    : "@context" in raw
      ? raw
      : {
          "@context": "https://schema.org",
          ...raw,
        };

  return (
    // Google Rich Results Test: https://search.google.com/test/rich-results
    <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }} />
  );
}

