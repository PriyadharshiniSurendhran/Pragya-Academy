
import type {PublicCourse} from '../lib/public-courses';
import { site } from '../data/site';

export default function CatalogueStructuredData({courses}:{courses:PublicCourse[]}) {
  const baseUrl = 'https://pragyaedu.in';

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',

    '@id': `${baseUrl}/programmes#catalogue`,

    name: 'Pragya Academy Course Catalogue',

    numberOfItems: courses.length,

    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',

      position: index + 1,

      item: {
        '@type': 'Course',

        '@id': `${baseUrl}/programmes/${course.id}#course`,

        name: course.name,

        url: `${baseUrl}/programmes/${course.id}`,

        description:
          `${course.name} is a ${course.hours}-hour ` +
          `${course.level.toLowerCase()} programme ` +
          `at Pragya Academy, Sivakasi.`,

        provider: {
          '@type': 'EducationalOrganization',
          '@id': `${baseUrl}/#organization`,
          name: site.name,
          url: baseUrl,
        },
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          '\\u003c'
        ),
      }}
    />
  );
}
