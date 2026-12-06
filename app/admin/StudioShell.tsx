"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { logout } from "./actions";
import "./studio.css";
export default function StudioShell({children,name,role,canManage,canManageStaff=false}:{children:ReactNode;name:string;role:string;canManage:boolean;canManageStaff?:boolean}){
 const [collapsed,setCollapsed]=useState(false);const path=usePathname();
 return <section className="pa-studio"><div className={"pa-shell"+(collapsed?" pa-collapsed":"")}><aside className="pa-side">
 <Image className="pa-logo" src="/logos/pragya-logo.jpg" alt="Pragya Academy" width={1536} height={711}/>
 <button type="button" aria-expanded={!collapsed} aria-label="Toggle navigation" onClick={()=>setCollapsed(v=>!v)} className="pa-btn">☰</button>
 <nav className="pa-nav" aria-label="Admin navigation"><small>WORKSPACE</small><Link href="/admin" aria-current={path==="/admin"?"page":undefined}>Overview</Link>{canManage&&<Link href="/admin/enquiries" aria-current={path==="/admin/enquiries"?"page":undefined}>Enquiries</Link>}{canManageStaff&&<Link href="/admin/staff" aria-current={path==="/admin/staff"?"page":undefined}>Staff management</Link>}{canManage&&<Link href="/admin/followups" aria-current={path==="/admin/followups"?"page":undefined}>Follow-ups</Link>}{(canManageStaff||["co_director","manager","Co-Director","Co Director","Manager"].includes(role))&&<Link href="/admin/students" aria-current={path==="/admin/students"?"page":undefined}>Students</Link>}<Link href="/admin/courses" aria-current={path==="/admin/courses"?"page":undefined}>Courses</Link><Link href="/admin/batches" aria-current={path==="/admin/batches"?"page":undefined}>Batches</Link>{(canManageStaff||["co_director","manager","Co-Director","Co Director","Manager"].includes(role))&&<Link href="/admin/fees" aria-current={path==="/admin/fees"?"page":undefined}>Fees</Link>}<Link href="/admin/events" aria-current={path==="/admin/events"?"page":undefined}>Events</Link><small>COMING SOON</small>{["Gallery","Settings"].map(x=><span key={x}>{x}</span>)}</nav>
 <Link href="/" className="pa-muted">Public website ↗</Link></aside><main className="pa-main"><header className="pa-top"><div><div className="pa-muted">PRAGYA / ADMIN STUDIO</div><h1>{path==="/admin/events"?"Events management":path==="/admin/fees"?"Fee management":path==="/admin/batches"?"Batch management":path==="/admin/students"?"Student management":path==="/admin/courses"?"Course management":path==="/admin"?"Overview":path==="/admin/staff"?"Staff management":path==="/admin/followups"?"Follow-up management":path.startsWith("/admin/admissions/")?"Admission application":"Enquiry management"}</h1></div><div><strong>{name}</strong><div className="pa-muted">{role}</div></div><form action={logout}><button className="pa-btn">Sign out</button></form></header>{children}</main></div></section>
}
