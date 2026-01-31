const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL?.trim();
const anonKey = process.env.SUPABASE_ANON_KEY?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

if (!supabaseUrl) {
  throw new Error(
    'SUPABASE_URL is required. Add it to backend/.env (get it from Supabase Dashboard → Settings → API).'
  );
}
if (!anonKey) {
  throw new Error(
    'SUPABASE_ANON_KEY is required. Add it to backend/.env (Supabase Dashboard → Settings → API).'
  );
}
if (!serviceRoleKey) {
  throw new Error(
    'SUPABASE_SERVICE_ROLE_KEY is required. Add it to backend/.env (Supabase Dashboard → Settings → API).'
  );
}

// Initialize Supabase client
const supabase = createClient(supabaseUrl, anonKey);

// Initialize Supabase admin client (for server-side operations)
const supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);

module.exports = {
  supabase,
  supabaseAdmin
};