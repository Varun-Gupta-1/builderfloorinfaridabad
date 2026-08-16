import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { localities } from '@/lib/localities';

const quickLinks = [
  { label: 'Builder Floors in Faridabad', href: '/builder-floors-faridabad' },
  { label: 'Faridabad Localities', href: '/localities' },
  { label: 'Projects', href: '/projects' },
  { label: 'About Us', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          <div>
            <p className="text-xl font-semibold text-white">About Metro Floors</p>
            <p className="mt-4 text-sm leading-7 text-slate-300">
              Metro Floors is a Faridabad-based builder floor specialist. We help buyers and sellers across Sector 15,
              Sector 14, Sector 21, Neharpar and Greater Faridabad find ready-to-move 3BHK and 4BHK independent floors
              with clear titles and honest pricing.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="text-xl font-semibold text-white">Quick Links</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Faridabad localities">
            <p className="text-xl font-semibold text-white">Popular Localities</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {localities.map((locality) => (
                <li key={locality.slug}>
                  <Link href={`/localities/${locality.slug}`} className="transition hover:text-white">
                    Builder Floors in {locality.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-xl font-semibold text-white">Faridabad Office</p>
            <address className="mt-4 space-y-4 text-sm not-italic text-slate-300">
              <span className="block space-y-1">
                <span className="block font-semibold text-white">{siteConfig.legalName}</span>
                <span className="block">{siteConfig.address.street}</span>
                <span className="block">
                  {siteConfig.address.city}, {siteConfig.address.region} - {siteConfig.address.postalCode}
                </span>
              </span>

              <span className="block space-y-2">
                <span className="flex items-center gap-2">
                  <span aria-hidden="true">📞</span>
                  <a href={`tel:${siteConfig.telephone}`} className="text-white transition hover:text-slate-100">
                    {siteConfig.telephoneDisplay}
                  </a>
                </span>
                <span className="flex items-center gap-2">
                  <span aria-hidden="true">✉️</span>
                  <a href={`mailto:${siteConfig.email}`} className="text-white transition hover:text-slate-100">
                    {siteConfig.email}
                  </a>
                </span>
              </span>

              <span className="block text-sm text-slate-400">
                Open {siteConfig.openingHours.days[0]}–{siteConfig.openingHours.days[5]},{' '}
                {siteConfig.openingHours.opens} to {siteConfig.openingHours.closes}
              </span>
            </address>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} {siteConfig.legalName}. Builder floors in Faridabad, Haryana. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
