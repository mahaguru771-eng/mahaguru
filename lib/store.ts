"use client";
import { useEffect, useState } from "react";
import { SUPABASE_ANON_KEY, SUPABASE_URL, supabaseEnabled } from "./supabase/config";
// Browser storage: the whole site in local test mode, and the admin's working copy (live preview) when Supabase is on.
export function useStore<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem("mg:" + key);
        if (raw) setValue(JSON.parse(raw));
      } catch {}
    };
    read();
    // The admin preview is an iframe of this same site; the browser fires "storage" there whenever the admin saves.
    const on = (e: StorageEvent) => {
      if (e.key === "mg:" + key) read();
    };
    addEventListener("storage", on);
    return () => removeEventListener("storage", on);
  }, [key]);
  const save = (next: T) => {
    setValue(next);
    try {
      localStorage.setItem("mg:" + key, JSON.stringify(next));
    } catch (e) {
      alert("Browser storage is full. Use smaller photos or paste image URLs instead.");
    }
  };
  return [value, save] as const;
}
// Where a submitted form goes:
// - Supabase configured: saved to the "submissions" table (the admin Messages tab reads it).
// - Formspree ID configured: also emailed to the owner.
// - Neither: kept in this browser so testing still works.
export async function sendForm(kind: string, data: Record<string, string>) {
  const formspree = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  const jobs: Promise<boolean>[] = [];

  if (supabaseEnabled) {
    jobs.push(
      fetch(`${SUPABASE_URL}/rest/v1/submissions`, {
        method: "POST",
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ kind, data }),
      }).then((r) => r.ok)
    );
  }
  if (formspree) {
    jobs.push(
      fetch("https://formspree.io/f/" + formspree, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ kind, ...data }),
      }).then((r) => r.ok)
    );
  }
  if (!jobs.length) {
    const l = JSON.parse(localStorage.getItem("mg:submissions") || "[]");
    l.push({ kind, ...data, at: Date.now() });
    localStorage.setItem("mg:submissions", JSON.stringify(l));
    return true;
  }
  // Success if at least one destination accepted it.
  const results = await Promise.all(jobs.map((j) => j.catch(() => false)));
  return results.some(Boolean);
}
