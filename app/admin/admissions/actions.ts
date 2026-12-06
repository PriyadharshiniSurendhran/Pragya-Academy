"use server";
import {currentAdmin} from "@/lib/admin-auth";
import {enquiryScope,canAddEnquiry,canConfirmAdmission} from "@/lib/admin-permissions";
import pool from "@/lib/db";
import {redirect} from "next/navigation";
import {revalidatePath} from "next/cache";
import type {RowDataPacket} from "mysql2";
export async function saveApplication(form:FormData){
 const a=await currentAdmin();if(!a||!canAddEnquiry(a))redirect("/admin/login");
 const id=Number(form.get("id"));if(!Number.isSafeInteger(id)||id<1)throw new Error("Invalid enquiry");
 const get=(k:string)=>String(form.get(k)||"").trim();
 const name=get("name"),mobile=get("mobile"),email=get("email"),programme=get("programme"),mode=get("mode"),address=get("address"),qualification=get("qualification"),institution=get("institution"),guardian=get("guardian"),guardianMobile=get("guardian_mobile");
 if(!name||name.length>150||!/^\+?[0-9 ()-]{7,20}$/.test(mobile)||email.length>254||(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))||!programme||programme.length>200||programme==="Not decided"||!["Online","Offline"].includes(mode)||address.length>2000||qualification.length>150||institution.length>200||guardian.length>150||guardianMobile.length>20||get("consent")!=="on")redirect("/admin/admissions/"+id+"?error=1");
 const scope=enquiryScope(a),conn=await pool.getConnection();
 try{await conn.beginTransaction();
 const [rows]=await conn.execute<RowDataPacket[]>("SELECT id,status FROM enquiries WHERE id=? AND "+scope.sql+" AND deleted_at IS NULL FOR UPDATE",[id,...scope.params]);
 if(!rows.length||["Converted","Closed"].includes(rows[0].status))throw new Error("Enquiry unavailable");
 const [existing]=await conn.execute<RowDataPacket[]>("SELECT deleted_at FROM admission_applications WHERE enquiry_id=? FOR UPDATE",[id]);if(existing[0]?.deleted_at)throw new Error("Restore archived application first");
 await conn.execute("INSERT INTO admission_applications (enquiry_id,full_name,mobile,email,programme,learning_mode,address,qualification,institution,guardian_name,guardian_mobile,created_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?) ON DUPLICATE KEY UPDATE full_name=VALUES(full_name),mobile=VALUES(mobile),email=VALUES(email),programme=VALUES(programme),learning_mode=VALUES(learning_mode),address=VALUES(address),qualification=VALUES(qualification),institution=VALUES(institution),guardian_name=VALUES(guardian_name),guardian_mobile=VALUES(guardian_mobile)",[id,name,mobile,email||null,programme,mode,address,qualification,institution,guardian,guardianMobile,a.id]);
 await conn.commit();}catch(e){await conn.rollback();throw e;}finally{conn.release();}
 revalidatePath("/admin/admissions/"+id);redirect("/admin/admissions/"+id+"?saved=1");
}
export async function confirmApplication(form:FormData){
 const a=await currentAdmin();if(!a||!canConfirmAdmission(a))redirect("/admin");
 const id=Number(form.get("id"));if(!Number.isSafeInteger(id)||id<1||form.get("verified")!=="on")throw new Error("Verification required");
 const conn=await pool.getConnection();
 try{await conn.beginTransaction();
 const [e]=await conn.execute<RowDataPacket[]>("SELECT status FROM enquiries WHERE id=? AND deleted_at IS NULL FOR UPDATE",[id]);
 const [r]=await conn.execute<RowDataPacket[]>("SELECT id,status FROM admission_applications WHERE enquiry_id=? AND deleted_at IS NULL FOR UPDATE",[id]);
 if(!e.length||!r.length||e[0].status==="Closed"||e[0].status==="Converted"||r[0].status!=="Draft")throw new Error("Application unavailable");
 const studentId="PA-"+String(r[0].id).padStart(6,"0");
 await conn.execute("UPDATE admission_applications SET status='Confirmed',student_id=?,confirmed_by=?,confirmed_at=UTC_TIMESTAMP() WHERE id=?",[studentId,a.id,r[0].id]);
 await conn.execute("UPDATE enquiries SET status='Converted' WHERE id=?",[id]);await conn.commit();
 }catch(e){await conn.rollback();throw e;}finally{conn.release();}
 revalidatePath("/admin");revalidatePath("/admin/enquiries");redirect("/admin/admissions/"+id);
}
