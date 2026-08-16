const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"]
  },
  // The site used to cover four cities. Everything now consolidates onto the
  // Faridabad pages, so the retired URLs redirect permanently instead of 404ing.
  async redirects() {
    return [
      { source: '/cities', destination: '/builder-floors-faridabad', permanent: true },
      { source: '/cities/faridabad', destination: '/builder-floors-faridabad', permanent: true },
      { source: '/cities/gurgaon', destination: '/builder-floors-faridabad', permanent: true },
      { source: '/cities/mumbai', destination: '/builder-floors-faridabad', permanent: true },
      { source: '/cities/noida', destination: '/builder-floors-faridabad', permanent: true },
      { source: '/cities/:slug*', destination: '/builder-floors-faridabad', permanent: true }
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }
        ]
      }
    ];
  }
};

export default nextConfig;
