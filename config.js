// ============================================================
//  e-Purohita — Supabase connection (shared by every page)
//
//  Fill in the two values below from your Supabase project:
//    Supabase dashboard → Project Settings → API
//      • Project URL                 →  SUPABASE_URL
//      • Project API keys → anon public  →  SUPABASE_ANON_KEY
//
//  The "anon public" key is DESIGNED to live in front-end code.
//  Your data is protected by the Row-Level Security policies you
//  created, not by keeping this key secret. (Never put the
//  "service_role" key here — that one bypasses RLS.)
// ============================================================

const SUPABASE_URL = "https://eywohhafzrbjwyxuhgsk.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV5d29oaGFmenJiand5eHVoZ3NrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyMDY2MzIsImV4cCI6MjA5OTc4MjYzMn0.mxiwFVcKJCSkU4NuqPevj1F-rGhr1tzleqmvn9HORww";

// Creates the client the pages use. `supabase` is the library
// loaded from the CDN; `db` is our connection to your project.
const db = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
