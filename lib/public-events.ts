import "server-only";
import pool from "./db";
import {events,type Event} from "../data/content";
import {archivedEvents} from "../data/eventArchive";
import type {RowDataPacket} from "mysql2";
export async function publicEvents():Promise<Event[]>{const [rows]=await pool.execute<RowDataPacket[]>("SELECT id,title,description,DATE_FORMAT(start_date,'%Y-%m-%d') AS startDate,DATE_FORMAT(end_date,'%Y-%m-%d') AS endDate,timing,venue,audience,speaker,mode,registration_url,poster,poster_data IS NOT NULL AS has_poster,participation,status FROM academy_events WHERE published=1 AND status<>'Cancelled'");return [...events,...archivedEvents.filter(e=>!events.some(x=>x.id===e.id)),...rows.map(r=>({id:"managed-"+r.id,title:r.title,description:r.description,startDate:r.startDate,endDate:r.endDate,time:r.timing,venue:r.venue,audience:r.audience,speaker:r.speaker,mode:r.mode,registrationUrl:r.status==="Completed"?undefined:r.registration_url,image:r.has_poster?'/api/event-poster/'+r.id:r.poster,highlights:r.participation+" participation",status:r.status}))];}
