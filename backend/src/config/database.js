import mysql from 'mysql2/promise';
import 'dotenv/config';

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'restaurante_db',
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 5000
});

export async function verificarConexion() {
  const conexion = await pool.getConnection();
  try { await conexion.ping(); }
  finally { conexion.release(); }
}

export async function cerrarPool() { await pool.end(); }

export default pool;
