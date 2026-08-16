import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'Ongoing Builder Floor Projects in Faridabad',
  description:
    'Builder floor projects currently under construction in Faridabad — Sector 85, Sector 88, Sector 89 and Neharpar — with construction stage, expected handover and pre-completion pricing.',
  pathname: '/projects/ongoing',
  keywords: [
    'ongoing builder floor projects Faridabad',
    'under construction builder floors Faridabad',
    'new launch builder floor Faridabad',
    'Sector 89 Faridabad projects'
  ]
});

const jsonLd = buildJsonLd('/projects/ongoing');

const projects = [
  {
    sector: 'Sector 85',
    stage: 'Finishing stage',
    detail: 'Low-rise 3BHK floors with lift and stilt parking, close to the sector market and school cluster.'
  },
  {
    sector: 'Sector 88',
    stage: 'Structure complete',
    detail: 'Park-facing 3BHK and 4BHK floors in a gated pocket, with interiors underway.'
  },
  {
    sector: 'Sector 89',
    stage: 'Early construction',
    detail: 'New 4BHK layouts on wide sector roads with expressway access, priced before completion.'
  },
  {
    sector: 'Neharpar',
    stage: 'Finishing stage',
    detail: 'Entry-priced 3BHK independent floors with gated access and covered parking.'
  }
];

export default function OngoingProjectsPage() {
  return (
    <section className="container py-24">
      <JsonLd data={jsonLd} />

      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="transition hover:text-slate-900">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/projects" className="transition hover:text-slate-900">Projects</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900">Ongoing</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-4xl space-y-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Ongoing Projects</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Builder floors under construction in Faridabad
        </h1>
        <p className="text-lg leading-8 text-slate-600">
          Buying before completion usually means a lower price and first pick of floor and finish. It also means
          carrying delivery risk, so we only list projects where the approvals and the builder&apos;s track record check
          out.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.sector} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{project.stage}</p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950">{project.sector}, Faridabad</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{project.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-[32px] border border-slate-200 bg-slate-50 p-10">
        <h2 className="text-3xl font-semibold text-slate-950">Want current availability and pricing?</h2>
        <p className="mt-4 leading-8 text-slate-600">
          Construction stages and prices change month to month.{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Send us your budget and preferred sector
          </Link>{' '}
          and we will share what is genuinely available right now, along with{' '}
          <Link href="/projects/completed" className="font-semibold text-blue-600 hover:underline">
            ready-to-move alternatives
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
