import 'dotenv/config';
import { readFileSync } from 'node:fs';
import { Pool } from 'pg';

async function checkDatabase() {
  const connectionString = process.env.DATABASE_URL;
  const certificatePath = process.env.DATABASE_CA_PATH;

  if (!connectionString || !certificatePath) {
    throw new Error('Set DATABASE_URL and DATABASE_CA_PATH in api/.env');
  }

  const pool = new Pool({
    connectionString,
    ssl: {
      ca: readFileSync(certificatePath, 'utf8'),
      rejectUnauthorized: true,
    },
    max: 1,
    connectionTimeoutMillis: 5000,
  });

  try {
    await pool.query('SELECT 1');
    console.log('Supabase database connected');
  } finally {
    await pool.end();
  }
}

void checkDatabase().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});