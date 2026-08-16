'use client';

import Link from 'next/link';
import { useState } from 'react';

const zones = [
  {
    key: 'old-faridabad',
    label: 'Old Faridabad',
    price: '₹1.4 Cr – ₹3.0 Cr',
    summary: 'The established, fully built-out side of the city, where resale demand is deepest.',
    localities: ['Sector 15', 'Sector 14', 'Sector 21'],
    points: ['Reputed schools within walking distance', 'Sector 15 market and civic amenities', 'Strongest resale demand in Faridabad'],
    href: '/localities/sector-15'
  },
  {
    key: 'greater-faridabad',
    label: 'Greater Faridabad',
    price: '₹95 Lakh – ₹1.6 Cr',
    summary: 'Newer construction on wider roads, with the best value per square foot in the city.',
    localities: ['Sector 85', 'Sector 88', 'Sector 89'],
    points: ['Modern gated projects with lift and parking', 'Planned sector layouts and green belts', 'Fast access to the Delhi–Mumbai Expressway'],
    href: '/localities/greater-faridabad'
  },
  {
    key: 'neharpar',
    label: 'Neharpar',
    price: '₹85 Lakh – ₹1.4 Cr',
    summary: 'The value entry point for buyers who want an independent floor without stretching the budget.',
    localities: ['Neharpar', 'Sector 79', 'Sector 81'],
    points: ['Entry-level pricing for independent floors', 'Good transport links across the city', 'Growing retail and school infrastructure'],
    href: '/localities/neharpar'
  },
  {
    key: 'central',
    label: 'Central Faridabad',
    price: '₹1.1 Cr – ₹1.8 Cr',
    summary: 'Well-connected middle ground with parks, schools and easy access to both ends of the city.',
    localities: ['Sector 37', 'Sector 17', 'Sector 16'],
    points: ['Family-friendly streets and parks', 'Close to metro stations on the Violet Line', 'Balanced pricing and everyday convenience'],
    href: '/localities/sector-37'
  }
];

export default function SectorsTabs() {
  const [active, setActive] = useState(zones[0].key);
  const current = zones.find((zone) => zone.key === active) ?? zones[0];

  return (
    <section id="sectors" className="container py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">Faridabad Zones</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Where to buy a builder floor in Faridabad
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          Faridabad breaks down into four distinct property markets. Compare budgets, sectors and trade-offs before you
          shortlist.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4 rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
          <div role="tablist" aria-label="Faridabad property zones" className="flex flex-wrap gap-3">
            {zones.map((zone) => (
              <button
                key={zone.key}
                type="button"
                role="tab"
                id={`zone-tab-${zone.key}`}
                aria-selected={active === zone.key}
                aria-controls={`zone-panel-${zone.key}`}
                onClick={() => setActive(zone.key)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  active === zone.key
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                {zone.label}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id={`zone-panel-${current.key}`}
            aria-labelledby={`zone-tab-${current.key}`}
            className="rounded-[28px] bg-slate-950 px-6 py-8 text-white shadow-xl"
          >
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{current.label}</p>
            <h3 className="mt-4 text-3xl font-semibold">Typical budget</h3>
            <p className="mt-2 text-4xl font-semibold text-white">{current.price}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Sectors</p>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-100">
                  {current.localities.map((locality) => (
                    <li key={locality}>• {locality}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl bg-white/10 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-slate-300">Why buyers choose it</p>
                <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-100">
                  {current.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-slate-50 p-6 shadow-sm">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),transparent_40%)]" />
          <div className="relative grid gap-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Area guide</p>
              <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                Builder floors in {current.label}, Faridabad
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-600">{current.summary}</p>
              <div className="mt-6 space-y-3 text-sm text-slate-600">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">Configurations</p>
                  <p className="mt-2">3BHK and 4BHK independent floors, ready to move or near handover.</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-semibold text-slate-950">What we verify</p>
                  <p className="mt-2">Title documents, approved plans, covered area and handover timelines.</p>
                </div>
              </div>
              <Link
                href={current.href}
                className="mt-6 inline-flex items-center text-sm font-bold text-blue-600 transition hover:underline"
              >
                Explore {current.label} listings →
              </Link>
            </div>
            <div className="relative rounded-[28px] bg-slate-900 p-6 text-white">
              <div className="absolute inset-x-6 top-6 h-[180px] rounded-[28px] bg-gradient-to-br from-blue-500/20 via-cyan-500/10 to-transparent" />
              <div className="relative h-full">
                <div className="mb-6 flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="h-3.5 w-3.5 rounded-full bg-emerald-400" />
                  <p className="text-sm text-slate-100">Faridabad sector map</p>
                </div>
                <div className="relative h-[340px] overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/90 p-5">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-40" />
                  <div className="relative h-full">
                    <div className="absolute left-6 top-10 flex items-center gap-2 rounded-3xl bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-sm">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      Sector 15 &amp; 14 — established
                    </div>
                    <div className="absolute right-6 top-28 flex items-center gap-2 rounded-3xl bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-sm">
                      <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
                      Expressway corridor
                    </div>
                    <div className="absolute left-10 bottom-16 flex items-center gap-2 rounded-3xl bg-white/10 px-3 py-2 text-xs text-white backdrop-blur-sm">
                      <span className="h-2.5 w-2.5 rounded-full bg-violet-400" />
                      Greater Faridabad — new builds
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
