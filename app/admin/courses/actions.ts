"use server";
import pool from "@/lib/db";
import {currentAdmin} from "@/lib/admin-auth";
import {revalidatePath} from "next/cache";
export async function saveCourse(f:FormData){
 const a=await currentAdmin();if(!a||!["director","co_director","manager"].includes(a.role))throw new Error("Unauthorised");
 const g=(k:string)=>String(f.get(k)||"").trim(),name=g("name"),category=g("category"),hours=Number(g("hours")),fee=Number(g("fee")),cert=Number(g("cert_fee")),id=Number(g("id")||0);
 if(!name||name.length>200||category.length>100||!Number.isInteger(hours)||hours<1||hours>10000||![fee,cert].every(n=>Number.isFinite(n)&&n>=0&&n<=10000000)||!Number.isSafeInteger(id)||id<0||g("syllabus").length>10000||g("provider").length>150||!["Online","Offline","Both"].includes(g("mode")))throw new Error("Invalid course");
 const values=[name,category,hours,fee,cert,g("mode"),g("provider"),g("syllabus")];
 if(id)await pool.execute("UPDATE academy_courses SET name=?,category=?,hours=?,fee=?,cert_fee=?,mode=?,provider=?,syllabus=?,approved=0,updated_by=? WHERE id=?", [...values,a.id,id]);
 else await pool.execute("INSERT INTO academy_courses(name,category,hours,fee,cert_fee,mode,provider,syllabus,updated_by) VALUES(?,?,?,?,?,?,?,?,?)",[...values,a.id]);
 revalidatePath("/admin/courses");
}
export async function approveCourse(f:FormData){
 const a=await currentAdmin();if(!a||!["director","co_director"].includes(a.role))throw new Error("Unauthorised");
 const id=Number(f.get("id"));if(!Number.isSafeInteger(id)||id<1)throw new Error("Invalid course");
 await pool.execute("UPDATE academy_courses SET approved=1,approved_by=? WHERE id=?",[a.id,id]);revalidatePath("/admin/courses");
}
export async function toggleCourse(f:FormData){
 const a=await currentAdmin();if(!a||!["director","co_director","manager"].includes(a.role))throw new Error("Unauthorised");
 const id=Number(f.get("id"));if(!Number.isSafeInteger(id)||id<1)throw new Error("Invalid course");
 await pool.execute("UPDATE academy_courses SET active=1-active WHERE id=? AND approved=1",[id]);revalidatePath("/admin/courses");
}
