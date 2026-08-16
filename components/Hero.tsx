import Link from 'next/link';
import LazyImage from '@/components/LazyImage';

const heroImage = {
  src: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80',
  webpSrc: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80&fm=webp',
  avifSrc: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80&fm=avif'
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-900">
      <LazyImage
        src={heroImage.src}
        webpSrc={heroImage.webpSrc}
        avifSrc={heroImage.avifSrc}
        alt="Exterior of a premium independent builder floor in Faridabad, Haryana"
        className="absolute inset-0 h-full w-full object-cover"
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative mx-auto flex min-h-[400px] items-center justify-center px-4 py-24 text-center text-white md:h-[600px] md:px-6 lg:px-8">
        <div className="max-w-4xl rounded-[32px] border border-white/10 bg-black/30 p-8 backdrop-blur-xl md:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">Faridabad, Haryana</p>
          <h1 className="mt-6 text-[32px] font-bold leading-tight tracking-tight text-white md:text-[48px]">
            Builder Floors in Faridabad
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-[16px] font-light leading-relaxed text-white md:text-[20px]">
            Ready-to-move 3BHK &amp; 4BHK independent floors in Sector 15, Sector 14, Sector 21, Neharpar and Greater
            Faridabad — with clear titles, lift and covered parking.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-[5px] bg-[#D4AF37] px-10 py-4 text-[16px] font-bold text-white transition hover:brightness-110"
            >
              Schedule a Site Visit
              <span className="ml-3 text-xl" aria-hidden="true">→</span>
            </Link>
            <Link
              href="/builder-floors-faridabad"
              className="inline-flex items-center justify-center rounded-[5px] border border-white px-10 py-4 text-[16px] font-bold text-white transition hover:bg-white/10"
            >
              Browse Faridabad Sectors
            </Link>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 text-[14px] font-medium text-white/90 sm:flex-row sm:gap-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-3">
              <span className="text-[#D4AF37]" aria-hidden="true">✓</span>
              15+ Years in Faridabad
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-3">
              <span className="text-[#D4AF37]" aria-hidden="true">✓</span>
              500+ Happy Families
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-3">
              <span className="text-[#D4AF37]" aria-hidden="true">✓</span>
              100% Legal Documentation
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
