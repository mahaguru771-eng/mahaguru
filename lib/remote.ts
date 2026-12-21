import type { SiteData } from "./types";
import { CONTENT_ID, SUPABASE_ANON_KEY, SUPABASE_URL, supabaseEnabled } from "./supabase/config";

// Server-side read of the published website content. Visitors get it in the first HTML (good for search engines,
// and no flash of default content). Not cached, so an edit is live for the next visitor straight away.
export async function fetchRemoteSite(): Promise<Partial<SiteData> | null> {
  if (!supabaseEnabled) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/site_content?id=eq.${CONTENT_ID}&select=data`,
      {
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
        cache: "no-store",
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    return rows[0]?.data ?? null;
  } catch {
    return null;
  }
}
