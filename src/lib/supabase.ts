import { createClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Supabase client boundary.
 * Only uses public anonymous environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY).
 * Never store service_role keys or OpenAI API keys in frontend code.
 *
 * When environment variables are not provided, ECHO runs cleanly in local prototype mode
 * so every UI flow can be explored without backend setup.
 */
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;
