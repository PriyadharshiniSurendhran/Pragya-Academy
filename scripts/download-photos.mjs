// Optional: fetch resized stock photos once, to avoid external image requests on your website.
import { mkdir, access, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
const dir=resolve('public/media/learning'); await mkdir(dir,{recursive:true});
const items=[['hero',8199165,1500],['english',17558086,1000],['outreach',5940832,1200],['about',10498787,1200]];
for (const [name,id,width] of items){const file=resolve(dir,`${name}.jpg`);try{await access(file);console.log(`Keeping existing ${name}.jpg`);continue;}catch{}try{const r=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`,{signal:AbortSignal.timeout(20000)});if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw new Error(`HTTP ${r.status}`);const bytes=new Uint8Array(await r.arrayBuffer());await writeFile(file,bytes);console.log(`Saved ${name}.jpg (${Math.round(bytes.length/1024)} KB)`);}catch(e){console.warn(`${name}: ${e.message}. Download from https://www.pexels.com/photo/${id}/ manually and save as ${file}.`);process.exitCode=1;}}
