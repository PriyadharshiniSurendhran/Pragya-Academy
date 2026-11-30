import { EventHub } from '../../components/ContentHub';
import { OutreachIntro } from '../../components/AcademyExperience';
import { ContactCTA } from '../../components/Extras';
export const metadata={title:'Workshops & Events'};
export const dynamic='force-dynamic';
export default function Events(){const today=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());return <main><section className="inner-hero"><span className="kicker">EVENTS &amp; OUTREACH</span><h1>Make learning an event.</h1><p>Discover upcoming workshops and explore our past activities.</p></section><OutreachIntro/><EventHub today={today}/><ContactCTA/></main>}
