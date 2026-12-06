import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin-auth";
import pool from "@/lib/db";
import type { RowDataPacket } from "mysql2";
import StudioShell from "../StudioShell";
import { createStaff,toggleStaff } from "./actions";
export const metadata={title:"Staff management",robots:{index:false,follow:false}};
const field={width:"100%",padding:10,border:"1px solid #ddd",borderRadius:8};
export default async function Staff({searchParams}:{searchParams:Promise<{added?:string;error?:string}>}){
 const actor=await currentAdmin();if(!actor)redirect("/admin/login");if(actor.role!=="director")redirect("/admin");
 const p=await searchParams;
 const [rows]=await pool.query<RowDataPacket[]>("SELECT u.id,u.full_name,u.email,u.role,u.designation,u.department,u.is_active,u.reports_to,m.full_name manager_name FROM admin_users u LEFT JOIN admin_users m ON m.id=u.reports_to ORDER BY u.id");
 const tree=(parent:number|null,seen:number[]=[]):React.ReactNode=>rows.filter(r=>r.reports_to===parent&&!seen.includes(r.id)).map(r=><div key={r.id} style={{margin:"10px 0 10px 12px",paddingLeft:14,borderLeft:"2px solid #b58a39"}}><strong>{r.full_name}</strong><div className="pa-muted">{r.designation||r.role} · {r.department||"Unassigned"} · {r.is_active?"Active":"Inactive"}</div>{tree(r.id,[...seen,r.id])}</div>);
 return <StudioShell name={actor.full_name} role={actor.designation||actor.role} canManage={true} canManageStaff={true}>
 <section className="pa-hero"><div><h2>People & organisation</h2><p>Manage employee accounts and reporting relationships.</p></div><a href="#new-staff" className="pa-btn">+ Add employee</a></section>
 <div className="pa-metrics">{[["Total employees",rows.length],["Active accounts",rows.filter(r=>r.is_active).length],["Departments",new Set(rows.map(r=>r.department).filter(Boolean)).size]].map(([label,n])=><div className="pa-card" key={label}><span className="pa-muted">{label}</span><strong>{n}</strong></div>)}</div>
 {p.added&&<p role="status">Employee account created.</p>}{p.error&&<p role="alert">{p.error==="duplicate"?"Email already exists.":p.error==="reporting"?"Choose an active reporting manager appropriate for the role.":"Check all fields and password length."}</p>}
 <details id="new-staff" className="pa-card" open><summary style={{fontWeight:700,color:"#731334"}}>Create employee account</summary><form action={createStaff} style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:14,marginTop:18}}>
 {["name","email","designation","department"].map(k=><label key={k}>{k==="name"?"Full name":k[0].toUpperCase()+k.slice(1)}<input name={k} type={k==="email"?"email":"text"} required maxLength={k==="email"?254:k==="name"?150:100} style={field}/></label>)}
 <label>Access role<select name="role" required style={field}>{["co_director","manager","agm","staff","faculty"].map(r=><option key={r} value={r}>{r.replace("_"," ")}</option>)}</select></label>
 <label>Reports to<select name="reports_to" required style={field}>{rows.filter(r=>r.is_active&&["director","co_director","manager","agm"].includes(r.role)).map(r=><option key={r.id} value={r.id}>{r.full_name} — {r.designation||r.role}</option>)}</select></label>
 <label>Initial password<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required style={field}/></label><div><p className="pa-muted">Minimum 12 characters. Share privately with the employee.</p><button className="pa-btn">Create account</button></div></form></details>
 <div className="pa-card" style={{marginTop:18}}><h2>Reporting hierarchy</h2>{tree(null)}</div>
 <div className="pa-card" style={{marginTop:18,overflowX:"auto"}}><h2>Employee directory</h2><table style={{width:"100%",textAlign:"left",borderCollapse:"collapse"}}><thead><tr>{["Employee","Department","Reports to","Status","Action"].map(s=><th key={s} style={{padding:12}}>{s}</th>)}</tr></thead><tbody>{rows.map(r=><tr key={r.id} style={{borderTop:"1px solid #eee"}}><td style={{padding:12}}><strong>{r.full_name}</strong><div className="pa-muted">{r.email}</div><div>{r.designation||r.role}</div></td><td>{r.department}</td><td>{r.manager_name||"—"}</td><td>{r.is_active?"Active":"Inactive"}</td><td>{r.role!=="director"&&<form action={toggleStaff}><input type="hidden" name="id" value={r.id}/><input type="hidden" name="active" value={r.is_active?0:1}/><button className="pa-btn">{r.is_active?"Deactivate":"Activate"}</button></form>}</td></tr>)}</tbody></table></div>
 </StudioShell>;
}
