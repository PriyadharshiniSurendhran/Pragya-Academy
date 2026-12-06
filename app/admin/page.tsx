import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Studio Preview",
  robots: { index: false, follow: false },
};

export default function AdminPreview() {
  return (
    <section style={{position:"fixed", inset:0, zIndex:2147483647, overflow:"auto", background:"#f7f5f3", color:"#252027", fontFamily:"Arial, sans-serif"}}>
      <div style={{display:"flex", flexWrap:"wrap", minHeight:"100vh"}}>
        <aside style={{background:"#731334", color:"white", padding:28, flex:"1 1 220px", maxWidth:280}}>
          <p style={{color:"#e9c779", letterSpacing:2, fontSize:12}}>PRAGYA ACADEMY</p>
          <h2 style={{color:"white", fontSize:25}}>Admin Studio</h2>
          <p style={{fontSize:13, color:"#f2dce4"}}>Management workspace</p>
          <nav aria-label="Planned modules" style={{display:"grid", gap:18, marginTop:40}}>
            {["Overview","Enquiries","Follow-ups","Programmes","Events","Gallery","Settings"].map((name,i)=><span key={name} style={{padding:12,borderRadius:8,background:i===0?"#94264a":"transparent"}}>{name}</span>)}
          </nav>
        </aside>
        <main style={{flex:"5 1 320px", padding:"clamp(20px,4vw,56px)"}}>
          <p style={{color:"#731334",fontWeight:700,fontSize:13}}>ADMIN STUDIO / DEVELOPMENT PREVIEW</p>
          <h1 style={{fontSize:32, margin:"16px 0"}}>Welcome to Pragya Admin Studio</h1>
          <p>This preview is not connected to the database. Authentication and management actions are not enabled.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:16,margin:"32px 0"}}>
            {["Total enquiries","New enquiries","Contacted","Converted"].map(label=><div key={label} style={{background:"white",border:"1px solid #e6dfe2",borderTop:"3px solid #b58a39",borderRadius:12,padding:22}}><p>{label}</p><strong style={{fontSize:32,color:"#731334"}}>—</strong></div>)}
          </div>
          <section style={{background:"white",border:"1px solid #e6dfe2",borderRadius:12,padding:24}}>
            <h2 style={{fontSize:22}}>Enquiry management</h2>
            <p>Search, status updates and follow-up history will be available after secure authentication is configured.</p>
          </section>
          <p style={{marginTop:24}}><a href="/" style={{color:"#731334"}}>Return to public website</a></p>
        </main>
      </div>
    </section>
  );
}
