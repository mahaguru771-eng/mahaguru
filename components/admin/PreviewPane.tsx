"use client";
import { useEffect, useRef, useState } from "react";
import { Btn } from "./fields";

// The real website in an iframe. It shares localStorage with the editor, so edits show up as you type.
export default function PreviewPane({ path }: { path: string }) {
  const [mobile, setMobile] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);

  // Jump to the page that matches the open tab.
  useEffect(() => {
    const w = frame.current?.contentWindow;
    if (w && path)
      try {
        w.location.assign(path);
      } catch {}
  }, [path]);

  return (
    <section className="flex min-h-0 flex-col bg-sand">
      <div className="flex items-center justify-between px-4 py-2 text-sm">
        <span className="dot">Live preview of your website</span>
        <div className="flex gap-2">
          <Btn onClick={() => setMobile(false)}>Desktop</Btn>
          <Btn onClick={() => setMobile(true)}>Mobile</Btn>
          <Btn onClick={() => frame.current?.contentWindow?.location.reload()}>Reload</Btn>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 justify-center px-4 pb-4">
        <iframe
          ref={frame}
          src="/"
          title="Website preview"
          className="h-full rounded-xl border border-ink/20 bg-white shadow-xl transition-all"
          style={{ width: mobile ? 390 : "100%" }}
        />
      </div>
    </section>
  );
}
