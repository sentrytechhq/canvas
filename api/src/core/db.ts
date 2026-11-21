import { Pool, type PoolClient } from "pg";
import { readFileSync } from "node:fs";
import { measure } from './timing';
export function createPool(): Pool {
  const inlineCa = process.env.DATABASE_CA_CERT?.trim();
  const caPath = process.env.DATABASE_CA_PATH?.trim();
  if (!process.env.DATABASE_URL || (!inlineCa && !caPath))
    throw new Error("Database connection and CA configuration required.");
  return new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      // Hosted environments can supply PEM directly; local development can use a file.
      ca: inlineCa ? inlineCa.replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n') : readFileSync(caPath!, "utf8"),
      rejectUnauthorized: true,
    },
    max: 10,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000,
    statement_timeout: 15000,
    application_name: "canvas-api",
  });
}
export async function transaction<T>(
  pool: Pool,
  work: (client: PoolClient) => Promise<T>,
): Promise<T> {
  const client = await measure('dbWaitMs', () => pool.connect());
  return measure('transactionMs', async () => {
  try {
    await client.query("BEGIN");
    await client.query("SET LOCAL statement_timeout='15s'");
    const result = await work(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
  });
}
