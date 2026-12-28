import { createBrowserClient } from '@supabase/ssr';

// Lê as chaves do arquivo .env.local
export function criarSupabase() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}
