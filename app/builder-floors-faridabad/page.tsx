import Link from 'next/link';
import { siteConfig, whatsappNumber } from '@/lib/siteConfig';
import { buildMetadata, buildJsonLd, buildFaqJsonLd, type Faq } from '@/lib/seo';
import { sectors } from '@/lib/sectors';
import { localities } from '@/lib/localities';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'Builder Floors in Faridabad — Sector-Wise Guide & Prices',
  description:
    'A sector-by-sector guide to builder floors in Faridabad: indicative prices for Sector 14, 15, 21, 79, 81, 84, 85, 88 and 89, what each area is like, and how to check a floor before you buy.',
  pathname: '/builder-floors-faridabad',
  keywords: [
    'builder floors Faridabad',
    'builder floor in Faridabad',
    'builder floor price in Faridabad',
    'builder floor Sector 85 Faridabad',
    'builder floor Sector 15 Faridabad',
    'builder floor Sector 89 Faridabad',
    'Faridabad builder floor listings',
    'independent floor Faridabad'
  ]
});

const faqs: Faq[] = [
  {
    question: 'Which is the best sector for a builder floor in Faridabad?',
    answer:
      'There is no single answer — it depends on what you are optimising for. Sector 15, Sector 14 and Sector 21 win on schools, markets and resale liquidity. Sector 85, Sector 88 and Sector 89 in Greater Faridabad win on newer construction, wider roads and price per square foot. Buyers with a commute towards Delhi usually prefer old Faridabad; buyers heading towards the expressway prefer the 80s sectors.'
  },
  {
    question: 'What does a 3BHK builder floor cost in Faridabad?',
    answer:
      'Expect roughly ₹95 lakh to ₹1.6 Cr in Greater Faridabad and Neharpar, and about ₹1.5 Cr to ₹3 Cr in Sector 14, 15 and 21. Ground floors with a lawn and top floors with a terrace carry a premium over middle floors.'
  },
  {
    question: 'Are ready-to-move builder floors available in Faridabad?',
    answer:
      'Yes, in every sector on this page. Ready-to-move units come with completed interiors, a working lift, covered parking and a confirmed handover date, which removes the construction risk you carry with an under-construction booking.'
  },
  {
    question: 'What should I check before buying a builder floor in Faridabad?',
    answer:
      'Four things: the ownership chain and mutation records, the approved building plan against what has actually been constructed, the real covered area versus the advertised super area, and whether the builder has an occupancy or completion certificate. We verify all four before you pay any token amount.'
  },
  {
    question: 'Is Faridabad well connected for daily commutes?',
    answer:
      'Old Faridabad sits on the Delhi Metro Violet Line with several stations along the Mathura Road corridor. Greater Faridabad connects to the Delhi–Mumbai Expressway and onward to Noida via the Faridabad–Noida–Ghaziabad road, which makes it practical for buyers working across NCR.'
  }
];

const jsonLd = buildJsonLd('/builder-floors-faridabad');
const faqJsonLd = buildFaqJsonLd(faqs);

const checks = [
  {
    title: 'Ownership chain',
    text: 'Every previous transfer traced, with mutation records matching the seller named on the agreement.'
  },
  {
    title: 'Approved plan',
    text: 'The sanctioned building plan compared against what is standing, floor by floor.'
  },
  {
    title: 'Covered area',
    text: 'Measured carpet and covered area against the super area used to quote the price.'
  },
  {
    title: 'Completion status',
    text: 'Occupancy or completion certificate, electricity and water connections, and pending dues.'
  }
];

export default function BuilderFloorsFaridabadPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />
      <JsonLd data={faqJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">Builder Floors in Faridabad</li>
        </ol>
      </nav>

      <div className="max-w-4xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Sector-Wise Guide</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Builder floors in Faridabad, sector by sector
        </h1>
        <p className="text-lg leading-8 text-slate-700">
          Faridabad has more builder floor supply than almost anywhere else in NCR, and the price for a comparable 3BHK
          can swing by more than a crore depending on which sector you are standing in. This guide walks through the
          sectors we work in most, what each one is genuinely like, and roughly what you should expect to pay.
        </p>
      </div>

      <div className="mt-16 space-y-6">
        <h2 className="text-3xl font-semibold text-slate-950">Faridabad sectors at a glance</h2>
        <div className="overflow-x-auto rounded-[32px] border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Indicative starting prices for builder floors by Faridabad sector</caption>
            <thead className="bg-slate-50 text-slate-950">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Sector</th>
                <th scope="col" className="px-6 py-4 font-semibold">Known for</th>
                <th scope="col" className="px-6 py-4 font-semibold">3BHK from</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-600">
              {sectors.map((sector) => (
                <tr key={sector.sector}>
                  <th scope="row" className="px-6 py-4 font-semibold text-slate-950">Sector {sector.sector}</th>
                  <td className="px-6 py-4">{sector.headline}</td>
                  <td className="px-6 py-4 font-semibold text-[#D4AF37]">{sector.priceFrom}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500">
          Prices are indicative starting points for a 3BHK independent floor and move with floor level, covered area,
          finish quality and handover status. Call us for a current, sector-specific quote.
        </p>
      </div>

      <div className="mt-20 rounded-[32px] border border-slate-200 bg-slate-50 p-10 shadow-sm">
        <h2 className="text-3xl font-semibold text-slate-950">Popular sectors for builder floors in Faridabad</h2>
        <div className="mt-10 space-y-10">
          {sectors.map((sector) => (
            <article key={sector.sector}>
              <h3 className="text-2xl font-semibold text-slate-950">
                Builder floors in Sector {sector.sector}, Faridabad
              </h3>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">{sector.headline}</p>
              <p className="mt-4 text-base leading-8 text-slate-600">{sector.text}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-20 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-10 shadow-soft">
          <h2 className="text-3xl font-semibold text-slate-950">Why buy in Faridabad</h2>
          <p className="leading-7 text-slate-600">
            Faridabad offers something NCR buyers increasingly struggle to find: a genuinely independent home, in a
            gated setting, at a price that has not detached from reality. Floors near the Delhi–Mumbai Expressway and
            the Violet Line metro corridor keep commutes workable, while park-facing plots and gated society layouts
            give families the space that a comparable budget simply does not buy in Gurgaon or South Delhi.
          </p>
          <p className="leading-7 text-slate-600">
            Lift and covered parking are now standard in most premium projects, and completed sectors have the schools,
            hospitals and retail that make daily life straightforward. The combination of accessibility, green
            surroundings and dependable services is what keeps resale demand steady here.
          </p>
        </div>
        <aside className="rounded-[32px] border border-slate-200 bg-slate-50 p-10">
          <h2 className="text-2xl font-semibold text-slate-950">Talk to a Faridabad advisor</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Send us your budget and the sectors you are considering. We will come back with a shortlist, honest pricing
            and site visits arranged around your schedule.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`tel:${siteConfig.telephone}`} className="inline-flex rounded-2xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-white">
              Call {siteConfig.telephoneDisplay}
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              data-whatsapp="true"
              data-phone={whatsappNumber}
              className="inline-flex rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              WhatsApp
            </a>
          </div>
        </aside>
      </div>

      <div className="mt-20 space-y-6">
        <h2 className="text-3xl font-semibold text-slate-950">What we check before you pay a token amount</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {checks.map((check) => (
            <div key={check.title} className="card">
              <h3 className="text-xl font-semibold text-slate-950">{check.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{check.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 space-y-6 rounded-[32px] border border-slate-200 bg-slate-50 p-10">
        <h2 className="text-3xl font-semibold text-slate-950">Frequently asked questions</h2>
        <div className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-xl font-semibold text-slate-950">{faq.question}</h3>
              <p className="mt-3 text-base leading-8 text-slate-700">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 space-y-6">
        <h2 className="text-3xl font-semibold text-slate-950">Explore Faridabad localities in detail</h2>
        <div className="flex flex-wrap gap-3">
          {localities.map((locality) => (
            <Link
              key={locality.slug}
              href={`/localities/${locality.slug}`}
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-400 hover:text-blue-700"
            >
              Builder floors in {locality.name}
            </Link>
          ))}
        </div>
        <p className="pt-4">
          <Link href="/contact" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-700">
            Talk to our Faridabad team
          </Link>
        </p>
      </div>
    </section>
  );
}
