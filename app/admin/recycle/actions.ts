"use server";
import {currentAdmin} from "@/lib/admin-auth";
import {canConfirmAdmission} from "@/lib/admin-permissions";
import pool from "@/lib/db";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import type {RowDataPacket} from "mysql2";
export async function changeArchive(form:FormData){
 const a=await currentAdmin();if(!a||!canConfirmAdmission(a))redirect("/admin");
 const id=Number(form.get("id")),kind=String(form.get("kind")),operation=String(form.get("operation")),reason=String(form.get("reason")||"").trim();
 if(!Number.isSafeInteger(id)||id<1||!["enquiry","application"].includes(kind)||!["archive","restore"].includes(operation)||!reason||reason.length>500||form.get("confirm")!=="on")throw new Error("Confirmation and reason required");
 const conn=await pool.getConnection();
 try{await conn.beginTransaction();
 const [e]=await conn.execute<RowDataPacket[]>("SELECT status,deleted_at FROM enquiries WHERE id=? FOR UPDATE",[id]);
 const [r]=await conn.execute<RowDataPacket[]>("SELECT status,deleted_at FROM admission_applications WHERE enquiry_id=? FOR UPDATE",[id]);
 if(!e.length||e[0].status==="Converted"||r[0]?.status==="Confirmed")throw new Error("Confirmed admissions are protected");
 const archive=operation==="archive";
 if(kind==="enquiry"){
 if(archive&&r.length&&!r[0].deleted_at)throw new Error("Archive the draft application first");
 if(Boolean(e[0].deleted_at)===archive)throw new Error("Record already in requested state");
 await conn.execute("UPDATE enquiries SET deleted_at="+(archive?"UTC_TIMESTAMP()":"NULL")+" WHERE id=?",[id]);
 }else{
 if(!r.length||e[0].deleted_at||Boolean(r[0].deleted_at)===archive)throw new Error("Application unavailable; restore enquiry first");
 await conn.execute("UPDATE admission_applications SET deleted_at="+(archive?"UTC_TIMESTAMP()":"NULL")+" WHERE enquiry_id=?",[id]);
 }
 await conn.execute("INSERT INTO admin_record_activity (actor_id,enquiry_id,record_type,action,reason) VALUES (?,?,?,?,?)",[a.id,id,kind,operation,reason]);
 await conn.commit();
 }catch(e){await conn.rollback();throw e;}finally{conn.release();}
 revalidatePath("/admin");revalidatePath("/admin/enquiries");revalidatePath("/admin/recycle");revalidatePath("/admin/admissions/"+id);redirect(operation==="restore"?"/admin/recycle":"/admin/enquiries");
}
