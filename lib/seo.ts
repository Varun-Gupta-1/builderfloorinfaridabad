import { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';

const routeLabels: Record<string, string> = {
  '/builder-floors-faridabad': 'Builder Floors in Faridabad',
  '/localities': 'Faridabad Localities',
  '/projects': 'Projects',
  '/projects/ongoing': 'Ongoing Projects',
  '/projects/completed': 'Completed Projects',
  '/about': 'About Us',
  '/contact': 'Contact',
  '/privacy-policy': 'Privacy Policy'
};

function titleCase(slug: string) {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function buildBreadcrumbJsonLd(pathname: string) {
  const base = siteConfig.url;
  const items = [{ id: `${base}/`, name: 'Home' }];

  if (pathname !== '/') {
    const segments = pathname.split('/').filter(Boolean);
    let current = '';
    segments.forEach((segment) => {
      current += `/${segment}`;
      items.push({ id: `${base}${current}`, name: routeLabels[current] ?? titleCase(segment) });
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.id
    }))
  };
}

export function buildMetadata({
  title,
  description,
  pathname,
  keywords,
  image
}: {
  title: string;
  description: string;
  pathname: string;
  keywords: string[];
  image?: string;
}): Metadata {
  const url = `${siteConfig.url}${pathname}`;
  const socialImage = `${siteConfig.url}${image ?? siteConfig.socialImage}`;

  return {
    title,
    description,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: 'website',
      locale: 'en_IN',
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: title
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [socialImage]
    },
    keywords,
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
    }
  };
}

const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress: siteConfig.address.street,
  addressLocality: siteConfig.address.city,
  addressRegion: siteConfig.address.region,
  postalCode: siteConfig.address.postalCode,
  addressCountry: 'IN'
};

const openingHours = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: siteConfig.openingHours.days,
  opens: siteConfig.openingHours.opens,
  closes: siteConfig.openingHours.closes
};

/**
 * One canonical RealEstateAgent entity (@id-linked so every page reinforces the
 * same local business) plus a page-level breadcrumb trail.
 */
export function buildJsonLd(pathname: string) {
  const businessId = `${siteConfig.url}/#organization`;
  const url = `${siteConfig.url}${pathname}`;

  const business = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    '@id': businessId,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.socialImage}`,
    logo: `${siteConfig.url}/favicon.svg`,
    telephone: siteConfig.telephone,
    email: siteConfig.email,
    priceRange: siteConfig.priceRange,
    address: postalAddress,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude
    },
    areaServed: siteConfig.areaServed.map((area) => ({ '@type': 'Place', name: area })),
    openingHoursSpecification: [openingHours],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: siteConfig.telephone,
        contactType: 'sales',
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi']
      }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Builder floor services in Faridabad',
      itemListElement: [
        { '@type': 'OfferCatalog', name: '3BHK builder floors in Faridabad' },
        { '@type': 'OfferCatalog', name: '4BHK builder floors in Faridabad' },
        { '@type': 'OfferCatalog', name: 'Ready to move independent floors in Faridabad' }
      ]
    },
    sameAs: siteConfig.sameAs
  };

  const webPage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    isPartOf: { '@id': `${siteConfig.url}/#website` },
    about: { '@id': businessId },
    inLanguage: 'en-IN'
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: 'en-IN',
    publisher: { '@id': businessId }
  };

  return [business, website, webPage, buildBreadcrumbJsonLd(pathname)];
}

export type Faq = { question: string; answer: string };

/** Only call this when the same Q&A pairs are rendered visibly on the page. */
export function buildFaqJsonLd(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}
