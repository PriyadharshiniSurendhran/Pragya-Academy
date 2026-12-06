import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin-auth";
import { login } from "../actions";
export const metadata = { title:"Admin Login",robots:{index:false,follow:false} };
export default async function Login({searchParams}:{searchParams:Promise<{error?:string}>}) {
  if (await currentAdmin()) redirect("/admin");
  const {error} = await searchParams;
  return <section style={{position:"fixed",inset:0,zIndex:2147483647,background:"#f7f5f3",display:"grid",placeItems:"center",overflow:"auto",padding:20,color:"#252027"}}>
    <form action={login} style={{background:"white",padding:36,borderRadius:16,width:"100%",maxWidth:420,borderTop:"5px solid #731334",boxShadow:"0 8px 32px #0001",display:"grid",gap:16}}>
      <strong style={{color:"#731334",letterSpacing:2}}>PRAGYA ACADEMY</strong>
      <h1 style={{fontSize:28}}>Admin Studio</h1><p>Sign in to your management workspace.</p>
      {error && <p role="alert" style={{color:"#a11935"}}>Invalid email or password.</p>}
      <label>Email<input name="email" type="email" autoComplete="username" required maxLength={254} style={{display:"block",width:"100%",padding:12,border:"1px solid #ccc",borderRadius:6}}/></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" required maxLength={256} style={{display:"block",width:"100%",padding:12,border:"1px solid #ccc",borderRadius:6}}/></label>
      <button style={{background:"#731334",color:"white",padding:14,borderRadius:8}}>Sign in</button>
      <a href="/">Return to website</a>
    </form>
  </section>;
}
