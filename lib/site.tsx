"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { defaultSite } from "./content";
import type { SiteData } from "./types";
import { useStore } from "./store";
import { withDefaults } from "./siteData";
import { supabaseEnabled } from "./supabase/config";

export { withDefaults };
export const SITE_KEY = "site6";

// The published content, read on the server and handed to every page (empty in local test mode).
const PublishedSite = createContext<Partial<SiteData> | null>(null);
export function SiteProvider({
  initial,
  children,
}: {
  initial: Partial<SiteData> | null;
  children: React.ReactNode;
}) {
  return <PublishedSite.Provider value={initial}>{children}</PublishedSite.Provider>;
}

// Every public component reads through this hook.
// - Local test mode: the working copy in this browser.
// - With Supabase: visitors see the published content; the admin preview (an iframe) shows the working copy
//   so edits appear as they are typed, before they are saved to the server.
export function useSite(): SiteData {
  const published = useContext(PublishedSite);
  const [embedded, setEmbedded] = useState(false);
  const [working] = useStore<SiteData>(SITE_KEY, defaultSite);
  useEffect(() => setEmbedded(window.self !== window.top), []);
  if (supabaseEnabled && !embedded) return withDefaults(published);
  return withDefaults(working);
}
