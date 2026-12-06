"use server";
import pool from "@/lib/db";
import {currentAdmin} from "@/lib/admin-auth";
import {revalidatePath} from "next/cache";
async function actor(publish=false){const a=await currentAdmin();if(!a||!(publish?["director","co_director"]:["director","co_director","manager","agm"]).includes(a.role))throw new Error("Unauthorised");return a;}
function refresh(){for(const p of ["/admin/events","/events","/"])revalidatePath(p);}
export async function saveEvent(f:FormData){const a=await actor();const get=(k:string)=>String(f.get(k)||"").trim();const id=Number(get("id")),title=get("title"),description=get("description"),start=get("start"),end=get("end"),venue=get("venue"),status=get("status"),participation=get("participation"),url=get("url"),poster=get("poster");
if(!title||title.length>200||!description||description.length>20000||!venue||venue.length>250||!/^\d{4}-\d{2}-\d{2}$/.test(start)||!/^\d{4}-\d{2}-\d{2}$/.test(end)||end<start||!["Scheduled","Completed","Cancelled"].includes(status)||!["Free","Paid"].includes(participation)||!Number.isSafeInteger(id)||id<0)throw new Error("Invalid event details");
if(url&&!/^https:\/\//i.test(url)||poster&&!/^https:\/\//i.test(poster)&&!/^\/media\/[\w./-]+$/.test(poster))throw new Error("Use HTTPS links or an existing media path");
const values=[title,description,start,end,get("timing"),venue,get("audience"),get("speaker"),get("mode"),url,poster,participation,status,a.id];
if(id)await pool.execute("UPDATE academy_events SET title=?,description=?,start_date=?,end_date=?,timing=?,venue=?,audience=?,speaker=?,mode=?,registration_url=?,poster=?,participation=?,status=?,updated_by=?,published=0 WHERE id=?",[...values,id]);else await pool.execute("INSERT INTO academy_events(title,description,start_date,end_date,timing,venue,audience,speaker,mode,registration_url,poster,participation,status,updated_by) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)",values);refresh();}
export async function publishEvent(f:FormData){await actor(true);const id=Number(f.get("id"));if(!Number.isSafeInteger(id)||id<1)throw new Error("Invalid event");await pool.execute("UPDATE academy_events SET published=CASE WHEN published=1 THEN 0 WHEN status<>'Cancelled' THEN 1 ELSE 0 END WHERE id=?",[id]);refresh();}
