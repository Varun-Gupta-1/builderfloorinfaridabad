import Link from 'next/link';
import { buildMetadata, buildJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata = buildMetadata({
  title: 'Ready to Move Builder Floors in Faridabad | Completed Projects',
  description:
    'Completed, ready-to-move builder floors in Faridabad — Sector 15, Sector 21, Sector 37 and Neharpar — with finished interiors, working lifts, covered parking and clear possession.',
  pathname: '/projects/completed',
  keywords: [
    'ready to move builder floor Faridabad',
    'completed builder floor projects Faridabad',
    'possession ready floors Faridabad',
    'Sector 15 ready to move floors'
  ]
});

const jsonLd = buildJsonLd('/projects/completed');

const projects = [
  {
    sector: 'Sector 15',
    detail: '3BHK and 4BHK floors in the established heart of old Faridabad, handed over with finished interiors and covered parking.'
  },
  {
    sector: 'Sector 21',
    detail: 'Recently rebuilt floors on quiet internal streets, with modern layouts, lift and immediate possession.'
  },
  {
    sector: 'Sector 37',
    detail: 'Centrally located floors near parks and schools, delivered with stilt parking and clear title documents.'
  },
  {
    sector: 'Neharpar',
    detail: 'Entry-priced independent floors in gated pockets, complete with lift, parking and electricity connections in place.'
  }
];

export default function CompletedProjectsPage() {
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
          <li className="text-slate-900">Completed</li>
        </ol>
      </nav>

      <div className="mx-auto max-w-4xl space-y-6 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-600">Completed Projects</p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          Ready-to-move builder floors in Faridabad
        </h1>
        <p className="text-lg leading-8 text-slate-600">
          With a completed floor there is nothing to imagine — you walk through the actual unit, check the finish, the
          light and the parking, and take possession on a date that is already fixed.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.sector} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Ready to move</p>
            <h2 className="mt-4 text-2xl font-semibold text-slate-950">{project.sector}, Faridabad</h2>
            <p className="mt-4 text-sm leading-7 text-slate-600">{project.detail}</p>
          </article>
        ))}
      </div>

      <div className="mt-16 rounded-[32px] border border-slate-200 bg-slate-50 p-10">
        <h2 className="text-3xl font-semibold text-slate-950">Book a walkthrough</h2>
        <p className="mt-4 leading-8 text-slate-600">
          Completed inventory moves quickly.{' '}
          <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
            Tell us your budget and sector
          </Link>{' '}
          and we will line up visits, or compare prices first in the{' '}
          <Link href="/builder-floors-faridabad" className="font-semibold text-blue-600 hover:underline">
            Faridabad sector guide
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
