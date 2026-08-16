import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

/** Served at /robots.txt. `app/robots.txt.ts` is not a route convention. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/']
      }
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url
  };
}
