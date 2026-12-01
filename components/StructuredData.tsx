
import { site } from '../data/site';

export default function StructuredData() {

  const baseUrl = 'https://pragyaedu.in';

  const schema = {
    '@context': 'https://schema.org',

    '@graph': [
      {
        '@type': 'EducationalOrganization',

        '@id': `${baseUrl}/#organization`,

        name: site.name,

        url: baseUrl,

        logo: {
          '@type': 'ImageObject',
          url: `${baseUrl}/logos/pragya-logo.jpg`,
        },

        description:
          'Pragya Academy is a technology, English communication and professional skills training institute in Sivakasi, Tamil Nadu, India.',

        email: site.email,

        telephone: site.phones[0],

        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'No. 1/202 RT1, Guru Colony, Devarkulam',
          addressLocality: 'Sivakasi',
          addressRegion: 'Tamil Nadu',
          postalCode: '626124',
          addressCountry: 'IN',
        },

        contactPoint: site.phones.map((phone) => ({
          '@type': 'ContactPoint',
          telephone: phone,
          contactType: 'admissions',
          areaServed: 'IN',
          availableLanguage: ['English', 'Tamil'],
        })),

        sameAs: [
          site.instagram,
          site.facebook,
        ].filter(Boolean),

      },

      {
        '@type': 'WebSite',

        '@id': `${baseUrl}/#website`,

        url: baseUrl,

        name: site.name,

        alternateName: 'Pragya Academy Sivakasi',

        publisher: {
          '@id': `${baseUrl}/#organization`,
        },

        inLanguage: 'en-IN',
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
