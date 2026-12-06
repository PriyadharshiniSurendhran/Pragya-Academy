"use server";
import pool from "@/lib/db";
import {currentAdmin} from "@/lib/admin-auth";
import {revalidatePath} from "next/cache";
import type {RowDataPacket} from "mysql2";
async function actor(pricing=false){const a=await currentAdmin();if(!a||!(pricing?["director","co_director"]:["director","co_director","manager"]).includes(a.role))throw new Error("Unauthorised");return a;}
function money(v:FormDataEntryValue|null){const s=String(v??"");if(!/^\d{1,8}(\.\d{1,2})?$/.test(s))throw new Error("Invalid amount");return Math.round(Number(s)*100);}
export async function createFeeAccount(f:FormData){
 const a=await actor(true),id=Number(f.get("id")),t=money(f.get("training")),c=money(f.get("certification")),d=money(f.get("discount"));
 if(!Number.isSafeInteger(id)||id<1||d>t+c)throw new Error("Invalid fee account");
 const [r]=await pool.execute<RowDataPacket[]>("SELECT id FROM admission_applications WHERE id=? AND status='Confirmed' AND deleted_at IS NULL",[id]);if(!r.length)throw new Error("Student unavailable");
 await pool.execute("INSERT INTO student_fee_accounts(application_id,training_fee,certification_fee,discount,created_by) VALUES(?,?,?,?,?)",[id,t/100,c/100,d/100,a.id]);revalidatePath("/admin/fees");
}
export async function recordPayment(f:FormData){
 const a=await actor(),id=Number(f.get("id")),amount=money(f.get("amount")),method=String(f.get("method")),ref=String(f.get("reference")||"").trim();
 if(!Number.isSafeInteger(id)||id<1||amount<=0||!["Cash","UPI","Bank transfer","Card"].includes(method)||ref.length>150||(method!=="Cash"&&!ref))throw new Error("Invalid payment");
 const conn=await pool.getConnection();try{await conn.beginTransaction();const [r]=await conn.execute<RowDataPacket[]>("SELECT f.* FROM student_fee_accounts f JOIN admission_applications a ON a.id=f.application_id AND a.status='Confirmed' AND a.deleted_at IS NULL WHERE f.application_id=? FOR UPDATE",[id]);if(!r.length)throw new Error("Fee account unavailable");const [p]=await conn.execute<RowDataPacket[]>("SELECT COALESCE(SUM(amount),0) AS paid FROM student_fee_payments WHERE application_id=?",[id]);const balance=Math.round((Number(r[0].training_fee)+Number(r[0].certification_fee)-Number(r[0].discount)-Number(p[0].paid))*100);if(amount>balance)throw new Error("Payment exceeds balance");await conn.execute("INSERT INTO student_fee_payments(application_id,amount,method,reference_no,received_by) VALUES(?,?,?,?,?)",[id,amount/100,method,ref||null,a.id]);await conn.commit();}catch(e){await conn.rollback();throw e;}finally{conn.release();}revalidatePath("/admin/fees");
}
