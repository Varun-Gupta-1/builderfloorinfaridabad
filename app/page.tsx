import Link from 'next/link';
import { buildMetadata, buildJsonLd, buildFaqJsonLd } from '@/lib/seo';
import { siteConfig, whatsappNumber } from '@/lib/siteConfig';
import { localities } from '@/lib/localities';
import { homeFaqs } from '@/lib/faqs';
import JsonLd from '@/components/JsonLd';
import LocalityCard from '@/components/LocalityCard';
import Hero from '@/components/Hero';
import ServicesGrid from '@/components/ServicesGrid';
import SectorsTabs from '@/components/SectorsTabs';
import TestimonialsCarousel from '@/components/TestimonialsCarousel';
import WhatsAppButton from '@/components/WhatsAppButton';

export const metadata = buildMetadata({
  title: 'Builder Floors in Faridabad | Ready to Move 3BHK & 4BHK Independent Floors',
  description:
    'Buy a builder floor in Faridabad — ready-to-move 3BHK and 4BHK independent floors in Sector 15, Sector 14, Sector 21, Neharpar and Greater Faridabad. Verified titles, sector-wise pricing and same-day site visits.',
  pathname: '/',
  keywords: [
    'builder floors in Faridabad',
    'builder floor in Faridabad',
    'independent floors in Faridabad',
    'ready to move builder floor Faridabad',
    '3BHK builder floor Faridabad',
    '4BHK builder floor Faridabad',
    'Sector 15 builder floors',
    'Sector 14 builder floors',
    'Sector 21 builder floors',
    'Neharpar builder floors',
    'Greater Faridabad builder floors',
    'builder floors near me Faridabad'
  ]
});

const jsonLd = buildJsonLd('/');
const faqJsonLd = buildFaqJsonLd(homeFaqs);

const featuredSectors = [
  {
    name: 'Sector 15',
    price: 'From ₹1.6 Cr',
    detail: 'Established address, top schools, deepest resale demand',
    href: '/localities/sector-15',
    image: '/og/sector-15.png'
  },
  {
    name: 'Sector 14',
    price: 'From ₹1.5 Cr',
    detail: 'Family sector close to the Delhi border and metro',
    href: '/localities/sector-14',
    image: '/og/sector-14.png'
  },
  {
    name: 'Sector 21',
    price: 'From ₹1.4 Cr',
    detail: 'Quiet, landscaped streets with well-planned layouts',
    href: '/localities/sector-21',
    image: '/og/sector-21.png'
  },
  {
    name: 'Sector 37',
    price: 'From ₹1.2 Cr',
    detail: 'Central location with parks, schools and easy access',
    href: '/localities/sector-37',
    image: '/og/sector-37.png'
  },
  {
    name: 'Neharpar',
    price: 'From ₹85 Lakh',
    detail: 'Best value entry point for an independent floor',
    href: '/localities/neharpar',
    image: '/og/neharpar.png'
  },
  {
    name: 'Greater Faridabad',
    price: 'From ₹95 Lakh',
    detail: 'New construction near the Delhi–Mumbai Expressway',
    href: '/localities/greater-faridabad',
    image: '/og/greater-faridabad.png'
  }
];

const differentiators = [
  {
    title: 'Independent Living',
    description: 'A whole floor to yourself — private entry, no shared walls with neighbours above or below.'
  },
  {
    title: 'Faridabad Sector Knowledge',
    description: 'Fifteen years of on-the-ground pricing data across old Faridabad and the Greater Faridabad sectors.'
  },
  {
    title: 'Ready to Move',
    description: 'Finished interiors, working lift and covered parking, with a handover date you can actually plan around.'
  },
  {
    title: 'Legal Clarity',
    description: 'Ownership chain, approved plans and covered area verified before you pay a token amount.'
  },
  {
    title: 'Lower Maintenance',
    description: 'None of the recurring society charges that come with a large multi-storey apartment complex.'
  },
  {
    title: 'After the Registry',
    description: 'We stay involved through possession, snag lists and the paperwork that follows handover.'
  }
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={faqJsonLd} />
      <Hero />

      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">Faridabad Property Guide</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Buying a builder floor in Faridabad
          </h2>
          <p className="mt-6 text-base leading-8 text-slate-600">
            A builder floor is a single independent unit that takes up one entire floor of a low-rise building. In
            Faridabad it has become the default choice for families who want apartment-style convenience — lift, covered
            parking, gated access — without the crowding and monthly maintenance of a high-rise society.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            The city splits into two very different markets. Old Faridabad — Sectors 14, 15, 21 and 37 — is fully built
            out, with mature schools, markets and the strongest resale demand in the city, and prices to match. Greater
            Faridabad and Neharpar, running through Sectors 79 to 89, offer newer construction on wider roads at a
            noticeably lower price per square foot, with the Delhi–Mumbai Expressway and the metro corridor steadily
            improving connectivity.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Whichever side you lean towards, the same three things decide whether a builder floor in Faridabad is worth
            the asking price: a clean ownership chain, an approved building plan that matches what is actually built,
            and honest covered-area numbers. We check all three before you commit.
          </p>
        </div>
      </section>

      <ServicesGrid />

      <section className="bg-[#F8F9FA] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#2C3E50]">Sectors We Cover</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Builder floors across every Faridabad sector
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              Compare indicative starting prices and what each locality is actually like to live in, then dive into the
              sector that fits your budget.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSectors.map((card) => (
              <div
                key={card.name}
                className="overflow-hidden rounded-[8px] border border-slate-200 bg-white shadow-[0_4px_15px_rgba(0,0,0,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(0,0,0,0.15)]"
              >
                <div className="h-[220px] overflow-hidden bg-slate-200">
                  <img
                    src={card.image}
                    alt={`Builder floors in ${card.name}, Faridabad`}
                    width={1200}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#2C3E50]">{card.name}</h3>
                  <p className="mt-3 text-[18px] font-bold text-[#D4AF37]">{card.price}</p>
                  <p className="mt-3 text-sm font-light leading-7 text-[#666]">{card.detail}</p>
                  <Link href={card.href} className="mt-5 inline-block text-[14px] font-bold text-[#D4AF37] transition hover:underline">
                    Builder floors in {card.name} →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/builder-floors-faridabad"
              className="inline-flex items-center justify-center rounded-full bg-[#2C3E50] px-8 py-4 text-sm font-semibold text-white transition hover:opacity-95"
            >
              See the full Faridabad sector guide →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#2C3E50]">Why Metro Floors</p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#2C3E50] sm:text-5xl">
            Why buyers choose a builder floor in Faridabad
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-light leading-8 text-[#666]">
            What an independent floor gives you that a high-rise flat does not — and what we do to make sure you get it.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((card) => (
            <div key={card.title} className="rounded-[8px] bg-[#F8F9FA] p-8 shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition duration-300 hover:bg-[#F0F0F0] hover:shadow-[0_4px_20px_rgba(0,0,0,0.12)]">
              <h3 className="text-[18px] font-bold text-[#2C3E50]">{card.title}</h3>
              <p className="mt-3 text-[14px] font-light leading-7 text-[#666]">{card.description}</p>
            </div>
          ))}
        </div>
      </section>

      <SectorsTabs />

      <section className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-10 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">Localities</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Faridabad builder floors by neighbourhood</h2>
          <p className="mt-4 text-base leading-8 text-slate-600">
            Detailed guides to the localities where we do the most business, with the amenities, connectivity and
            pricing that shape each one.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {localities.map((locality) => (
              <LocalityCard key={locality.slug} locality={locality} />
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="container mx-auto px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">FAQs</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Builder floors in Faridabad — common questions
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-slate-200 rounded-[32px] border border-slate-200 bg-white">
          {homeFaqs.map((faq) => (
            <details key={faq.question} className="group p-8" open>
              <summary className="cursor-pointer list-none text-xl font-semibold text-slate-950 marker:hidden">
                <h3 className="inline">{faq.question}</h3>
              </summary>
              <p className="mt-4 text-base leading-8 text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <TestimonialsCarousel />

      <section id="contact" className="container mx-auto px-4 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-slate-200 bg-gradient-to-r from-white to-slate-50 p-10 text-center shadow-sm">
          <h2 className="text-3xl font-semibold text-slate-950">Looking for a builder floor in Faridabad?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Tell us your budget and preferred sector, and we will send back a shortlist with real prices — usually the
            same day.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <a href={`tel:${siteConfig.telephone}`} className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
              Call {siteConfig.telephoneDisplay}
            </a>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              data-whatsapp="true"
              data-phone={whatsappNumber}
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              WhatsApp us
            </a>
            <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-blue-600 bg-blue-50 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-100">
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppButton />
    </>
  );
}
