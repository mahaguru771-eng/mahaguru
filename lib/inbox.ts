"use client";
import { supabaseEnabled } from "./supabase/config";

export interface Message {
  id: string;
  kind: string;
  at: number;
  fields: Record<string, unknown>;
}

const LOCAL_KEY = "mg:submissions";
const readLocal = (): Record<string, unknown>[] => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
  } catch {
    return [];
  }
};

// Form submissions: from the Supabase "submissions" table, or from this browser in local test mode.
export async function listMessages(): Promise<Message[]> {
  if (supabaseEnabled) {
    const { getSupabase } = await import("./supabase/client");
    const { data, error } = await (await getSupabase())
      .from("submissions")
      .select("id,kind,data,created_at")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((r) => ({
      id: String(r.id),
      kind: r.kind,
      at: new Date(r.created_at).getTime(),
      fields: r.data ?? {},
    }));
  }
  return readLocal()
    .map((m, i) => {
      const { kind, at, ...fields } = m as { kind: string; at: number } & Record<string, unknown>;
      return { id: String(i), kind, at, fields };
    })
    .reverse();
}

export async function deleteMessage(id: string) {
  if (supabaseEnabled) {
    const { getSupabase } = await import("./supabase/client");
    const { error } = await (await getSupabase()).from("submissions").delete().eq("id", id);
    if (error) throw error;
    return;
  }
  const all = readLocal();
  all.splice(Number(id), 1);
  localStorage.setItem(LOCAL_KEY, JSON.stringify(all));
}

export async function clearMessages() {
  if (supabaseEnabled) {
    const { getSupabase } = await import("./supabase/client");
    const { error } = await (await getSupabase()).from("submissions").delete().gte("id", 0);
    if (error) throw error;
    return;
  }
  localStorage.removeItem(LOCAL_KEY);
}
