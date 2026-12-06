import type { PoolConnection } from "mysql2/promise";
export async function audit(conn:PoolConnection,actor:number,action:string,target:number){
 await conn.execute("INSERT INTO admin_activity_logs (actor_id,action,target_user_id) VALUES (?,?,?)",[actor,action,target]);
}
