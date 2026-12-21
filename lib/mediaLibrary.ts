"use client";
import { MEDIA_BUCKET, supabaseEnabled } from "./supabase/config";

export interface MediaFile {
  path: string; // inside the bucket, for example images/abc.jpg
  url: string; // public web address
  name: string;
  kind: "image" | "video" | "pdf" | "file";
  size: number;
  created: number;
}

const FOLDERS = ["images", "videos", "pdfs"];
const kindOf = (name: string): MediaFile["kind"] =>
  /\.pdf$/i.test(name)
    ? "pdf"
    : /\.(mp4|webm|mov|m4v|ogv)$/i.test(name)
      ? "video"
      : /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(name)
        ? "image"
        : "file";

// Every file the admin has uploaded to Supabase Storage (empty in local test mode).
export async function listMedia(): Promise<MediaFile[]> {
  if (!supabaseEnabled) return [];
  const { getSupabase } = await import("./supabase/client");
  const store = (await getSupabase()).storage.from(MEDIA_BUCKET);
  const out: MediaFile[] = [];
  for (const folder of FOLDERS) {
    const { data, error } = await store.list(folder, {
      limit: 200,
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) throw error;
    for (const o of data ?? []) {
      if (!o.name || o.id === null) continue; // folder placeholders have no id
      const path = `${folder}/${o.name}`;
      out.push({
        path,
        url: store.getPublicUrl(path).data.publicUrl,
        name: o.name,
        kind: kindOf(o.name),
        size: Number(o.metadata?.size ?? 0),
        created: new Date(o.created_at ?? 0).getTime(),
      });
    }
  }
  return out.sort((a, b) => b.created - a.created);
}

export async function deleteMedia(paths: string[]) {
  const { getSupabase } = await import("./supabase/client");
  const { error } = await (await getSupabase()).storage.from(MEDIA_BUCKET).remove(paths);
  if (error) throw error;
}
