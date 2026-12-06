"use server";
import { currentAdmin } from "@/lib/admin-auth";
import {categories,purposes,timings,sources,statuses} from "@/lib/enquiry-options";
import pool from "@/lib/db";
import { canAddEnquiry, enquiryScope } from "@/lib/admin-permissions";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
export async function addEnquiry(form: FormData) {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!canAddEnquiry(admin)) throw new Error("Not authorised");
  const get = (key:string) => String(form.get(key) ?? "").trim();
  const name=get("full_name"), mobile=get("mobile"), email=get("email"), programme=get("programme") || "Not decided", source=get("source"), mode=get("preferred_mode");
  if (!name || name.length>150 || !/^\+?[0-9 ()-]{7,20}$/.test(mobile) || email.length>254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || programme.length>200 || !sources.slice(1).includes(source) || !["Online","Offline","Undecided"].includes(mode) || get("consent")!=="on" || get("qualification").length>150 || get("institution").length>200 || get("message").length>4000) redirect("/admin/enquiries?error=1");
  const priority=get("priority")||"Unassessed";
  if(!["Hot","Warm","Cold","Unassessed"].includes(priority)) redirect("/admin/enquiries?error=1");
  const category=get("category"),purpose=get("purpose"),timing=get("batch_preference"),alternate=get("alternate_mobile"),study=get("study_details"),location=get("location"),referral=get("referral_details"),joining=get("expected_joining"),followup=get("next_followup");
  const dateOK=(s:string)=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
  if(!categories.includes(category)||(purpose&&!purposes.includes(purpose))||(timing&&!timings.includes(timing))||(alternate&&!/^\+?[0-9 ()-]{7,20}$/.test(alternate))||study.length>150||location.length>150||referral.length>250||(source==="Referral"&&!referral)||(joining&&!dateOK(joining))||(followup&&!dateOK(followup)))redirect("/admin/enquiries?error=1");
  await pool.execute("INSERT INTO enquiries (full_name,mobile,email,programme,message,consent,source,qualification,institution,preferred_mode,recorded_by,priority,category,purpose,batch_preference,alternate_mobile,study_details,location,referral_details,expected_joining,next_followup,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'New')",[name,mobile,email||null,programme,get("message")||null,1,source,get("qualification")||null,get("institution")||null,mode,admin.id,priority,category,purpose||null,timing||null,alternate||null,study||null,location||null,referral||null,joining||null,followup?followup+' 09:00:00':null]);
  revalidatePath("/admin"); revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries?added=1");
}
export async function updateStatus(form: FormData) {
  const admin=await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!canAddEnquiry(admin)) throw new Error("Not authorised");
  const id=Number(form.get("id")), status=String(form.get("status"));
  if (!Number.isSafeInteger(id)||id<1||!statuses.filter(s=>s!=="Converted").includes(status)) throw new Error("Invalid enquiry");
  const scope=enquiryScope(admin);
  await pool.execute("UPDATE enquiries SET status=? WHERE id=? AND "+scope.sql+" AND deleted_at IS NULL AND (status IS NULL OR status<>'Converted')",[status,id,...scope.params]);
  revalidatePath("/admin"); revalidatePath("/admin/enquiries");
}

export async function updatePriority(form:FormData){
 const admin=await currentAdmin();if(!admin||!canAddEnquiry(admin))redirect("/admin");
 const id=Number(form.get("id")),priority=String(form.get("priority"));
 if(!Number.isSafeInteger(id)||id<1||!["Hot","Warm","Cold","Unassessed"].includes(priority))throw new Error("Invalid priority");
 const scope=enquiryScope(admin);
 await pool.execute("UPDATE enquiries SET priority=? WHERE id=? AND deleted_at IS NULL AND (status IS NULL OR status<>'Converted') AND "+scope.sql,[priority,id,...scope.params]);
 revalidatePath("/admin/enquiries");revalidatePath("/admin");
}
