import type { Metadata } from 'next';
import Script from 'next/script';
import { Montserrat } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { siteConfig, whatsappNumber } from '@/lib/siteConfig';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-montserrat'
});

const defaultTitle = 'Builder Floors in Faridabad | Ready to Move 3BHK & 4BHK Independent Floors';

export const metadata: Metadata = {
  title: {
    default: `${defaultTitle} | ${siteConfig.name}`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.url),
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.url }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  category: 'Real Estate',
  formatDetection: { telephone: true, address: true, email: true },
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: `${defaultTitle} | ${siteConfig.name}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: 'website',
    locale: 'en_IN',
    images: [`${siteConfig.url}${siteConfig.socialImage}`]
  },
  twitter: {
    card: 'summary_large_image',
    title: `${defaultTitle} | ${siteConfig.name}`,
    description: siteConfig.description,
    images: [`${siteConfig.url}${siteConfig.socialImage}`]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  icons: {
    icon: '/assets/images/favicon.ico',
    shortcut: '/assets/images/favicon.ico',
    apple: '/assets/images/apple-touch-icon.png'
  },
  other: {
    'geo.region': 'IN-HR',
    'geo.placename': 'Faridabad',
    'geo.position': `${siteConfig.geo.latitude};${siteConfig.geo.longitude}`,
    ICBM: `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`
  }
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#2C3E50'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={montserrat.variable}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-slate-950 focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white">
          Skip to content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function() {
  function inferArea(path) {
    var normalized = path.toLowerCase();
    var match = normalized.match(/^\\/localities\\/([a-z0-9-]+)/);
    if (match) {
      return match[1].replace(/-/g, ' ').replace(/\\b[a-z]/g, function(c) { return c.toUpperCase(); }) + ', Faridabad';
    }
    return 'Faridabad';
  }

  var area = inferArea(location.pathname);
  document.body.dataset.area = area;
  var message = 'Hi, I am interested in a builder floor in ' + area + '. Please share available options and next steps.';

  document.querySelectorAll('a[data-whatsapp="true"]').forEach(function(link) {
    var phone = link.dataset.phone || '${whatsappNumber}';
    link.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  });
})();
            `
          }}
        />
        <Script src="/scripts/defer-noncritical.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
