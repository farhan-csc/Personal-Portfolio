import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/config';
import { projects } from '@/content/projects';
import { siteUrl } from '@/content/site';

const staticPaths = [
  '',
  '/about',
  '/projects',
  '/services',
  '/contact',
  '/privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const alternatesFor = (path: string) => ({
    languages: {
      id: `${siteUrl}/id${path}`,
      en: `${siteUrl}/en${path}`,
      'x-default': `${siteUrl}/id${path}`,
    },
  });

  const pages: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      pages.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified,
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : path === '/services' ? 0.9 : 0.8,
        alternates: alternatesFor(path),
      });
    }

    for (const project of projects) {
      const path = `/projects/${project.slug}`;
      pages.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified,
        changeFrequency: 'yearly',
        priority: 0.7,
        alternates: alternatesFor(path),
      });
    }
  }

  return pages;
}
