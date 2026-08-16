import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'About Us | Faridabad Builder Floor Specialists',
  description:
    'Metro Floors is a Faridabad-based builder floor specialist. Fifteen years of sector-level pricing knowledge across Sector 15, Sector 21, Neharpar and Greater Faridabad, for buyers and sellers.',
  pathname: '/about',
  keywords: [
    'builder floor agent Faridabad',
    'Faridabad real estate experts',
    'property dealer Faridabad builder floors',
    'about Metro Floors Faridabad'
  ]
});

const jsonLd = buildJsonLd('/about');

export default function AboutPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">About Us</li>
        </ol>
      </nav>

      <div className="max-w-4xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">About Us</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Faridabad builder floor specialists
        </h1>
        <p className="text-lg leading-8 text-slate-700">
          Metro Floors works in one city and one property type: builder floors in Faridabad. That narrowness is the
          point. It means we know what a floor in Sector 15 actually sold for last month, which builders in the 80s
          sectors hand over on time, and which plots have paperwork worth a second look.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-10 shadow-soft">
          <h2 className="text-3xl font-semibold text-slate-950">Local focus, verifiable results</h2>
          <p className="leading-8 text-slate-600">
            Our team works exclusively with builder floor listings across Faridabad — Sector 14, Sector 15, Sector 21
            and Sector 37 in the older half of the city, and Sectors 79 to 89, Neharpar and Greater Faridabad in the
            newer belt. We have handled more than 500 transactions in these sectors over fifteen years.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-semibold text-slate-950">For buyers</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Sector shortlisting, guided site visits, title and approved-plan verification, price negotiation and
                support through registry and possession.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="font-semibold text-slate-950">For sellers</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Realistic sector-based valuation, listing exposure to active Faridabad buyers, and screening so you only
                meet people who can actually close.
              </p>
            </div>
          </div>
          <p className="leading-8 text-slate-600">
            Start with the{' '}
            <Link href="/builder-floors-faridabad" className="font-semibold text-blue-600 hover:underline">
              sector-wise guide
            </Link>{' '}
            or the{' '}
            <Link href="/localities" className="font-semibold text-blue-600 hover:underline">
              locality comparison
            </Link>{' '}
            to see how we think about the market.
          </p>
        </div>

        <aside className="rounded-[32px] border border-slate-200 bg-slate-50 p-10">
          <h2 className="text-2xl font-semibold text-slate-950">How we work</h2>
          <div className="mt-6 space-y-4 text-sm leading-7 text-slate-700">
            <p>• We quote covered area honestly, not inflated super area.</p>
            <p>• We check the ownership chain before you pay a token amount.</p>
            <p>• We tell you when a property is overpriced, including our own listings.</p>
            <p>• We stay reachable after the registry, not just before it.</p>
          </div>
          <div className="mt-8 space-y-2 text-sm text-slate-700">
            <p className="font-semibold text-slate-950">Visit our Faridabad office</p>
            <address className="not-italic leading-7">
              {siteConfig.address.street}
              <br />
              {siteConfig.address.city}, {siteConfig.address.region} - {siteConfig.address.postalCode}
            </address>
            <p>
              <a href={`tel:${siteConfig.telephone}`} className="font-semibold text-blue-600 hover:underline">
                {siteConfig.telephoneDisplay}
              </a>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
