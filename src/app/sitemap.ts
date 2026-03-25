import { MetadataRoute } from 'next';
import { tours } from '@/data/tours';

const base = 'https://shanulankatours.com';

const categoryPaths: Record<string, string> = {
  wilpattu:      '/tours/wilpattu',
  minneriya:     '/tours/minneriya',
  trincomalee:   '/tours/trincomalee',
  habarana:      '/tours/habarana',
  anuradhapura:  '/tours/anuradhapura',
  'day-tour':    '/tours/day-tours',
  'round-tour':  '/tours/round-tours',
};

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: base,                   priority: 1.0,  changeFrequency: 'weekly'  as const },
    { url: `${base}/tours/wilpattu`,     priority: 0.95, changeFrequency: 'weekly'  as const },
    { url: `${base}/tours/minneriya`,    priority: 0.9,  changeFrequency: 'monthly' as const },
    { url: `${base}/tours/trincomalee`,  priority: 0.9,  changeFrequency: 'monthly' as const },
    { url: `${base}/tours/habarana`,     priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${base}/tours/anuradhapura`, priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${base}/tours/day-tours`,    priority: 0.85, changeFrequency: 'monthly' as const },
    { url: `${base}/tours/round-tours`,  priority: 0.9,  changeFrequency: 'monthly' as const },
    { url: `${base}/gallery`,            priority: 0.7,  changeFrequency: 'monthly' as const },
    { url: `${base}/about`,              priority: 0.7,  changeFrequency: 'yearly'  as const },
    { url: `${base}/contact`,            priority: 0.8,  changeFrequency: 'yearly'  as const },
  ];

  const tourPages = tours.map((tour) => ({
    url: `${base}${categoryPaths[tour.category]}/${tour.slug}`,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
    lastModified: new Date(),
  }));

  return [...staticPages, ...tourPages];
}