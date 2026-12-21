"use client";
import { useEffect, useRef, useState } from "react";
import type { PDFDocumentProxy, PDFPageProxy } from "pdfjs-dist";
import { useMedia } from "@/lib/media";

type RenderTask = ReturnType<PDFPageProxy["render"]>;

// Reads a PDF inside the page, one page at a time, with page arrows, zoom and full screen.
// Pages are drawn on a canvas by pdf.js, so it works on phones too (where browsers will not show a PDF in a frame).
// If the file cannot be loaded this way, it falls back to the browser's own PDF viewer.
export default function PdfReader({ src }: { src: string }) {
  const url = useMedia(src);
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null);
  const [page, setPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [width, setWidth] = useState(0);
  const [failed, setFailed] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  // Load the document
  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    let loaded: PDFDocumentProxy | null = null;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL(
          "pdfjs-dist/build/pdf.worker.min.mjs",
          import.meta.url
        ).toString();
        const d = await pdfjs.getDocument({ url }).promise;
        if (cancelled) return void d.destroy();
        loaded = d;
        setDoc(d);
        setPage(1);
        setFailed(false);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      loaded?.destroy();
    };
  }, [url]);

  // Fit the page to the available width
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    setWidth(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  // Draw the current page
  useEffect(() => {
    if (!doc || !width) return;
    let task: RenderTask | null = null;
    let cancelled = false;
    (async () => {
      const p = await doc.getPage(page);
      const c = canvas.current;
      if (cancelled || !c) return;
      const cssScale = ((width - 32) / p.getViewport({ scale: 1 }).width) * zoom;
      const dpr = window.devicePixelRatio || 1;
      const vp = p.getViewport({ scale: cssScale * dpr });
      c.width = Math.floor(vp.width);
      c.height = Math.floor(vp.height);
      c.style.width = `${vp.width / dpr}px`;
      c.style.height = `${vp.height / dpr}px`;
      task = p.render({ canvasContext: c.getContext("2d")!, viewport: vp });
      try {
        await task.promise;
      } catch {
        // a render that was cancelled because the page or zoom changed again
      }
    })();
    return () => {
      cancelled = true;
      task?.cancel();
    };
  }, [doc, page, zoom, width]);

  const pages = doc?.numPages ?? 0;
  const go = (n: number) => {
    setPage(Math.min(pages, Math.max(1, n)));
    scroller.current?.scrollTo({ top: 0 });
  };
  const btn =
    "grid h-9 min-w-9 place-items-center rounded-full border border-ink/25 px-3 text-sm transition hover:border-marigold disabled:opacity-30";

  if (failed)
    return (
      <div>
        <iframe
          src={url}
          title="Sample"
          className="h-[80vh] w-full border border-ink/15 bg-white"
        />
        <p className="label mt-3 text-center">
          <a href={url} target="_blank" rel="noreferrer" className="underline">
            Open the sample in a new tab ↗
          </a>
        </p>
      </div>
    );

  return (
    <div
      ref={wrap}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" || e.key === "PageDown") go(page + 1);
        if (e.key === "ArrowLeft" || e.key === "PageUp") go(page - 1);
      }}
      className="overflow-hidden border border-ink/15 bg-sand outline-none shadow-[0_40px_70px_-40px_rgba(18,27,51,.5)] focus-visible:border-marigold"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 bg-bone px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            className={btn}
            onClick={() => go(page - 1)}
            disabled={page <= 1}
            aria-label="Previous page"
          >
            ←
          </button>
          <span className="label min-w-24 text-center" aria-live="polite">
            {doc ? `Page ${page} of ${pages}` : "Loading…"}
          </span>
          <button
            className={btn}
            onClick={() => go(page + 1)}
            disabled={page >= pages}
            aria-label="Next page"
          >
            →
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            className={btn}
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.2).toFixed(2)))}
            aria-label="Zoom out"
          >
            −
          </button>
          <span className="label w-12 text-center">{Math.round(zoom * 100)}%</span>
          <button
            className={btn}
            onClick={() => setZoom((z) => Math.min(3, +(z + 0.2).toFixed(2)))}
            aria-label="Zoom in"
          >
            +
          </button>
          <button className={btn + " label"} onClick={() => wrap.current?.requestFullscreen?.()}>
            Full screen
          </button>
        </div>
      </div>
      <div ref={scroller} className="max-h-[80vh] min-h-[50vh] overflow-auto p-4">
        <canvas ref={canvas} className="mx-auto block bg-white shadow-lg" />
      </div>
    </div>
  );
}
