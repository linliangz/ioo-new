import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Browser-safe Supabase wiring.
// Anon/publishable key is intentionally embeddable in the frontend bundle;
// RLS on the Supabase project enforces access. SERVICE_ROLE is never used here.
const FALLBACK_URL = "https://xgumgkrltuxawqjvhyeg.supabase.co";
const FALLBACK_ANON =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhndW1na3JsdHV4YXdxanZoeWVnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1MTAxNzgsImV4cCI6MjA5MzA4NjE3OH0.kRFfPmXlifDoKkp4guksAZGgN6EStSsTwgZLVHUO8jQ";

function clean(v: string | undefined, fallback: string): string {
  if (!v || v === "undefined" || v.includes("your-project") || v === "your-anon-key") {
    return fallback;
  }
  return v;
}

const url = clean(import.meta.env.VITE_SUPABASE_URL as string | undefined, FALLBACK_URL);
const anon = clean(import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined, FALLBACK_ANON);

export const supabaseEnabled = Boolean(url && anon);

export const supabase: SupabaseClient | null = supabaseEnabled
  ? createClient(url, anon, { auth: { persistSession: false } })
  : null;
