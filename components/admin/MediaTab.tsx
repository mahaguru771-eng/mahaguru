"use client";
import { useCallback, useEffect, useState } from "react";
import { deleteMedia, listMedia, type MediaFile } from "@/lib/mediaLibrary";
import { supabaseEnabled } from "@/lib/supabase/config";
import { Btn, Card } from "./fields";
import type { TabProps } from "./types";

const size = (n: number) =>
  n > 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`;

// Every uploaded photo, video and PDF in one place, with a clear "used / not used" mark and a delete button.
// Removing a photo from a page (the Remove button under it) only detaches it; deleting here frees the storage.
export default function MediaTab({ d }: TabProps) {
  const [files, setFiles] = useState<MediaFile[] | null>(null);
  const [error, setError] = useState("");
  const [onlyUnused, setOnlyUnused] = useState(false);

  const load = useCallback(async () => {
    try {
      setFiles(await listMedia());
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load the files.");
    }
  }, []);
  useEffect(() => {
    if (supabaseEnabled) load();
  }, [load]);

  if (!supabaseEnabled)
    return (
      <Card>
        <p className="mb-2 font-display text-2xl">Photos & videos</p>
        <p className="text-sm text-ink/70">
          In test mode, photos are saved inside the site data and videos in this browser. Use the{" "}
          <b>Remove</b> button under any photo, video or PDF to take it off the page, and choose a
          new file to replace it.
        </p>
        <p className="mt-3 text-sm text-ink/70">
          Once Supabase is connected, every uploaded file is listed here so you can delete the ones
          you no longer need.
        </p>
      </Card>
    );

  const site = JSON.stringify(d);
  const used = (f: MediaFile) => site.includes(f.url);
  const shown = (files ?? []).filter((f) => !onlyUnused || !used(f));
  const unused = (files ?? []).filter((f) => !used(f));
  const total = (files ?? []).reduce((n, f) => n + f.size, 0);

  const remove = async (list: MediaFile[], message: string) => {
    if (!confirm(message)) return;
    try {
      await deleteMedia(list.map((f) => f.path));
      await load();
    } catch (e) {
      alert(e instanceof Error ? e.message : "Could not delete.");
    }
  };

  return (
    <>
      <h2 className="mb-1 font-display text-3xl">Photos & videos</h2>
      <p className="mb-4 text-sm text-ink/60">
        {files
          ? `${files.length} files, ${size(total)} used of the 1 GB free storage.`
          : "Loading…"}{" "}
        Add or replace a file from the section it belongs to; delete old ones here.
      </p>
      {error && <p className="mb-3 text-sm text-clay">{error}</p>}
      <div className="mb-4 flex flex-wrap items-center gap-3 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={onlyUnused}
            onChange={(e) => setOnlyUnused(e.target.checked)}
          />
          Show only files not used on the site
        </label>
        {unused.length > 0 && (
          <Btn
            danger
            onClick={() =>
              remove(
                unused,
                `Permanently delete ${unused.length} unused file(s)? This cannot be undone.`
              )
            }
          >
            Delete all {unused.length} unused
          </Btn>
        )}
      </div>
      {files && shown.length === 0 && (
        <p>{onlyUnused ? "No unused files." : "No files uploaded yet."}</p>
      )}
      {shown.map((f) => (
        <Card key={f.path}>
          <div className="flex gap-3">
            <div className="grid h-20 w-24 shrink-0 place-items-center overflow-hidden rounded bg-pine text-xs text-bone">
              {f.kind === "image" ? (
                <img src={f.url} alt="" className="h-full w-full object-cover" />
              ) : f.kind === "video" ? (
                <video
                  src={f.url + "#t=0.1"}
                  muted
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{f.kind === "pdf" ? "PDF" : "File"}</span>
              )}
            </div>
            <div className="min-w-0 flex-1 text-sm">
              <p className="truncate font-medium">{f.name}</p>
              <p className="text-xs text-ink/60">
                {f.kind} · {size(f.size)} · {new Date(f.created).toLocaleDateString()}
              </p>
              <p className={`mt-1 text-xs ${used(f) ? "text-moss" : "text-clay"}`}>
                {used(f) ? "Used on the site" : "Not used anywhere"}
              </p>
              <div className="mt-2 flex gap-4 text-xs">
                <a href={f.url} target="_blank" rel="noreferrer" className="underline">
                  Open
                </a>
                <button
                  type="button"
                  className="text-clay underline"
                  onClick={() =>
                    remove(
                      [f],
                      used(f)
                        ? `${f.name} is still used on the site. Deleting it leaves a blank spot until you add another. Delete anyway?`
                        : `Permanently delete ${f.name}? This cannot be undone.`
                    )
                  }
                >
                  Delete file
                </button>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </>
  );
}
