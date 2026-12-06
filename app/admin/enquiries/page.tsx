import ArchiveControl from "../recycle/ArchiveControl";
import StudioShell from "../StudioShell";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin-auth";
import pool from "@/lib/db";
import { canAddEnquiry, canConfirmAdmission, enquiryScope } from "@/lib/admin-permissions";
import type { RowDataPacket } from "mysql2";
import { addEnquiry, updateStatus, updatePriority } from "./actions";
export const metadata={title:"Enquiries",robots:{index:false,follow:false}};
const priorities=["Unassessed","Hot","Warm","Cold"];
const priorityColors:Record<string,string>={Hot:"#b91c1c",Warm:"#a16207",Cold:"#1d4ed8",Unassessed:"#64748b"};
const statuses=["New","Contacted","Converted","Closed"];
const sources=["Website","Walk-in","Phone call","WhatsApp","Instagram","Facebook","Outreach","Referral","Other"];
const field={padding:10,border:"1px solid #ccc",borderRadius:6,width:"100%"};
const btn={background:"#731334",color:"white",padding:10,borderRadius:6};
export default async function Enquiries({searchParams}:{searchParams:Promise<{q?:string;status?:string;source?:string;added?:string;error?:string;add?:string;priority?:string}>}) {
 const admin=await currentAdmin();
 if(!admin) redirect("/admin/login");
 if(!canAddEnquiry(admin)) redirect("/admin");
 const p=await searchParams;
 const q=typeof p.q==="string"?p.q.slice(0,150):"";
 const status=statuses.includes(p.status||"")?p.status:"";
 const source=sources.includes(p.source||"")?p.source:"";
 const scope=enquiryScope(admin); const clauses:string[]=[scope.sql,"deleted_at IS NULL"]; const args:(string|number)[]=[...scope.params];
 if(priorities.includes(p.priority||"")){clauses.push("priority=?");args.push(p.priority!);}
 if(q){clauses.push("(full_name LIKE ? OR mobile LIKE ? OR programme LIKE ?)");args.push(...Array(3).fill("%"+q+"%"));}
 if(status){clauses.push("status=?");args.push(status);}
 if(source){clauses.push("source=?");args.push(source);}
 const [rows]=await pool.execute<RowDataPacket[]>("SELECT id,full_name,mobile,email,programme,message,source,status,priority,created_at FROM enquiries"+(clauses.length?" WHERE "+clauses.join(" AND "):"")+" ORDER BY id DESC LIMIT 200",args);
 return <StudioShell canManageStaff={admin.role==="director"} name={admin.full_name} role={admin.designation||admin.role} canManage={canAddEnquiry(admin)}>
 {canConfirmAdmission(admin)&&<a className="pa-btn" href="/admin/recycle">Recycle bin</a>}<p className="pa-muted">Manage website and direct enquiries in one place.</p>
 {p.added&&<p role="status">Enquiry added successfully.</p>}{p.error&&<p role="alert">Check the required fields and consent.</p>}
 <details open={p.add==="1"||p.error==="1"} style={{background:"white",padding:20,borderRadius:10,marginBottom:20}}><summary style={{color:"#731334",fontWeight:700,cursor:"pointer"}}>+ Add Enquiry</summary>
 <form action={addEnquiry} style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12,marginTop:16}}>
 { [["full_name","Full name",150],["mobile","Mobile number",20],["email","Email",254],["programme","Interested programme",200],["qualification","Qualification",150],["institution","School / College",200]].map(([name,label,max])=><label key={name}>{label}<input style={field} name={String(name)} maxLength={Number(max)} required={name==="full_name"||name==="mobile"} type={name==="email"?"email":name==="mobile"?"tel":"text"}/></label>)}
 <label>Source<select name="source" style={field}>{sources.slice(1).map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Learning mode<select name="preferred_mode" style={field}>{["Undecided","Online","Offline"].map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Priority<select name="priority" style={field}>{priorities.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Remarks<textarea name="message" maxLength={4000} style={field}/></label>
 <label><input type="checkbox" name="consent" required/> Enquirer agreed to collection and follow-up.</label><button style={btn}>Save enquiry</button></form></details>
 <form method="get" style={{display:"flex",flexWrap:"wrap",gap:10,marginBottom:16}}><input name="q" defaultValue={q} placeholder="Search name, mobile or programme" style={{...field,width:280}}/><select name="status" defaultValue={status} style={{...field,width:150}}><option value="">All statuses</option>{statuses.map(s=><option key={s}>{s}</option>)}</select><select name="source" defaultValue={source} style={{...field,width:150}}><option value="">All sources</option>{sources.map(s=><option key={s}>{s}</option>)}</select><select name="priority" defaultValue={p.priority||""} style={{...field,width:150}}><option value="">All priorities</option>{priorities.map(s=><option key={s}>{s}</option>)}</select><button style={btn}>Filter</button><a href="/admin/enquiries">Clear</a></form>
 <p>Showing {rows.length} enquiries (latest 200 maximum)</p>
 <div style={{overflowX:"auto",background:"white",borderRadius:10}}><table style={{width:"100%",borderCollapse:"collapse",textAlign:"left"}}><thead><tr>{["ID","Name / Contact","Programme / Remarks","Source","Date","Priority","Status"].map(s=><th key={s} style={{padding:12,background:"#f0e5e9"}}>{s}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.id} style={{borderBottom:"1px solid #eee"}}><td style={{padding:12}}>{r.id}</td><td style={{padding:12}}><strong>{r.full_name}</strong><div>{r.mobile}</div><div>{r.email}</div></td><td style={{padding:12}}>{r.programme}<div style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",maxWidth:320}}>{r.message}</div></td><td style={{padding:12}}>{r.source}</td><td style={{padding:12}}>{r.created_at?new Date(r.created_at).toLocaleDateString("en-IN",{timeZone:"Asia/Kolkata"}):"—"}</td><td style={{padding:12}}><strong style={{color:priorityColors[r.priority]||priorityColors.Unassessed}}>{r.priority}</strong>{r.status!=="Converted"&&<form action={updatePriority}><input type="hidden" name="id" value={r.id}/><select name="priority" aria-label="Enquiry priority" defaultValue={r.priority} style={field}>{priorities.map(s=><option key={s}>{s}</option>)}</select><button style={btn}>Update</button></form>}</td><td style={{padding:12}}>{r.status==="Converted" ? "Converted" : <form action={updateStatus} style={{display:"flex",gap:6}}><input type="hidden" name="id" value={r.id}/><select name="status" defaultValue={r.status||"New"} style={field}>{statuses.filter(s=>s!=="Converted").map(s=><option key={s}>{s}</option>)}</select><button style={btn}>Save</button></form>}{r.status!=="Closed"&&<a className="pa-btn" style={{marginTop:8}} href={"/admin/admissions/"+r.id}>{r.status==="Converted"?"View application":"Proceed to admission"}</a>}{canConfirmAdmission(admin)&&r.status!=="Converted"&&<ArchiveControl id={r.id} kind="enquiry"/>}</td></tr>)}</tbody></table></div>
 </StudioShell>;
}
