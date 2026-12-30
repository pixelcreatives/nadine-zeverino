import { MetadataRoute } from 'next';

const locales = ['pt', 'en', 'nl'] as const;
const baseUrl = 'https://www.nadinezeverino.com';

const pages = [
  '',
  '/about',
  '/contact',
  '/pratice-areas',
  '/legal-point',
  '/legal-point/ebook',
  '/privacy',
  '/cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pages.flatMap((page) => {
    const languages = Object.fromEntries([
      ...locales.map((l) => [l, `${baseUrl}/${l}${page}`]),
      ['x-default', `${baseUrl}/pt${page}`],
    ]);

    return locales.map((locale) => ({
      url: `${baseUrl}/${locale}${page}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: page === '' ? 1 : page.startsWith('/legal-point') ? 0.9 : 0.8,
      alternates: {
        languages,
      },
    }));
  });
}
