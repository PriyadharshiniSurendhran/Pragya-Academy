
import type { MetadataRoute } from 'next';
import { courses } from '../data/courses';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://pragyaedu.in';

  const pages = [
    '',
    '/about',
    '/programmes',
    '/certifications',
    '/contact',
    '/events',
    '/gallery',
    '/testimonials',
  ];

  const staticPages: MetadataRoute.Sitemap =
    pages.map((page) => ({
      url: `${baseUrl}${page}`,
    }));

  const coursePages: MetadataRoute.Sitemap =
    courses.map((_, index) => ({
      url: `${baseUrl}/programmes/${index + 1}`,
    }));

  return [
    ...staticPages,
    ...coursePages,
  ];
}
