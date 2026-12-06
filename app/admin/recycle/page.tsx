import {redirect} from "next/navigation";
import {currentAdmin} from "@/lib/admin-auth";
import {canConfirmAdmission} from "@/lib/admin-permissions";
import pool from "@/lib/db";
import type {RowDataPacket} from "mysql2";
import StudioShell from "../StudioShell";
import ArchiveControl from "./ArchiveControl";
export const metadata={title:"Recycle bin",robots:{index:false,follow:false}};
export default async function Recycle(){
 const a=await currentAdmin();if(!a||!canConfirmAdmission(a))redirect("/admin");
 const [rows]=await pool.query<RowDataPacket[]>("SELECT id,CONVERT(full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci AS full_name,deleted_at,'enquiry' kind,0 blocked FROM enquiries WHERE deleted_at IS NOT NULL UNION ALL SELECT p.enquiry_id,CONVERT(p.full_name USING utf8mb4) COLLATE utf8mb4_unicode_ci,p.deleted_at,'application',e.deleted_at IS NOT NULL FROM admission_applications p JOIN enquiries e ON e.id=p.enquiry_id WHERE p.deleted_at IS NOT NULL ORDER BY deleted_at DESC");
 const [logs]=await pool.query<RowDataPacket[]>("SELECT l.*,u.full_name actor FROM admin_record_activity l LEFT JOIN admin_users u ON u.id=l.actor_id ORDER BY l.id DESC LIMIT 100");
 return <StudioShell name={a.full_name} role={a.designation||a.role} canManage={true} canManageStaff={a.role==="director"}>
 <section className="pa-hero"><div><h2>Recycle bin</h2><p>Restore archived records without losing their history.</p></div></section>
 <section className="pa-card" style={{marginTop:18}}><h2>Archived records</h2>{!rows.length&&<p>No archived records.</p>}{rows.map(r=><div key={r.kind+r.id} style={{padding:12,borderBottom:"1px solid #eee"}}><strong>{r.full_name}</strong><div>{r.kind} · Enquiry #{r.id}</div>{r.blocked?<p>Restore the enquiry first.</p>:<ArchiveControl id={r.id} kind={r.kind} restore/>}</div>)}</section>
 <section className="pa-card" style={{marginTop:18}}><h2>Archive activity</h2>{logs.map(l=><div key={l.id} style={{padding:12,borderBottom:"1px solid #eee"}}><strong>{l.actor} · {l.action} {l.record_type} #{l.enquiry_id}</strong><p>{l.reason}</p><small>{new Date(l.created_at).toLocaleString("en-IN",{timeZone:"Asia/Kolkata"})}</small></div>)}</section></StudioShell>;
}
