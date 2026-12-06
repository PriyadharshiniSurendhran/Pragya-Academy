import "server-only";
import pool from "@/lib/db";
import type {RowDataPacket} from "mysql2";
import {courses as legacy, type Course} from "@/data/courses";
export type PublicCourse=Course & {id:number};
export async function publicCourses():Promise<PublicCourse[]>{
 const [rows]=await pool.execute<RowDataPacket[]>("SELECT id,name,hours,category,domain,components FROM academy_courses WHERE approved=1 AND active=1 AND published=1 ORDER BY display_order,id");
 return rows.map(r=>({id:r.id,name:r.name,hours:r.hours,level:r.category,domain:r.domain||"Other",components:r.components||undefined}));
}
export const legacyCourses=legacy.map((c,i)=>({...c,id:i+1}));
