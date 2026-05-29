import { createClient } from "@supabase/supabase-js";

// Retrieve custom Supabase environment variables
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.log("ℹ️ Supabase credentials not found. App running in robust Offline/Local mode utilizing LocalStorage.");
}

// Create the Supabase instance or fallback silently to null
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;
