/**
 * Renders structured data. React escapes plain text children of <script>, which
 * corrupts JSON-LD (ampersands and quotes become HTML entities), so the payload
 * has to go in through dangerouslySetInnerHTML.
 */
export default function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
