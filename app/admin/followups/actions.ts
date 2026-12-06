"use server";
import pool from "@/lib/db";
import {currentAdmin} from "@/lib/admin-auth";
import {enquiryScope} from "@/lib/admin-permissions";
import {revalidatePath} from "next/cache";
import type {RowDataPacket} from "mysql2";
export async function recordFollowup(form:FormData){
 const a=await currentAdmin();if(!a)throw new Error("Unauthorised");
 const id=Number(form.get("id")),note=String(form.get("note")||"").trim(),date=String(form.get("date")||""),channel=String(form.get("channel")||"");
 if(!Number.isSafeInteger(id)||id<1||!note||note.length>2000||!["Phone","WhatsApp","In person","Email","Other"].includes(channel)||(date&&(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)))throw new Error("Invalid follow-up");
 const s=enquiryScope(a),c=await pool.getConnection();
 try{await c.beginTransaction();const [r]=await c.execute<RowDataPacket[]>("SELECT id FROM enquiries WHERE id=? AND deleted_at IS NULL AND COALESCE(status,'New') NOT IN ('Converted','Closed') AND "+s.sql+" FOR UPDATE",[id,...s.params]);if(!r.length)throw new Error("Not authorised");
 await c.execute("INSERT INTO enquiry_followups(enquiry_id,actor_id,channel,note) VALUES(?,?,?,?)",[id,a.id,channel,note]);
 await c.execute("UPDATE enquiries SET next_followup=? WHERE id=?",[date?date+" 09:00:00":null,id]);await c.commit();
 }catch(e){await c.rollback();throw e;}finally{c.release();}
 revalidatePath("/admin/followups");revalidatePath("/admin/enquiries");
}
export async function assignEnquiry(form:FormData){
 const a=await currentAdmin();if(!a||!["director","co_director","manager","agm"].includes(a.role))throw new Error("Unauthorised");
 const id=Number(form.get("id")),target=Number(form.get("employee"));if(!Number.isSafeInteger(id)||id<1||!Number.isSafeInteger(target)||target<1)throw new Error("Invalid assignment");
 const s=enquiryScope(a),c=await pool.getConnection();
 try{await c.beginTransaction();const [r]=await c.execute<RowDataPacket[]>("SELECT id FROM enquiries WHERE id=? AND deleted_at IS NULL AND COALESCE(status,'New') NOT IN ('Converted','Closed') AND "+s.sql+" FOR UPDATE",[id,...s.params]);if(!r.length)throw new Error("Not authorised");
 const [u]=await c.execute<RowDataPacket[]>("SELECT id FROM admin_users WHERE id=? AND is_active=1"+(["director","co_director"].includes(a.role)?"":" AND (reports_to=? OR id=?)"),["director","co_director"].includes(a.role)?[target]:[target,a.id,a.id]);if(!u.length)throw new Error("Invalid employee");
 await c.execute("UPDATE enquiries SET assigned_to=? WHERE id=?",[target,id]);await c.execute("INSERT INTO enquiry_followups(enquiry_id,actor_id,channel,note) VALUES(?,?,'Assignment',?)",[id,a.id,"Assigned to employee #"+target]);await c.commit();
 }catch(e){await c.rollback();throw e;}finally{c.release();}
 revalidatePath("/admin/followups");revalidatePath("/admin/enquiries");
}
