"use server";
import pool from "@/lib/db";
import {currentAdmin} from "@/lib/admin-auth";
import {revalidatePath} from "next/cache";
import type {RowDataPacket} from "mysql2";
async function leader(){const a=await currentAdmin();if(!a||!["director","co_director","manager"].includes(a.role))throw new Error("Unauthorised");return a;}
export async function createBatch(f:FormData){
 const a=await leader(),g=(k:string)=>String(f.get(k)||"").trim(),course=Number(g("course")),faculty=Number(g("faculty")),capacity=Number(g("capacity"));
 if(![course,faculty,capacity].every(n=>Number.isSafeInteger(n)&&n>0)||capacity>1000||!g("name")||g("name").length>150||!g("schedule")||g("schedule").length>250||!["Online","Offline"].includes(g("mode"))||!/^\d{4}-\d{2}-\d{2}$/.test(g("start"))||!/^\d{4}-\d{2}-\d{2}$/.test(g("end"))||g("end")<g("start"))throw new Error("Invalid batch details");
 const [r]=await pool.execute<RowDataPacket[]>("SELECT c.id FROM academy_courses c JOIN admin_users u ON u.id=? AND u.is_active=1 AND u.role IN ('manager','faculty','staff') WHERE c.id=? AND c.active=1 AND c.approved=1",[faculty,course]);if(!r.length)throw new Error("Select an approved course and active trainer");
 await pool.execute("INSERT INTO academy_batches(course_id,name,faculty_id,start_date,end_date,schedule,mode,capacity,created_by) VALUES(?,?,?,?,?,?,?,?,?)",[course,g("name"),faculty,g("start"),g("end"),g("schedule"),g("mode"),capacity,a.id]);revalidatePath("/admin/batches");
}
export async function enrolStudent(f:FormData){
 await leader();const b=Number(f.get("batch")),s=Number(f.get("student"));if(![b,s].every(n=>Number.isSafeInteger(n)&&n>0))throw new Error("Invalid selection");
 const conn=await pool.getConnection();try{await conn.beginTransaction();const [rows]=await conn.execute<RowDataPacket[]>("SELECT b.*,c.name AS course_name FROM academy_batches b JOIN academy_courses c ON c.id=b.course_id WHERE b.id=? FOR UPDATE",[b]);const r=rows[0];if(!r||!["Upcoming","Ongoing"].includes(r.status))throw new Error("Batch unavailable");const [students]=await conn.execute<RowDataPacket[]>("SELECT id FROM admission_applications WHERE id=? AND status='Confirmed' AND deleted_at IS NULL AND programme=? AND learning_mode=?",[s,r.course_name,r.mode]);if(!students.length)throw new Error("Student programme or mode does not match");const [counts]=await conn.execute<RowDataPacket[]>("SELECT COUNT(*) AS n FROM batch_enrolments WHERE batch_id=?",[b]);if(Number(counts[0].n)>=r.capacity)throw new Error("Batch full");await conn.execute("INSERT INTO batch_enrolments(batch_id,application_id) VALUES(?,?)",[b,s]);await conn.commit();}catch(e){await conn.rollback();throw e;}finally{conn.release();}revalidatePath("/admin/batches");
}
export async function updateBatchStatus(f:FormData){await leader();const id=Number(f.get("id")),status=String(f.get("status"));if(!Number.isSafeInteger(id)||id<1||!["Upcoming","Ongoing","Completed","Cancelled"].includes(status))throw new Error("Invalid status");await pool.execute("UPDATE academy_batches SET status=? WHERE id=?",[status,id]);revalidatePath("/admin/batches");}
