"use server";
import { currentAdmin } from "@/lib/admin-auth";
import pool from "@/lib/db";
import { canAddEnquiry, canConfirmAdmission, enquiryScope } from "@/lib/admin-permissions";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
export async function addEnquiry(form: FormData) {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!canAddEnquiry(admin)) throw new Error("Not authorised");
  const get = (key:string) => String(form.get(key) ?? "").trim();
  const name=get("full_name"), mobile=get("mobile"), email=get("email"), programme=get("programme") || "Not decided", source=get("source"), mode=get("preferred_mode");
  if (!name || name.length>150 || !/^\+?[0-9 ()-]{7,20}$/.test(mobile) || email.length>254 || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) || programme.length>200 || !["Walk-in","Phone call","WhatsApp","Instagram","Facebook","Outreach","Referral","Other"].includes(source) || !["Online","Offline","Undecided"].includes(mode) || get("consent")!=="on" || get("qualification").length>150 || get("institution").length>200 || get("message").length>4000) redirect("/admin/enquiries?error=1");
  await pool.execute("INSERT INTO enquiries (full_name,mobile,email,programme,message,consent,source,qualification,institution,preferred_mode,recorded_by,status) VALUES (?,?,?,?,?,?,?,?,?,?,?,'New')",[name,mobile,email||null,programme,get("message")||null,1,source,get("qualification")||null,get("institution")||null,mode,admin.id]);
  revalidatePath("/admin"); revalidatePath("/admin/enquiries");
  redirect("/admin/enquiries?added=1");
}
export async function updateStatus(form: FormData) {
  const admin=await currentAdmin();
  if (!admin) redirect("/admin/login");
  if (!canAddEnquiry(admin)) throw new Error("Not authorised");
  const id=Number(form.get("id")), status=String(form.get("status"));
  if (!Number.isSafeInteger(id)||id<1||!["New","Contacted","Converted","Closed"].includes(status)) throw new Error("Invalid enquiry");
  const scope=enquiryScope(admin);
  if (!canConfirmAdmission(admin) && status==="Converted") throw new Error("Not authorised to confirm admissions");
  await pool.execute("UPDATE enquiries SET status=? WHERE id=? AND "+scope.sql+(canConfirmAdmission(admin)?"":" AND (status IS NULL OR status<>'Converted')"),[status,id,...scope.params]);
  revalidatePath("/admin"); revalidatePath("/admin/enquiries");
}
