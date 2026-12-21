"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { defaultSite } from "./content";
import type { SiteData } from "./types";
import { withDefaults } from "./siteData";
import { CONTENT_ID, supabaseEnabled } from "./supabase/config";

export type SyncStatus = "local" | "loading" | "idle" | "saving" | "saved" | "error" | "denied";

// Keeps the admin's working copy and the Supabase database in step.
// - pull(): after sign-in, loads the published content into the editor (or seeds it the first time).
// - queue(): called on every edit; saves to the server shortly after the owner stops typing.
export function useAdminSync(setWorking: (d: SiteData) => void) {
  const [status, setStatus] = useState<SyncStatus>(supabaseEnabled ? "loading" : "local");
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const latest = useRef<SiteData | null>(null);

  const upsert = async (data: SiteData) => {
    const { getSupabase } = await import("./supabase/client");
    const sb = await getSupabase();
    const { error } = await sb
      .from("site_content")
      .upsert({ id: CONTENT_ID, data, updated_at: new Date().toISOString() });
    if (error) throw error;
  };

  const push = useCallback(async () => {
    const data = latest.current;
    if (!data) return;
    latest.current = null;
    try {
      await upsert(data);
      setStatus((s) => (latest.current ? s : "saved"));
      setMessage("");
    } catch (e) {
      const m = e instanceof Error ? e.message : String(e);
      setStatus(/row-level security|permission|42501/i.test(m) ? "denied" : "error");
      setMessage(m);
    }
  }, []);

  const queue = useCallback(
    (next: SiteData) => {
      if (!supabaseEnabled) return;
      latest.current = next;
      setStatus("saving");
      clearTimeout(timer.current);
      timer.current = setTimeout(push, 1200);
    },
    [push]
  );

  // Never leave with an unsaved edit still waiting.
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (latest.current) e.preventDefault();
    };
    addEventListener("beforeunload", warn);
    return () => removeEventListener("beforeunload", warn);
  }, []);

  const pull = useCallback(async () => {
    setStatus("loading");
    try {
      const { getSupabase } = await import("./supabase/client");
      const sb = await getSupabase();
      // The admins table is readable only by admins, so an empty answer means this login is not allowed to edit.
      const admin = await sb.from("admins").select("email").limit(1);
      if (admin.error) throw admin.error;
      if (!admin.data?.length) {
        setStatus("denied");
        return;
      }
      const { data, error } = await sb
        .from("site_content")
        .select("data")
        .eq("id", CONTENT_ID)
        .maybeSingle();
      if (error) throw error;
      if (data?.data) {
        setWorking(withDefaults(data.data));
      } else {
        // First connection: start the live site from the default content.
        setWorking(defaultSite);
        await upsert(defaultSite);
      }
      setStatus("saved");
    } catch (e) {
      setStatus("error");
      setMessage(e instanceof Error ? e.message : String(e));
    }
  }, [setWorking]);

  return { status, message, pull, queue };
}
