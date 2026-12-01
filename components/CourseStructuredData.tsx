
import type { Course } from '../data/courses';
import { site } from '../data/site';

type CourseStructuredDataProps = {
  course: Course;
  id: string;
};

export default function CourseStructuredData({
  course,
  id,
}: CourseStructuredDataProps) {

  const baseUrl = 'https://pragyaedu.in';

  const courseUrl =
    `${baseUrl}/programmes/${id}`;

  const description =
    `${course.name} is a ${course.hours}-hour ` +
    `${course.level.toLowerCase()} programme ` +
    `offered by Pragya Academy, Sivakasi, ` +
    `in the domain of ${course.domain}.` +
    (course.components
      ? ` Topics include ${course.components.replace(/\s*\+\s*/g, ', ')}.`
      : '');

  const schema = {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'Course',

        '@id': `${courseUrl}#course`,

        name: course.name,

        description,

        url: courseUrl,

        educationalLevel: course.level,

        timeRequired: `PT${course.hours}H`,

        about: course.domain,

        ...(course.components
          ? {
              teaches: course.components
                .split(/\s*\+\s*/)
                .filter(Boolean),
            }
          : {}),

        provider: {
          '@type': 'EducationalOrganization',
          '@id': `${baseUrl}/#organization`,
          name: site.name,
          url: baseUrl,
        },
      },

      {
        '@type': 'BreadcrumbList',

        '@id': `${courseUrl}#breadcrumb`,

        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: baseUrl,
          },

          {
            '@type': 'ListItem',
            position: 2,
            name: 'Programmes',
            item: `${baseUrl}/programmes`,
          },

          {
            '@type': 'ListItem',
            position: 3,
            name: course.name,
            item: courseUrl,
          },
        ],
      },
    ],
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
