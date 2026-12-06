
import type { Metadata } from 'next';
import Discovery from '../../components/Discovery';
import { ContactCTA } from '../../components/Extras';
import CatalogueStructuredData from '../../components/CatalogueStructuredData';

export const metadata: Metadata = {
  title: 'Technology & Professional Courses in Sivakasi',

  description:
    'Explore technology and professional training programmes at Pragya Academy, Sivakasi, including AI, Data Analytics, Full Stack Development, Cybersecurity, Tally and Digital Marketing.',

  alternates: {
    canonical: 'https://pragyaedu.in/programmes',
  },

  openGraph: {
    title: 'Explore Our Courses | Pragya Academy',
    description:
      'Discover Foundation, Skill Builder, Specialist and Professional training programmes at Pragya Academy, Sivakasi.',
    url: 'https://pragyaedu.in/programmes',
    siteName: 'Pragya Academy',
    locale: 'en_IN',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'Explore Our Courses | Pragya Academy',
    description:
      'Discover career-focused technology and professional training programmes in Sivakasi.',
  },
};

import {publicCourses} from '@/lib/public-courses';
export const dynamic='force-dynamic';
export default async function Programmes() {
 const courses=await publicCourses();
  return (
    <>
      <CatalogueStructuredData courses={courses}/>
      <Discovery mode="programmes" courses={courses}/>
      <ContactCTA />
    </>
  );
}
