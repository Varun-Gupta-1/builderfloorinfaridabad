const services = [
  {
    title: 'Sector Shortlisting',
    description: 'We match your budget and commute to the right Faridabad sectors before you spend a weekend on visits.',
    icon: '📍'
  },
  {
    title: 'Ready-to-Move Floors',
    description: 'Completed 3BHK and 4BHK independent floors with finished interiors, lift and covered parking.',
    icon: '🏠'
  },
  {
    title: 'Site Visits',
    description: 'Guided visits across Sector 15, Sector 21, Neharpar and Greater Faridabad, arranged the same week.',
    icon: '🚗'
  },
  {
    title: 'Title & Approval Checks',
    description: 'Verification of ownership chain, approved building plans, covered area and occupancy status.',
    icon: '📜'
  },
  {
    title: 'Price Negotiation',
    description: 'Sector-level rate benchmarks so you know what a fair Faridabad price actually looks like.',
    icon: '💬'
  },
  {
    title: 'Registry & Handover',
    description: 'Support through the sale deed, registry appointment, possession and post-handover snags.',
    icon: '🤝'
  }
];

export default function ServicesGrid() {
  return (
    <section id="services" className="container py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-600">Our Services</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
          End-to-end support for your builder floor in Faridabad.
        </h2>
        <p className="mt-4 text-base leading-8 text-slate-600">
          From the first shortlist to the day you get the keys, we handle every step of buying a builder floor in
          Faridabad — matching you to ready-to-move 3BHK and 4BHK independent floors, verifying titles and approved
          plans, negotiating price, and staying with you through registry and handover.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => (
          <div
            key={service.title}
            className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-slate-950 p-8 text-white shadow-xl transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-sky-500/10 to-violet-500/15 blur-3xl" />
            </div>
            <div className="relative z-10 space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-white/10 text-2xl shadow-sm backdrop-blur-md">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              <p className="text-sm leading-7 text-slate-200">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
