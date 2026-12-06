"use server";
import { currentAdmin } from "@/lib/admin-auth";
import pool from "@/lib/db";
import { randomBytes, scrypt } from "node:crypto";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import type { RowDataPacket, ResultSetHeader } from "mysql2";
import { audit } from "@/lib/admin-audit";
export async function createStaff(form:FormData){
 const actor=await currentAdmin();
 if(!actor||actor.role!=="director") redirect("/admin");
 const get=(k:string)=>String(form.get(k)||"").trim();
 const name=get("name"),email=get("email").toLowerCase(),role=get("role"),department=get("department"),designation=get("designation"),password=String(form.get("password")||"");
 const manager=Number(get("reports_to"));
 if(!name||name.length>150||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!["co_director","manager","agm","staff","faculty"].includes(role)||!department||department.length>100||!designation||designation.length>100||password.length<12||password.length>128||!Number.isSafeInteger(manager)||manager<1) redirect("/admin/staff?error=invalid");
 const [parents]=await pool.execute<RowDataPacket[]>("SELECT role FROM admin_users WHERE id=? AND is_active=1",[manager]);
 const allowed:Record<string,string[]>={co_director:["director"],manager:["director","co_director"],agm:["director","co_director"],staff:["director","co_director","manager","agm"],faculty:["director","co_director","manager"]};
 if(!parents[0]||!allowed[role].includes(parents[0].role)) redirect("/admin/staff?error=reporting");
 const salt=randomBytes(16).toString("hex");
 const key=await new Promise<Buffer>((resolve,reject)=>scrypt(password,salt,64,(err,key)=>err?reject(err):resolve(key)));
 const conn=await pool.getConnection();
 try {await conn.beginTransaction();const [result]=await conn.execute<ResultSetHeader>("INSERT INTO admin_users (full_name,email,password_hash,role,department,designation,reports_to) VALUES (?,?,?,?,?,?,?)",[name,email,salt+":"+key.toString("hex"),role,department,designation,manager]);await audit(conn,actor.id,"staff.created",result.insertId);await conn.commit();}
 catch(e){await conn.rollback();if((e as {code?:string}).code==="ER_DUP_ENTRY") redirect("/admin/staff?error=duplicate");throw e;}finally{conn.release();}
 revalidatePath("/admin/staff");redirect("/admin/staff?added=1");
}
export async function toggleStaff(form:FormData){
 const actor=await currentAdmin();
 if(!actor||actor.role!=="director") redirect("/admin");
 const id=Number(form.get("id")),active=String(form.get("active"));
 if(!Number.isSafeInteger(id)||id<1||id===actor.id||!["0","1"].includes(active)) throw new Error("Invalid account");
 const conn=await pool.getConnection();
 try{await conn.beginTransaction();const [result]=await conn.execute<ResultSetHeader>("UPDATE admin_users SET is_active=? WHERE id=? AND role<>'director'",[Number(active),id]);if(result.affectedRows!==1)throw new Error("Account not found");await audit(conn,actor.id,active==="0"?"staff.deactivated":"staff.activated",id);if(active==="0")await conn.execute("DELETE FROM admin_sessions WHERE user_id=? AND user_id IN (SELECT id FROM admin_users WHERE role<>'director')",[id]);await conn.commit();}catch(e){await conn.rollback();throw e;}finally{conn.release();}
 revalidatePath("/admin/staff");
}

export async function editStaff(form:FormData){
 const actor=await currentAdmin();if(!actor||actor.role!=="director")redirect("/admin");
 const get=(k:string)=>String(form.get(k)||"").trim();
 const id=Number(get("id")),manager=Number(get("reports_to")),name=get("name"),email=get("email").toLowerCase(),department=get("department"),designation=get("designation");
 if(!Number.isSafeInteger(id)||id<1||id===actor.id||!Number.isSafeInteger(manager)||manager<1||manager===id||!name||name.length>150||email.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||!department||department.length>100||!designation||designation.length>100)redirect("/admin/staff?error=invalid");
 const conn=await pool.getConnection();
 try{
 await conn.beginTransaction();
 const [users]=await conn.query<RowDataPacket[]>("SELECT id,role,reports_to,is_active FROM admin_users ORDER BY id FOR UPDATE");
 const target=users.find(u=>u.id===id),parent=users.find(u=>u.id===manager);
 const allowed:Record<string,string[]>={co_director:["director"],manager:["director","co_director"],agm:["director","co_director"],staff:["director","co_director","manager","agm"],faculty:["director","co_director","manager"]};
 if(!target||!parent||!parent.is_active||!allowed[target.role]?.includes(parent.role))redirect("/admin/staff?error=reporting");
 const seen=new Set<number>([id]);let next:number|null=manager;
 while(next!==null){if(seen.has(next))redirect("/admin/staff?error=reporting");seen.add(next);const u=users.find(x=>x.id===next);if(!u)redirect("/admin/staff?error=reporting");next=u.reports_to;}
 await conn.execute("UPDATE admin_users SET full_name=?,email=?,department=?,designation=?,reports_to=? WHERE id=?",[name,email,department,designation,manager,id]);
 await audit(conn,actor.id,target.reports_to===manager?"staff.edited":"staff.reporting_changed",id);
 await conn.commit();
 }catch(e){await conn.rollback();if((e as {code?:string}).code==="ER_DUP_ENTRY")redirect("/admin/staff?error=duplicate");throw e;}finally{conn.release();}
 revalidatePath("/admin/staff");redirect("/admin/staff?updated=1");
}
export async function resetStaffPassword(form:FormData){
 const actor=await currentAdmin();if(!actor||actor.role!=="director")redirect("/admin");
 const id=Number(form.get("id")),password=String(form.get("password")||"");
 if(!Number.isSafeInteger(id)||id<1||id===actor.id||password.length<12||password.length>128)redirect("/admin/staff?error=invalid");
 const salt=randomBytes(16).toString("hex");
 const key=await new Promise<Buffer>((resolve,reject)=>scrypt(password,salt,64,(err,key)=>err?reject(err):resolve(key)));
 const conn=await pool.getConnection();
 try{await conn.beginTransaction();const [result]=await conn.execute<ResultSetHeader>("UPDATE admin_users SET password_hash=? WHERE id=? AND role<>'director'",[salt+":"+key.toString("hex"),id]);if(result.affectedRows!==1)throw new Error("Account not found");await conn.execute("DELETE FROM admin_sessions WHERE user_id=?",[id]);await audit(conn,actor.id,"staff.password_reset",id);await conn.commit();}catch(e){await conn.rollback();throw e;}finally{conn.release();}
 revalidatePath("/admin/staff");redirect("/admin/staff?reset=1");
}
