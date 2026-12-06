import {redirect,notFound} from "next/navigation";
import {currentAdmin} from "@/lib/admin-auth";
import {enquiryScope,canAddEnquiry,canConfirmAdmission} from "@/lib/admin-permissions";
import pool from "@/lib/db";
import type {RowDataPacket} from "mysql2";
import ArchiveControl from "../../recycle/ArchiveControl";
import StudioShell from "../../StudioShell";
import {saveApplication,confirmApplication} from "../actions";
export const metadata={title:"Admission application",robots:{index:false,follow:false}};
const field={width:"100%",padding:10,border:"1px solid #ddd",borderRadius:8};
export default async function Application({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<{saved?:string;error?:string}>}){
 const a=await currentAdmin();if(!a||!canAddEnquiry(a))redirect("/admin/login");
 const id=Number((await params).id);if(!Number.isSafeInteger(id)||id<1)notFound();
 const scope=enquiryScope(a);
 const [rows]=await pool.execute<RowDataPacket[]>("SELECT * FROM enquiries WHERE id=? AND "+scope.sql+" AND deleted_at IS NULL",[id,...scope.params]);if(!rows.length)notFound();
 const [apps]=await pool.execute<RowDataPacket[]>("SELECT * FROM admission_applications WHERE enquiry_id=?",[id]);
 const e=rows[0],app=apps[0],v=app?.deleted_at?e:app||e,p=await searchParams,locked=Boolean(app?.deleted_at)||e.status==="Converted"||e.status==="Closed"||app?.status==="Confirmed";
 if(app?.deleted_at) return <StudioShell name={a.full_name} role={a.designation||a.role} canManage={true}><p>This application is archived. Ask management to restore it.</p><a href="/admin/enquiries">Return to enquiries</a></StudioShell>;
 return <StudioShell name={a.full_name} role={a.designation||a.role} canManage={true} canManageStaff={a.role==="director"}>
 <a href="/admin/enquiries">← Enquiries</a><section className="pa-hero"><div><h2>Student admission application</h2><p>Enquiry #{id} · {app?.status||"New application"}</p></div>{app?.student_id&&<strong>{app.student_id}</strong>}</section>
 {p.saved&&<p role="status">Application saved.</p>}{p.error&&<p role="alert">Check required fields and consent.</p>}
 <form action={saveApplication} className="pa-card" style={{marginTop:18}}><input type="hidden" name="id" value={id}/><fieldset disabled={locked} style={{border:0,padding:0}}><h2>Personal and academic information</h2><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:14}}>
 {[["name","Full name","full_name",150],["mobile","Mobile","mobile",20],["email","Email","email",254],["guardian","Parent / Guardian Name","guardian_name",150],["guardian_mobile","Parent / Guardian Contact Number","guardian_mobile",20],["qualification","Qualification","qualification",150],["institution","School / college","institution",200],["programme","Programme","programme",200]].map(([key,label,col,max])=><label key={key}>{label}<input name={String(key)} defaultValue={v[String(col)]||""} maxLength={Number(max)} required={["name","mobile","programme"].includes(String(key))} type={key==="email"?"email":"text"} style={field}/></label>)}
 <label>Learning mode<select name="mode" defaultValue={app?.learning_mode||e.preferred_mode||""} required style={field}><option value="">Select mode</option><option>Online</option><option>Offline</option></select></label><label>Address<textarea name="address" defaultValue={app?.address||""} maxLength={2000} style={field}/></label></div>
 {!locked&&<><p><label><input type="checkbox" name="consent" required/> Student / guardian agrees to admission data processing.</label></p><button className="pa-btn">Save application</button></>}</fieldset></form>
 {app&&!locked&&canConfirmAdmission(a)&&<form action={confirmApplication} className="pa-card" style={{marginTop:18}}><h2>Admission confirmation</h2><input type="hidden" name="id" value={id}/><p><label><input type="checkbox" name="verified" required/> Application and payment arrangements verified according to academy policy.</label></p><button className="pa-btn">Confirm admission & generate student ID</button></form>}
 {app?.status==="Draft"&&canConfirmAdmission(a)&&<ArchiveControl id={id} kind="application"/>}
 </StudioShell>;
}
