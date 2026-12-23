
// WASSLA — Supabase Client

const SUPABASE_URL =
    "https://sxcfhppnolepbswwbfbi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "PASTE_YOUR_SUPABASE_PUBLISHABLE_KEY_HERE";

if (!window.supabase) {
    throw new Error("Supabase SDK failed to load.");
}

window.wasslaSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
