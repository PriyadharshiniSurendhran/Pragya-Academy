
import type { MetadataRoute } from 'next';
import {publicCourses} from '@/lib/public-courses';
export const dynamic='force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const courses=await publicCourses();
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
    courses.map((course) => ({
      url: `${baseUrl}/programmes/${course.id}`,
    }));

  return [
    ...staticPages,
    ...coursePages,
  ];
}
