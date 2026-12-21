"use client";
import { useRef } from "react";
import { defaultSite, SiteData } from "@/lib/content";

// Everything is stored in this browser while testing, so a backup file is the safety net.
// Photos are included in the file; uploaded videos stay in the browser and are not.
export default function BackupButtons({
  data,
  onRestore,
}: {
  data: SiteData;
  onRestore: (d: SiteData) => void;
}) {
  const input = useRef<HTMLInputElement>(null);

  function download() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `maha-guru-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  }

  async function restore(file: File) {
    try {
      const parsed = JSON.parse(await file.text());
      const looksRight =
        parsed && parsed.hero && Array.isArray(parsed.instruments) && Array.isArray(parsed.books);
      if (!looksRight) return alert("This does not look like a Maha Guru backup file.");
      if (confirm("Replace everything on the site with this backup?"))
        onRestore({ ...defaultSite, ...parsed });
    } catch {
      alert("Could not read that file.");
    }
  }

  return (
    <>
      <button
        onClick={download}
        className="underline"
        title="Download all text and photos as a file"
      >
        Backup
      </button>
      <button
        onClick={() => input.current?.click()}
        className="underline"
        title="Restore from a backup file"
      >
        Restore
      </button>
      <input
        ref={input}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) restore(f);
          e.target.value = "";
        }}
      />
    </>
  );
}
