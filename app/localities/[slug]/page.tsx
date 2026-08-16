import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig, whatsappNumber } from '@/lib/siteConfig';
import { buildMetadata, buildJsonLd, buildFaqJsonLd } from '@/lib/seo';
import { localities, getLocality } from '@/lib/localities';
import JsonLd from '@/components/JsonLd';

interface Params {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return localities.map((locality) => ({ slug: locality.slug }));
}

export function generateMetadata({ params }: Params) {
  const locality = getLocality(params.slug);

  if (!locality) {
    return { title: 'Locality not found', robots: { index: false, follow: false } };
  }

  return buildMetadata({
    title: locality.seoTitle,
    description: locality.seoDescription,
    pathname: `/localities/${locality.slug}`,
    image: `/og/${locality.slug}.png`,
    keywords: [
      `builder floors in ${locality.name} Faridabad`,
      `builder floor ${locality.name}`,
      `independent floor ${locality.name} Faridabad`,
      `3BHK ${locality.name} Faridabad`,
      'builder floors in Faridabad'
    ]
  });
}

export default function LocalityDetailPage({ params }: Params) {
  const locality = getLocality(params.slug);

  if (!locality) {
    notFound();
  }

  const jsonLd = buildJsonLd(`/localities/${locality.slug}`);
  const faqs = [
    {
      question: `What does a builder floor in ${locality.name} cost?`,
      answer: `Builder floors in ${locality.name}, Faridabad start from around ${locality.priceFrom} for a 3BHK independent floor. The final price depends on the floor level, covered area, finish quality and whether the unit is ready to move.`
    },
    {
      question: `Who should buy in ${locality.name}?`,
      answer: `${locality.bestFor}`
    },
    {
      question: `How well connected is ${locality.name}?`,
      answer: locality.connectivity
    }
  ];
  const faqJsonLd = buildFaqJsonLd(faqs);
  const nearbyLocalities = locality.nearby
    .map((slug) => getLocality(slug))
    .filter((item): item is NonNullable<ReturnType<typeof getLocality>> => Boolean(item));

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
          <li>
            <Link href="/localities" className="transition hover:text-slate-900">Faridabad Localities</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">{locality.name}</li>
        </ol>
      </nav>

      <div className="max-w-4xl space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">{locality.name}, Faridabad</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Builder floors in {locality.name}, Faridabad
        </h1>
        <p className="text-lg leading-8 text-slate-700">{locality.description}</p>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <dt className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">3BHK from</dt>
            <dd className="mt-2 text-2xl font-bold text-slate-950">{locality.priceFrom}</dd>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <dt className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600">Best for</dt>
            <dd className="mt-2 text-base leading-7 text-slate-700">{locality.bestFor}</dd>
          </div>
        </dl>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white p-10 shadow-soft">
          <h2 className="text-3xl font-semibold text-slate-950">
            What {locality.name} is actually like
          </h2>
          <p className="leading-8 text-slate-600">{locality.overview}</p>
          <div>
            <h3 className="text-xl font-semibold text-slate-950">Connectivity</h3>
            <p className="mt-3 leading-8 text-slate-600">{locality.connectivity}</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {locality.highlights.map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <p className="font-semibold text-slate-950">{item}</p>
              </div>
            ))}
          </div>
        </div>

        <aside className="rounded-[32px] border border-slate-200 bg-slate-50 p-10">
          <h2 className="text-2xl font-semibold text-slate-950">See {locality.name} floors this week</h2>
          <p className="mt-4 leading-7 text-slate-600">
            Tell us your budget and we will send a shortlist of verified builder floors in {locality.name} with real
            prices, then arrange visits around your schedule.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-slate-700">
            <li>• Title and approved-plan checks before you pay a token</li>
            <li>• Sector-level price benchmarks for {locality.name}</li>
            <li>• Support through registry, possession and handover</li>
          </ul>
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

      <div className="mt-20 space-y-8 rounded-[32px] border border-slate-200 bg-slate-50 p-10">
        <h2 className="text-3xl font-semibold text-slate-950">{locality.name} builder floors — FAQs</h2>
        {faqs.map((faq) => (
          <div key={faq.question}>
            <h3 className="text-xl font-semibold text-slate-950">{faq.question}</h3>
            <p className="mt-3 leading-8 text-slate-700">{faq.answer}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 space-y-6">
        <h2 className="text-3xl font-semibold text-slate-950">Nearby localities to compare</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {nearbyLocalities.map((item) => (
            <Link key={item.slug} href={`/localities/${item.slug}`} className="card transition hover:-translate-y-1 hover:border-slate-300">
              <h3 className="text-xl font-semibold text-slate-950">{item.name}</h3>
              <p className="mt-2 text-sm font-semibold text-[#D4AF37]">3BHK from {item.priceFrom}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
            </Link>
          ))}
        </div>
        <p className="pt-2 text-base leading-8 text-slate-600">
          Still comparing? The{' '}
          <Link href="/builder-floors-faridabad" className="font-semibold text-blue-600 hover:underline">
            full Faridabad sector guide
          </Link>{' '}
          covers indicative prices for every sector we work in.
        </p>
      </div>
    </section>
  );
}
