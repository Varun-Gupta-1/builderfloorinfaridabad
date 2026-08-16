import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'Builder Floor Projects in Faridabad | Ongoing & Completed',
  description:
    'Ongoing and completed builder floor projects in Faridabad across Sector 15, Sector 21, Sector 85 and Greater Faridabad — construction status, handover timelines and possession-ready floors.',
  pathname: '/projects',
  keywords: [
    'builder floor projects Faridabad',
    'new builder floor projects Faridabad',
    'ongoing projects Faridabad',
    'ready to move projects Faridabad'
  ]
});

const jsonLd = buildJsonLd('/projects');

export default function ProjectsPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">Projects</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Faridabad Projects</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Builder floor projects in Faridabad
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          Track what is under construction and what is ready to move across Faridabad. Ongoing projects let you pick a
          floor and a finish early; completed projects let you see exactly what you are buying before you commit.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <Link href="/projects/ongoing" className="rounded-[28px] border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Ongoing</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Under construction in Faridabad</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Live construction status and expected handover dates for builder floors across Sector 85, Sector 89 and
            Greater Faridabad, plus early-stage pricing before completion.
          </p>
        </Link>
        <Link href="/projects/completed" className="rounded-[28px] border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Completed</p>
          <h2 className="mt-4 text-3xl font-semibold text-slate-950">Ready to move in Faridabad</h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">
            Delivered builder floors in Sector 15, Sector 21 and Neharpar with finished interiors, working lifts,
            covered parking and clear possession.
          </p>
        </Link>
      </div>

      <p className="mt-12 text-base leading-8 text-slate-600">
        Not sure which sector to start with? Read the{' '}
        <Link href="/builder-floors-faridabad" className="font-semibold text-blue-600 hover:underline">
          Faridabad sector-wise guide
        </Link>{' '}
        first.
      </p>
    </section>
  );
}
