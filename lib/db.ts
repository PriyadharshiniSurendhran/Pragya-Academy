import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_HOST && !["localhost", "127.0.0.1", "::1"].includes(process.env.DB_HOST) ? { rejectUnauthorized: true, verifyIdentity: true } : undefined,
  waitForConnections: true,
  connectionLimit: 5,
  queueLimit: 0,
});

export default pool;