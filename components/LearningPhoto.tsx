'use client';
import { useState } from 'react';
import heroImage from '../public/media/infrastructure/computer-training.jpg';
import englishImage from '../public/media/learning/english.jpg';
import outreachImage from '../public/media/events/campus-to-corporate-session.jpg';
import aboutImage from '../public/media/infrastructure/guided-learning.jpg';
const photos = {
  hero: { src: heroImage.src, alt: 'Students working at desktop computers at Pragya Academy', label: 'Practical computer learning', caption: 'At Pragya Academy' },
  english: { src: englishImage.src, alt: 'Illustrative image of a learner practising public speaking', label: 'Communication practice', caption: '' },
  outreach: { src: outreachImage.src, alt: 'Campus to Corporate workshop at Sri Kaliswari College, Sivakasi', label: 'Institutional workshops', caption: 'Campus to Corporate · Sri Kaliswari College, Sivakasi' },
  about: { src: aboutImage.src, alt: 'Learners receiving practical guidance at Pragya Academy', label: 'Guided practical learning', caption: 'At Pragya Academy' },
} as const;
export default function LearningPhoto({kind, eager=false}:{kind:keyof typeof photos; eager?:boolean}) {
  const [failed, setFailed] = useState(false);
  const p = photos[kind];
  return <figure className={`p11-photo p11-photo-${kind}`}>
    <div className="p11-photo-fallback" aria-hidden={!failed}><span aria-hidden="true">✳</span><strong>{p.label}</strong></div>
    {!failed && <img className="p11-photo-ready" style={{opacity: 1}} src={p.src} alt={p.alt} loading={eager?'eager':'lazy'} fetchPriority={eager?'high':'auto'} decoding="async" onError={()=>setFailed(true)}/>}
    {!failed && p.caption && <figcaption>{p.caption}</figcaption>}
  </figure>;
}
