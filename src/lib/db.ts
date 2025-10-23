import { Pool, Query, QueryResultRow } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

export async function query<T extends QueryResultRow>(text: string, params?: any[])  {
  const result = await pool.query<T>(text, params);
  return result;
}