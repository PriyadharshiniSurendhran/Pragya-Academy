import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin-auth";
import StudioShell from "./StudioShell";
import Link from "next/link";
import pool from "@/lib/db";
import { canAddEnquiry, enquiryScope } from "@/lib/admin-permissions";
import type { RowDataPacket } from "mysql2";

export const metadata: Metadata = {
  title: "Admin Studio",
  robots: { index: false, follow: false },
};

export default async function AdminPreview() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  const canManage = canAddEnquiry(admin);
  let counts: RowDataPacket | undefined;
  if (canManage) {
    const scope=enquiryScope(admin);
    const [rows] = await pool.execute<RowDataPacket[]>("SELECT COUNT(*) total, SUM(status='New') fresh, SUM(status='Contacted') contacted, SUM(status='Converted') converted FROM enquiries WHERE "+scope.sql+" AND deleted_at IS NULL",scope.params);
    counts = rows[0];
  }
  const total=Number(counts?.total||0);
  const metrics=[["Total enquiries","total",""],["New enquiries","fresh","New"],["Contacted","contacted","Contacted"],["Converted","converted","Converted"]];
  return <StudioShell canManageStaff={admin.role==="director"} name={admin.full_name} role={admin.designation||admin.role} canManage={canManage}>
  <section className="pa-hero"><div><h2>Welcome, {admin.full_name}</h2><p>Your academy workspace at a glance.</p></div>{canManage&&<Link className="pa-btn" href="/admin/enquiries?add=1">+ Add enquiry</Link>}</section>
  {canManage&&<><div className="pa-metrics">{metrics.map(([label,key,status])=><Link key={key} className="pa-card" href={"/admin/enquiries"+(status?"?status="+status:"")}><span className="pa-muted">{label}</span><strong>{Number(counts?.[key]||0)}</strong><span className="pa-muted">View enquiries →</span></Link>)}</div>
  <div className="pa-panels"><section className="pa-card"><h2>Enquiry pipeline</h2>{[...metrics.slice(1),["Closed / other","other","Closed"]].map(([label,key,status])=>{const n=key==="other"?Math.max(0,total-Number(counts?.fresh||0)-Number(counts?.contacted||0)-Number(counts?.converted||0)):Number(counts?.[key]||0);return <div key={key}><Link href={"/admin/enquiries?status="+status}>{label} · {n}</Link><div className="pa-bar"><i style={{width:(total?100*n/total:0)+"%"}}/></div></div>})}</section><section className="pa-card"><h2>Quick actions</h2><p><Link className="pa-btn" href="/admin/enquiries?add=1">+ Add direct enquiry</Link></p><p><Link href="/admin/enquiries?status=New">Review new enquiries →</Link></p><p><Link href="/admin/enquiries?source=Website">Website enquiries →</Link></p><hr/><p className="pa-muted">Conversion rate</p><strong style={{fontSize:30,color:"#731334"}}>{total?(100*Number(counts?.converted||0)/total).toFixed(1):"0"}%</strong></section></div></>}
  </StudioShell>;
}
