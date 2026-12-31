// Escape '<' so data cannot terminate the script element. Use only trusted
// repository-owned data; never inject user-supplied HTML.
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
