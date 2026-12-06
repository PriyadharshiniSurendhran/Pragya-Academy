import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { RowDataPacket } from "mysql2";
import pool from "./db";

export const cookieName = "pragya_admin_session";
const digest = (token: string) => createHash("sha256").update(token).digest("hex");
export async function verifyPassword(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!/^[a-f0-9]{32}$/.test(salt || "") || !/^[a-f0-9]{128}$/.test(hash || "")) return false;
  const derived = await new Promise<Buffer>((resolve, reject) => scrypt(password, salt, 64, (err, key) => err ? reject(err) : resolve(key)));
  return timingSafeEqual(derived, Buffer.from(hash, "hex"));
}
interface Admin extends RowDataPacket { id: number; full_name: string; email: string; role: string; reports_to: number | null; department: string | null; designation: string | null; }
export async function currentAdmin() {
  const token = (await cookies()).get(cookieName)?.value;
  if (!token || !/^[a-f0-9]{64}$/.test(token)) return null;
  const [rows] = await pool.execute<Admin[]>("SELECT u.id,u.full_name,u.email,u.role,u.reports_to,u.department,u.designation FROM admin_sessions s JOIN admin_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>UTC_TIMESTAMP() AND u.is_active=1 LIMIT 1", [digest(token)]);
  return rows[0] || null;
}
export async function createSession(userId: number) {
  const token = randomBytes(32).toString("hex");
  await pool.execute("INSERT INTO admin_sessions (user_id,token_hash,expires_at) VALUES (?,?,DATE_ADD(UTC_TIMESTAMP(),INTERVAL 8 HOUR))", [userId,digest(token)]);
  (await cookies()).set(cookieName,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/admin",maxAge:28800});
}
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookieName)?.value;
  if (token) await pool.execute("DELETE FROM admin_sessions WHERE token_hash=?", [digest(token)]);
  jar.set(cookieName,"",{path:"/admin",maxAge:0,httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict"});
}
