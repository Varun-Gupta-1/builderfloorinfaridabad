export const siteConfig = {
  name: 'Metro Floors',
  legalName: 'Metro Floors Pvt. Ltd.',
  tagline: 'Builder Floors in Faridabad',
  description:
    'Builder floor specialists in Faridabad. Ready-to-move 3BHK and 4BHK independent builder floors in Sector 15, Sector 14, Sector 21, Sector 85, Neharpar and Greater Faridabad.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.builderfloorinfaridabad.in',
  telephone: '+919289322289',
  telephoneDisplay: '+91 92893 22289',
  email: 'info@builderfloorinfaridabad.com',
  city: 'Faridabad',
  address: {
    street: 'Near Sector 15 Market',
    city: 'Faridabad',
    region: 'Haryana',
    postalCode: '121001',
    country: 'India'
  },
  geo: {
    latitude: 28.4089,
    longitude: 77.3178
  },
  areaServed: [
    'Faridabad',
    'Greater Faridabad',
    'Neharpar',
    'Sector 15 Faridabad',
    'Sector 14 Faridabad',
    'Sector 21 Faridabad',
    'Sector 85 Faridabad',
    'Sector 89 Faridabad'
  ],
  openingHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '10:00',
    closes: '19:00'
  },
  priceRange: '₹₹₹',
  socialImage: '/og/sector-15.png',
  sameAs: [
    'https://www.facebook.com/MetroFloorsIndia',
    'https://www.instagram.com/metro.floors',
    'https://www.linkedin.com/company/metro-floors'
  ]
};

export const whatsappNumber = siteConfig.telephone.replace(/\D/g, '');
