import CourseStructuredData from '../../../components/CourseStructuredData';

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { courses } from '../../../data/courses';

export function generateStaticParams() {
  return courses.map((_, i) => ({
    id: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  const course = /^[1-9]\d*$/.test(id)
    ? courses[Number(id) - 1]
    : undefined;

  if (!course) {
    return {
      title: 'Programme not found',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl =
    `https://pragyaedu.in/programmes/${id}`;

  const title =
    `${course.name} Course in Sivakasi`;

  const topics = course.components
    ? course.components.replace(/\s*\+\s*/g, ', ')
    : course.domain;

  const description =
    `Learn ${course.name} at Pragya Academy, Sivakasi. ` +
    `${course.hours}-hour ${course.level.toLowerCase()} programme ` +
    `covering ${topics}. Enquire about upcoming batches.`;

  return {
    title,
    description,

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: `${title} | Pragya Academy`,
      description,
      url: canonicalUrl,
      siteName: 'Pragya Academy',
      locale: 'en_IN',
      type: 'website',
    },

    twitter: {
      card: 'summary',
      title: `${title} | Pragya Academy`,
      description,
    },

    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
  };
}
export default async function Programme({params}:{params:Promise<{id:string}>}){const {id}=await params;const c=/^[1-9]\d*$/.test(id)?courses[Number(id)-1]:undefined;if(!c)notFound();const related=courses.filter(x=>x!==c&&x.domain===c.domain).slice(0,3);return <main><CourseStructuredData course={c} id={id} /><section className="inner-hero"><Link href="/programmes">← All programmes</Link><span className="kicker">{c.level} / {c.domain}</span><h1>{c.name}</h1><p>{c.hours} hours · Technova programme</p><Link href={`/contact?course=${encodeURIComponent(c.name)}`} className="gold-button">Enquire about this programme ↗</Link></section><section className="section"><span className="kicker">PROGRAMME OVERVIEW</span><h2>Explore your learning journey.</h2><div className="course-grid"><article className="course"><h3>Duration</h3><p>{c.hours} hours</p></article><article className="course"><h3>Learning level</h3><p>{c.level}</p></article><article className="course"><h3>Skill world</h3><p>{c.domain}</p></article></div>{c.components&&<div className="component-list"><h3>Major components</h3><div>{c.components.split(' + ').map(s=><span key={s}>{s}</span>)}</div></div>}<p className="body-copy">Contact our team for current batch schedules, detailed syllabus, prerequisites and admission information.</p><h2>Related programmes</h2><div className="course-grid">{related.map(r=><Link key={r.name} className="course" href={`/programmes/${courses.indexOf(r)+1}`}><span className="kicker">{r.level}</span><h3>{r.name}</h3><p>{r.hours} hours · View programme ↗</p></Link>)}</div></section></main>}

