import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const sql = process.argv.slice(2).join(' ');
if (!sql) {
  console.log('วิธีใช้: node q.js "SELECT * FROM Store_Settings"');
  process.exit(0);
}

const conn = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'defaultdb',
  port: Number(process.env.DB_PORT) || 3306,
  ssl: { rejectUnauthorized: false },
  connectTimeout: 20000,
});

const [rows] = await conn.query(sql);
console.table(rows);
await conn.end();