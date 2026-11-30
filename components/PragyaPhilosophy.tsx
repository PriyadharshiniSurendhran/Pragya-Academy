'use client';

import { useState } from 'react';
import Link from 'next/link';
import { vision, mission, values, philosophy, englishProgramme } from '../data/philosophy';
import styles from './PragyaPhilosophy.module.css';

export function EnglishFeature() {
  return (
    <section className={styles.english} aria-labelledby="english-title" id="english">
      <div className={styles.englishWords} aria-hidden="true">
        <span>Find your voice.</span><strong>Speak<br/>with <em>confidence.</em></strong>
        <div className={styles.wordTags}><span>Connect</span><span>Express</span><span>Inspire</span></div>
      </div>
      <div className={styles.englishCopy}>
        <span className={styles.eyebrow}>LANGUAGE &amp; COMMUNICATION</span>
        <h2 id="english-title">Your skills open doors. Your voice takes you further.</h2>
        <p>Develop the English language and communication skills you need for everyday life, interviews, academic success and professional growth.</p>
        <ul className={styles.englishTopics}>
          {['Spoken English','Grammar & vocabulary','Public speaking','Professional communication','Interview confidence'].map(topic => <li key={topic}>{topic}</li>)}
        </ul>
        <Link href={`/contact?course=${encodeURIComponent(englishProgramme)}`} className={styles.primary}>Explore English training <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}

export function AcademyPhilosophyPreview() {
  return (
    <section className={styles.preview} aria-labelledby="philosophy-preview-title">
      <div><span className={styles.eyebrow}>ELEGANCE IN EDUCATION</span><h2 id="philosophy-preview-title">Education for the whole person.</h2><p>{vision}</p><Link className={styles.primary} href="/about">Discover our vision, mission &amp; values <span aria-hidden="true">↗</span></Link></div>
      <div className={styles.previewValues}><span>THE 7 P’s OF PRAGYA</span><div>{values.map(v=><span key={v.name}>{v.name}</span>)}</div></div>
    </section>
  );
}

export default function PragyaPhilosophy() {
  const [active,setActive]=useState<number|null>(0);
  return (
    <div className={styles.wrap}>
      <section className={styles.vision} aria-labelledby="vision-title">
        <div className={styles.visionMark} aria-hidden="true"><span>THE PRAGYA<br/>PHILOSOPHY</span><strong>P</strong><span>ELEGANCE IN EDUCATION</span></div>
        <div className={styles.visionCopy}><span className={styles.eyebrow}>WHERE WE WANT TO GO</span><h2 id="vision-title">Our Vision</h2><p>{vision}</p></div>
      </section>
      <section className={styles.mission} aria-labelledby="mission-title">
        <span className={styles.eyebrow}>WHAT WE WORK TOWARDS</span><h2 id="mission-title">Our Mission</h2>
        <ul className={styles.missionGrid}>{mission.map(item=><li key={item}><span aria-hidden="true">✦</span><p>{item}</p></li>)}</ul>
      </section>
      <section className={styles.values} aria-labelledby="values-title">
        <div className={styles.valuesIntro}><span className={styles.eyebrow}>THE VALUES THAT DEFINE US</span><h2 id="values-title">The 7 P’s of Pragya</h2><p>Seven principles guide how we teach, learn and grow together. Select a value to discover its meaning.</p><div className={styles.bigP} aria-hidden="true">P<span>.</span></div></div>
        <div className={styles.valuesList}>{values.map((value,i)=><article key={value.name} className={styles.value} id={`value-${value.name.toLowerCase()}`}><h3><button type="button" aria-expanded={active===i} aria-controls={`meaning-${i}`} onClick={()=>setActive(active===i?null:i)}><span className={styles.pMark} aria-hidden="true">P</span><span>{value.name}</span><span className={styles.expand} aria-hidden="true">{active===i?'−':'+'}</span></button></h3><div id={`meaning-${i}`} hidden={active!==i} className={styles.meaning}><p>{value.description}</p></div></article>)}</div>
      </section>
      <section className={styles.pillars} aria-labelledby="pillars-title"><span className={styles.eyebrow}>A COMPLETE LEARNING EXPERIENCE</span><h2 id="pillars-title">Our pillars of education</h2><div className={styles.pillarGrid}>{[
        ['Technology & Innovation','AI, data science, software development, automation and emerging technologies.','/programmes'],
        ['Language & Communication','English language training, spoken English and professional communication.',`/contact?course=${encodeURIComponent(englishProgramme)}`],
        ['Professional Certifications','Explore industry-recognized certification pathways and develop professional competence.','/certifications'],
        ['Career & Personal Development','Career guidance, interview preparation and workplace readiness.','/contact']
      ].map(([title,desc,href])=><article key={title}><span className={styles.pillarMark} aria-hidden="true">✦</span><h3>{title}</h3><p>{desc}</p><Link href={href}>Explore further <span aria-hidden="true">↗</span></Link></article>)}</div></section>
      <section className={styles.belief} aria-labelledby="belief-title"><span className={styles.eyebrow}>WHAT WE BELIEVE</span><h2 id="belief-title">Our Philosophy</h2>{philosophy.map(p=><p key={p}>{p}</p>)}<strong>Pragya Academy — Elegance in Education.</strong></section>
    </div>
  );
}
