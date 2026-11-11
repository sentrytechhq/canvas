import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

async function checkSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;

  if (!url || !key) {
    throw new Error('Set SUPABASE_URL and SUPABASE_SECRET_KEY in api/.env');
  }

  const supabase = createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });

  const { data, error } = await supabase.storage.listBuckets();
  if (error) throw error;

  console.log('Supabase Storage connected');
  console.table(data.map((bucket) => ({
    name: bucket.name,
    public: bucket.public,
  })));
}

void checkSupabase().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});