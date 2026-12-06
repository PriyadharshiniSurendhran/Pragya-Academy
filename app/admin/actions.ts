"use server";
import { redirect } from "next/navigation";
import type { RowDataPacket } from "mysql2";
import pool from "@/lib/db";
import { verifyPassword, createSession, endSession } from "@/lib/admin-auth";

export async function login(form: FormData) {
  const email = String(form.get("email") || "").trim().toLowerCase();
  const password = String(form.get("password") || "");
  if (!email || email.length > 254 || !password || password.length > 256) redirect("/admin/login?error=1");
  const [rows] = await pool.execute<RowDataPacket[]>("SELECT id,password_hash FROM admin_users WHERE email=? AND is_active=1 LIMIT 1",[email]);
  const user = rows[0];
  const valid = await verifyPassword(password,user?.password_hash || "0".repeat(32)+":"+"0".repeat(128));
  if (!user || !valid) redirect("/admin/login?error=1");
  await endSession();
  await createSession(user.id);
  redirect("/admin");
}
export async function logout() {
  await endSession();
  redirect("/admin/login");
}
