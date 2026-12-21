// Supabase is optional. With no keys in .env.local the site runs in local test mode (browser storage).
export const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "");
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
export const supabaseEnabled = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const CONTENT_ID = "main"; // the single row in site_content that holds the whole website
export const MEDIA_BUCKET = "site-media"; // Supabase Storage bucket for photos and videos
