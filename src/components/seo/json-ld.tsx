export function JsonLd({ data }: { data: Record<string, unknown>[] }) {
  const graph = {
    "@context": "https://schema.org",
    "@graph": data,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
