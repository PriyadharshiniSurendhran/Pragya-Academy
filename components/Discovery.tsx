'use client';
import {useState} from 'react';
import Link from 'next/link';
import {levels, domains} from '../data/courses';
import {EnglishFeature} from './PragyaPhilosophy';

import type {PublicCourse} from '../lib/public-courses';
export default function Discovery({mode='programmes',courses}:{mode?:'home'|'programmes';courses:PublicCourse[]}){
 const [level,setLevel]=useState('All levels');
 const [domain,setDomain]=useState('All fields');
 const [query,setQuery]=useState('');
 const [limit,setLimit]=useState(mode==='home'?6:12);
 const matches=courses.filter(c=>(level==='All levels'||c.level===level)&&(domain==='All fields'||c.domain===domain)&&`${c.name} ${c.components??''}`.toLowerCase().includes(query.trim().toLowerCase()));
 function reset(){setLevel('All levels');setDomain('All fields');setQuery('');setLimit(12)}
 return <main className="p9-programmes">
   <section className="p9-page-intro"><div className="p9-shell"><span className="p9-overline">TECHNOVA · PROGRAMMES</span><h1>Choose what you want to learn.</h1><p>Explore technical, professional and digital skills at your own starting point.</p></div></section>
   <section className="section catalogue" id="courses"><div className="section-heading"><h2>Explore all programmes</h2><p>Search by keyword, field or learning level.</p></div><div className="filters"><label>Search programmes<input value={query} onChange={e=>{setQuery(e.target.value);setLimit(12)}} placeholder="Try Python, Power BI, Tally…"/></label><label>Field<select value={domain} onChange={e=>{setDomain(e.target.value);setLimit(12)}}>{['All fields',...new Set([...domains,...courses.map(c=>c.domain)])].map(d=><option key={d}>{d}</option>)}</select></label><label>Learning level<select value={level} onChange={e=>{setLevel(e.target.value);setLimit(12)}}>{['All levels',...levels].map(l=><option key={l}>{l}</option>)}</select></label></div><div className="results"><span aria-live="polite">{matches.length===0?'No matching programmes':`Showing ${Math.min(limit,matches.length)} of ${matches.length} results`}</span><button type="button" onClick={reset}>Reset filters</button></div><div className="course-grid">{matches.slice(0,limit).map(c=><article className="course" key={c.id}><div className="course-meta"><span>{c.level}</span><span>{c.hours} hrs</span></div><h3>{c.name}</h3><p>{c.domain}</p>{c.components&&<div className="components">{c.components}</div>}<Link className="course-link" href={`/programmes/${c.id}`}>View programme ↗</Link><Link className="course-enquire" href={`/contact?course=${encodeURIComponent(c.name)}`}>Enquire about this course</Link></article>)}</div>{matches.length===0&&<p>Try another keyword or reset filters.</p>}{matches.length>limit&&<button type="button" className="outline-button" onClick={()=>setLimit(n=>n+12)}>Show more programmes</button>}</section>
   <EnglishFeature/>
 </main>;
}
