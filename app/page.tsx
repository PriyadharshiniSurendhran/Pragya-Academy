import StructuredData from '../components/StructuredData';
import type { Metadata } from 'next';
import Link from 'next/link';
import {publicCourses} from '@/lib/public-courses';
import { englishProgramme } from '../data/philosophy';
import { stories } from '../data/content';
import {publicEvents} from '@/lib/public-events';
import { gallery } from '../data/gallery';
import { EventHub, StoryHub } from '../components/ContentHub';
import { GalleryShowcase } from '../components/AcademyExperience';
import { site } from '../data/site';
import { CourseVisual, CredentialVisual } from '../components/PragyaVisuals';

import LearningPhoto from '../components/LearningPhoto';
import UpcomingWorkshops from '../components/UpcomingWorkshops';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: {
    absolute: 'Pragya Academy | IT & Professional Training in Sivakasi',
  },

  description:
    'Join Pragya Academy in Sivakasi for practical training in AI, Data Analytics, Full Stack Development, Tally, Digital Marketing and Spoken English.',

  alternates: {
    canonical: 'https://pragyaedu.in/',
  },

  openGraph: {
    title: 'Pragya Academy | Learn Today. Lead Tomorrow.',
    description:
      'Career-focused technology training, professional certifications and English communication courses in Sivakasi.',
    url: 'https://pragyaedu.in/',
    siteName: 'Pragya Academy',
    locale: 'en_IN',
    type: 'website',
  },
};

const featured = [
  {name:'Agentic AI with LangChain & LangGraph',type:'AI agents',mark:'✳',theme:'agent'},
  {name:'RAG & Knowledge-Based AI Systems',type:'Generative AI',mark:'▤',theme:'rag'},
  {name:'Full-Stack Development with AI Integration',type:'Software engineering',mark:'‹/›',theme:'software'},
  {name:'Advanced Data Analytics & Predictive Modelling',type:'Data intelligence',mark:'▥',theme:'data'},
];

export default async function Home(){
 const [courses,events]=await Promise.all([publicCourses(),publicEvents()]);
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  return <main className="p9-home"><StructuredData />
    <section className="p9-hero p11-hero" aria-labelledby="p9-title">
      <div className="p9-shell p9-hero-grid p11-hero-grid">
        <div className="p9-hero-copy"><span className="p9-overline">PRAGYA ACADEMY · SIVAKASI</span><h1 id="p9-title">Learn today.<br/><em>Lead tomorrow.</em></h1><p>Technology. English. Professional skills. Build the confidence to take your next step.</p><div className="p9-actions"><Link className="p9-btn p9-btn-gold" href="/programmes">Explore all programmes <span aria-hidden="true">↗</span></Link><Link className="p9-btn p9-btn-ghost" href="/contact">Talk to us <span aria-hidden="true">→</span></Link></div></div>
        <div className="p11-hero-media"><LearningPhoto kind="hero" eager/><div className="p11-hero-note"><span aria-hidden="true">✦</span><div><strong>Learn by doing.</strong><small>Knowledge into practice</small></div></div></div>
      </div>
    </section>
    <UpcomingWorkshops today={today} itemsSource={events}/>
    <section className="p11-technology" aria-labelledby="p9-feature-title"><div className="p9-shell"><div className="p11-section-head"><div><span className="p9-overline">EMERGING TECHNOLOGIES</span><h2 id="p9-feature-title">Get ahead of what’s next.</h2></div><Link href="/programmes" className="p11-text-link">Explore all programmes ↗</Link></div><div className="p9-feature-grid p11-course-grid">
    {featured.map(f=>{const i=courses.findIndex(c=>c.name===f.name);if(i<0)return null;const c=courses[i];return <Link key={f.name} className={`p9-feature-card p9-${f.theme}`} href={`/programmes/${c.id}`}><div className="p9-card-top"><span>{f.type}</span><span aria-hidden="true">↗</span></div><CourseVisual kind={f.theme}/><h3>{c.name}</h3><small>{c.hours} hours · {c.level}</small></Link>})}
    </div></div></section>
    <section className="p9-credentials" aria-labelledby="p9-credential-title"><div className="p9-shell p9-credential-grid"><div><span className="p9-overline">PROFESSIONAL CREDENTIALS</span><h2 id="p9-credential-title">Make your skills count.</h2><p>Explore industry-recognized certification pathways.</p></div><Link className="p9-provider" href="/certifications"><CredentialVisual/><strong>Certiport</strong><small>IT Specialist pathways</small><span aria-hidden="true">↗</span></Link><Link className="p9-provider" href="/certifications"><CredentialVisual/><strong>Tally Education</strong><small>TallyEssential pathways</small><span aria-hidden="true">↗</span></Link></div></section>
    <section className="p9-shell p9-language" id="english" aria-labelledby="p9-english-title"><LearningPhoto kind="english"/><div className="p9-language-copy"><span className="p9-overline">ENGLISH LANGUAGE &amp; COMMUNICATION</span><h2 id="p9-english-title">Your voice is<br/>your advantage.</h2><p>Speak clearly, present confidently and express yourself in everyday and professional situations.</p><ul className="p9-topic-list"><li>Spoken English</li><li>Grammar &amp; vocabulary</li><li>Public speaking</li><li>Professional communication</li></ul><Link className="p9-btn p9-btn-wine" href={`/contact?course=${encodeURIComponent(englishProgramme)}`}>Enquire about English training <span aria-hidden="true">↗</span></Link></div></section>
    <section className="p9-outreach p11-outreach" aria-labelledby="p9-outreach-title"><div className="p9-shell p9-outreach-grid"><div><span className="p9-overline">EVENTS &amp; OUTREACH</span><h2 id="p9-outreach-title">Learning beyond our walls.</h2><p>Workshops, career seminars and faculty development for schools and colleges.</p><div className="p11-tags"><span>Schools</span><span>Colleges</span><span>Educators</span></div><Link className="p9-btn p9-btn-wine" href="/events">Discover events &amp; outreach <span aria-hidden="true">↗</span></Link></div><LearningPhoto kind="outreach"/></div></section>
    {events.length>0&&<EventHub compact today={today} itemsSource={events}/>}
    {stories.length>0&&<StoryHub compact/>}
    {gallery.length>0&&<GalleryShowcase compact/>}
    <section className="p9-shell p9-community" aria-label="Discover Pragya"><div className="p9-community-intro"><span className="p9-overline">GET TO KNOW US</span><h2>Meet Pragya</h2><p>Discover our purpose and the people and experiences behind the academy.</p></div><div className="p9-community-links"><Link href="/about"><span>Our story &amp; values</span><span aria-hidden="true">↗</span></Link><Link href="/about#director-message"><span>Message from our Managing Director</span><span aria-hidden="true">↗</span></Link>{stories.length===0&&<Link href="/testimonials"><span>Student stories</span><span aria-hidden="true">↗</span></Link>}{gallery.length===0&&<Link href="/gallery"><span>Gallery</span><span aria-hidden="true">↗</span></Link>}<a href={site.instagram} target="_blank" rel="noopener noreferrer"><span>Follow us on Instagram</span><span aria-hidden="true">↗</span></a>{site.facebook&&<a href={site.facebook} target="_blank" rel="noopener noreferrer"><span>Follow us on Facebook</span><span aria-hidden="true">↗</span></a>}</div></section>
    <section className="p9-final"><div className="p9-shell p9-final-inner"><div><span className="p9-overline">LET'S GET STARTED</span><h2>Find the right starting point.</h2><p>Ask our team about programmes, batches and admissions.</p></div><Link className="p9-btn p9-btn-gold" href="/contact">Make an enquiry <span aria-hidden="true">↗</span></Link></div></section>
  </main>;
}

