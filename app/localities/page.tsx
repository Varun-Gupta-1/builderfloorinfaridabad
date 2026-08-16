import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { localities } from '@/lib/localities';
import JsonLd from '@/components/JsonLd';
import LocalityCard from '@/components/LocalityCard';

export const metadata = buildMetadata({
  title: 'Faridabad Localities for Builder Floors | Sector-Wise Prices',
  description:
    'Compare Faridabad localities for builder floors — Sector 15, Sector 14, Sector 21, Sector 37, Neharpar and Greater Faridabad — with starting prices, connectivity and who each area suits.',
  pathname: '/localities',
  keywords: [
    'Faridabad localities builder floors',
    'best locality for builder floor Faridabad',
    'Sector 15 builder floors',
    'Neharpar builder floors',
    'Greater Faridabad builder floors'
  ]
});

const jsonLd = buildJsonLd('/localities');

const itemListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Faridabad localities for builder floors',
  itemListElement: localities.map((locality, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: `Builder floors in ${locality.name}, Faridabad`,
    url: `${siteConfig.url}/localities/${locality.slug}`
  }))
};

export default function LocalitiesPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />
      <JsonLd data={itemListJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">Faridabad Localities</li>
        </ol>
      </nav>

      <div className="max-w-3xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Faridabad Localities</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Where to buy a builder floor in Faridabad
        </h1>
        <p className="text-lg leading-8 text-slate-700">
          The same 3BHK independent floor can cost ₹85 lakh in Neharpar or ₹1.6 Cr in Sector 15. These guides break down
          what you actually get for the money in each locality — the schools, the commute, the age of the construction
          and how quickly floors resell.
        </p>
      </div>

      <div className="mt-12 overflow-x-auto rounded-[32px] border border-slate-200 bg-white shadow-sm">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Faridabad localities compared by starting price and buyer profile</caption>
          <thead className="bg-slate-50 text-slate-950">
            <tr>
              <th scope="col" className="px-6 py-4 font-semibold">Locality</th>
              <th scope="col" className="px-6 py-4 font-semibold">3BHK from</th>
              <th scope="col" className="px-6 py-4 font-semibold">Best for</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-slate-600">
            {localities.map((locality) => (
              <tr key={locality.slug}>
                <th scope="row" className="px-6 py-4 font-semibold text-slate-950">
                  <Link href={`/localities/${locality.slug}`} className="hover:text-blue-600 hover:underline">
                    {locality.name}
                  </Link>
                </th>
                <td className="px-6 py-4 font-semibold text-[#D4AF37]">{locality.priceFrom}</td>
                <td className="px-6 py-4">{locality.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {localities.map((locality) => (
          <LocalityCard key={locality.slug} locality={locality} />
        ))}
      </div>

      <p className="mt-12 text-base leading-8 text-slate-600">
        Prefer to compare by sector number? The{' '}
        <Link href="/builder-floors-faridabad" className="font-semibold text-blue-600 hover:underline">
          Faridabad sector-wise guide
        </Link>{' '}
        covers Sectors 14 through 89 with indicative starting prices.
      </p>
    </section>
  );
}
