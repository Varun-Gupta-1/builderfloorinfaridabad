import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { localities } from '@/lib/localities';

/**
 * Next.js serves this at /sitemap.xml. Note the filename: `app/sitemap.xml.ts`
 * is NOT a route convention and silently produces no sitemap at all.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const pages: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1.0, changeFrequency: 'daily' },
    { path: '/builder-floors-faridabad', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/localities', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/projects', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/projects/ongoing', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/projects/completed', priority: 0.7, changeFrequency: 'weekly' },
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' }
  ];

  const localityPages = localities.map((locality) => ({
    path: `/localities/${locality.slug}`,
    priority: 0.8,
    changeFrequency: 'weekly' as const
  }));

  return [...pages, ...localityPages].map((page) => ({
    url: `${siteConfig.url}${page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority
  }));
}
