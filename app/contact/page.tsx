import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import { siteConfig, whatsappNumber } from '@/lib/siteConfig';

export const metadata = buildMetadata({
  title: 'Contact Our Faridabad Builder Floor Advisors',
  description:
    'Contact our Faridabad builder floor advisors on +91 92893 22289 for shortlists, sector-wise pricing and site visits in Sector 15, Sector 21, Neharpar and Greater Faridabad.',
  pathname: '/contact',
  keywords: [
    'contact builder floor Faridabad',
    'builder floor agent Faridabad contact',
    'site visit Faridabad builder floor',
    'property enquiry Faridabad'
  ]
});

const jsonLd = buildJsonLd('/contact');

const contactPointJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  url: `${siteConfig.url}/contact`,
  mainEntity: {
    '@id': `${siteConfig.url}/#organization`
  }
};

export default function ContactPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />
      <JsonLd data={contactPointJsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">Contact</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[0.95fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Contact</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Talk to our Faridabad builder floor advisors
          </h1>
          <p className="text-lg leading-8 text-slate-700">
            Tell us your budget and the sectors you are considering. We will send back a shortlist with real prices —
            usually the same day — and arrange site visits across Sector 15, Sector 14, Sector 21, Sector 37, Neharpar
            and Greater Faridabad.
          </p>

          <div className="grid gap-5 rounded-[32px] border border-slate-200 bg-slate-50 p-8">
            <div>
              <p className="text-sm font-semibold text-slate-950">Phone &amp; WhatsApp</p>
              <p className="mt-2 text-sm text-slate-600">
                <a href={`tel:${siteConfig.telephone}`} className="font-semibold text-blue-600 hover:underline">
                  {siteConfig.telephoneDisplay}
                </a>
                {' · '}
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  data-whatsapp="true"
                  data-phone={whatsappNumber}
                  className="font-semibold text-blue-600 hover:underline"
                >
                  WhatsApp us
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">Email</p>
              <p className="mt-2 text-sm text-slate-600">
                <a href={`mailto:${siteConfig.email}`} className="font-semibold text-blue-600 hover:underline">
                  {siteConfig.email}
                </a>
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">Faridabad office</p>
              <address className="mt-2 text-sm not-italic leading-7 text-slate-600">
                {siteConfig.legalName}
                <br />
                {siteConfig.address.street}
                <br />
                {siteConfig.address.city}, {siteConfig.address.region} - {siteConfig.address.postalCode}
              </address>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">Opening hours</p>
              <p className="mt-2 text-sm text-slate-600">
                Monday to Saturday, {siteConfig.openingHours.opens} – {siteConfig.openingHours.closes}. Closed Sunday.
              </p>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
