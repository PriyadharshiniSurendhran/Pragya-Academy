'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { events, type Event } from '../data/content';
import { site } from '../data/site';
import styles from './UpcomingWorkshops.module.css';

const istDate = (date: Date) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit',
}).format(date);
const validDate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().slice(0, 10) === s;
export function upcomingEvents(items: Event[], today: string) {
  return items.filter(e => e.status !== 'Completed' && e.status !== 'Cancelled' && validDate(e.startDate) && validDate(e.endDate) && e.endDate >= e.startDate && e.endDate >= today)
    .sort((a, b) => a.startDate.localeCompare(b.startDate));
}
export function daysUntil(start: string, today: string) {
  return Math.max(0, Math.round((Date.parse(start) - Date.parse(today)) / 86400000));
}
const dateLabel = (s: string) => new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
}).format(new Date(`${s}T12:00:00+05:30`));

export default function UpcomingWorkshops({ today, itemsSource=events }: { today: string; itemsSource?: Event[] }) {
  const [currentDate, setCurrentDate] = useState(today);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(true);
  const [hovered, setHovered] = useState(false);
  const items = upcomingEvents(itemsSource, currentDate);
  const count = items.length;
  const active = count ? index % count : 0;
  const event = items[active];

  useEffect(() => {
    const update = () => setCurrentDate(istDate(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(preference.matches);
    const onPreference = () => { if (preference.matches) setPaused(true); };
    preference.addEventListener('change', onPreference);
    return () => { window.clearInterval(timer); preference.removeEventListener('change', onPreference); };
  }, []);

  useEffect(() => {
    if (count < 2 || paused || hovered) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % count), 8000);
    return () => window.clearInterval(timer);
  }, [count, paused, hovered]);

  if (!event) return null;
  const days = daysUntil(event.startDate, currentDate);
  const ongoing = event.startDate < currentDate;
  const timing = ongoing ? 'In progress' : days === 0 ? 'Starts today' : days === 1 ? 'Starts tomorrow' : `${days} days to go`;
  const registerUrl = event.registrationUrl || `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('I would like to enquire about ' + event.title)}`;
  const move = (step: number) => { setPaused(true); setIndex(i => (i + step + count) % count); };

  return (
    <section className={styles.section} aria-labelledby="upcoming-pragya-title" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setPaused(true)}>
      <div className="p9-shell">
        <div className={styles.heading}>
          <div><span className="p9-overline">EVENTS &amp; OUTREACH</span><h2 id="upcoming-pragya-title">Upcoming at Pragya.</h2></div>
          <Link className={styles.all} href="/events">View all events <span aria-hidden="true">↗</span></Link>
        </div>
        <article className={styles.card} aria-live={paused ? 'polite' : 'off'}>
          {event.image ? <a className={styles.poster} href={event.image} target="_blank" rel="noopener noreferrer" aria-label={`Open full poster for ${event.title} in a new tab`}>
            <img src={event.image} alt={event.imageAlt || `${event.title} event poster`} />
            <span className={styles.enlarge}>View full poster ↗</span>
          </a> : <div className={`${styles.poster} ${styles.placeholder}`}><span aria-hidden="true">✦</span><strong>{event.title}</strong><small>Pragya Academy · Events &amp; Outreach</small></div>}
          <div className={styles.copy}>
            <div className={styles.eyebrow}><span>{ongoing || days === 0 ? 'HAPPENING TODAY' : 'UPCOMING EVENT'}</span><span className={styles.countdown}>{timing}</span></div>
            <h3>{event.title}</h3>
            <p className={styles.description}>{event.description}</p>
            <dl className={styles.details}>
              <div><dt>Date</dt><dd>{dateLabel(event.startDate)}{event.endDate !== event.startDate ? ` – ${dateLabel(event.endDate)}` : ''}</dd></div>
              {event.time && <div><dt>Time</dt><dd>{event.time}</dd></div>}
              <div><dt>Venue</dt><dd>{[event.venue, event.mode].filter(Boolean).join(' · ')}</dd></div>
              {event.audience && <div><dt>For</dt><dd>{event.audience}</dd></div>}
            </dl>
            <a className="p9-btn p9-btn-wine" href={registerUrl} target="_blank" rel="noopener noreferrer">{event.registrationUrl ? 'Register now' : 'Enquire about this event'} <span aria-hidden="true">↗</span></a>
          </div>
        </article>
        {count > 1 && <div className={styles.controls} aria-label="Workshop carousel controls">
          <button type="button" onClick={() => move(-1)} aria-label="Previous event">←</button>
          <div className={styles.dots}>{items.map((item, i) => <button key={item.id} type="button" aria-label={`Show ${item.title}`} aria-pressed={i === active} onClick={() => { setPaused(true); setIndex(i); }} />)}</div>
          <button type="button" onClick={() => move(1)} aria-label="Next event">→</button>
          <button type="button" className={styles.play} onClick={() => setPaused(p => !p)}>{paused ? 'Play' : 'Pause'}</button>
        </div>}
      </div>
    </section>
  );
}
