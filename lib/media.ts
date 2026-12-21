"use client";
import { useEffect, useState } from "react";
import { MEDIA_BUCKET, supabaseEnabled } from "./supabase/config";
// Uploaded videos are stored as Blobs in the browser's IndexedDB and referenced as "idb:<id>"; plain URLs pass through untouched.
const open = (): Promise<IDBDatabase> =>
  new Promise((res, rej) => {
    const r = indexedDB.open("mg-media", 1);
    r.onupgradeneeded = () => r.result.createObjectStore("f");
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
const FRIENDLY: [RegExp, string][] = [
  [
    /maximum allowed size|too large|413/i,
    "This file is larger than the upload limit (50 MB on the free Supabase plan). Use a smaller file, or paste a video link instead.",
  ],
  [
    /row-level security|not authorized|unauthorized|403/i,
    "This account is not allowed to upload. Check that it is on the admin list (see the setup guide).",
  ],
];

// Uploads a file to Supabase Storage and returns its public web address.
async function uploadToSupabase(blob: Blob, folder: string, ext: string): Promise<string> {
  const { getSupabase } = await import("./supabase/client");
  const sb = await getSupabase();
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await sb.storage.from(MEDIA_BUCKET).upload(path, blob, {
    contentType: blob.type || undefined,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) throw new Error(FRIENDLY.find(([re]) => re.test(error.message))?.[1] ?? error.message);
  return sb.storage.from(MEDIA_BUCKET).getPublicUrl(path).data.publicUrl;
}

// Photos from the editor arrive as data URLs. With Supabase they are uploaded and the short web address is saved
// instead, which keeps the site content small and fast. In local mode the data URL is kept as before.
export async function uploadImageDataUrl(dataUrl: string): Promise<string> {
  if (!supabaseEnabled || !dataUrl.startsWith("data:")) return dataUrl;
  const blob = await (await fetch(dataUrl)).blob();
  return uploadToSupabase(blob, "images", blob.type === "image/png" ? "png" : "jpg");
}

export async function putMedia(f: Blob) {
  if (supabaseEnabled) {
    const ext =
      f instanceof File && f.name.includes(".") ? f.name.split(".").pop()!.toLowerCase() : "mp4";
    const folder = f.type === "application/pdf" || ext === "pdf" ? "pdfs" : "videos";
    return uploadToSupabase(f, folder, ext);
  }
  const id = "idb:" + crypto.randomUUID();
  const db = await open();
  await new Promise<void>((res, rej) => {
    const t = db.transaction("f", "readwrite");
    t.objectStore("f").put(f, id);
    t.oncomplete = () => res();
    t.onerror = () => rej(t.error);
  });
  return id;
}
async function getMedia(id: string): Promise<string> {
  const db = await open();
  const b = await new Promise<Blob>((res, rej) => {
    const r = db.transaction("f").objectStore("f").get(id);
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
  });
  return URL.createObjectURL(b);
}
export function useMedia(src: string) {
  const [u, setU] = useState(src.startsWith("idb:") ? "" : src);
  useEffect(() => {
    let url = "";
    if (src.startsWith("idb:"))
      getMedia(src)
        .then((x) => {
          url = x;
          setU(x);
        })
        .catch(() => setU(""));
    else setU(src);
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [src]);
  return u;
}
