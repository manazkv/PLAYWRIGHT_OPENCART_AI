import * as mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

type QueryParam = string | number | boolean | Date | null;

export async function executeQuery(sql: string, params?: QueryParam[]) {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  try {
    return await connection.execute(sql, params);
  } finally {
    await connection.end();
  }
}
