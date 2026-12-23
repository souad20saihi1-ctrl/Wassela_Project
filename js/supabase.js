
// WASSLA — Supabase Client

const SUPABASE_URL =
    "https://sxcfhppnolepbswwbfbi.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_pRDZHSidz8hwGHLYkjpK3g_sjaxKSRc";

if (!window.supabase) {
    throw new Error("Supabase SDK failed to load.");
}

window.wasslaSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
