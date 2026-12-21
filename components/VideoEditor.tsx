"use client";
import { useRef, useState } from "react";
import { VideoFx } from "@/lib/content";
import { fxDefault, fxStyle } from "./FxVideo";
const t = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
// Video editor: drag to frame, zoom, rotate, loop, and set where playback starts and ends. End "0" means play to the end.
export default function VideoEditor({
  src,
  fx,
  ratio = 16 / 9,
  onDone,
  onCancel,
}: {
  src: string;
  fx?: VideoFx;
  ratio?: number;
  onDone: (f: VideoFx) => void;
  onCancel: () => void;
}) {
  const [f, setF] = useState<VideoFx>({ ...fxDefault, ...fx });
  const [dur, setDur] = useState(0);
  const nat = useRef({ w: 16, h: 9 });
  const v = useRef<HTMLVideoElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  const cl = (n: number) => Math.min(100, Math.max(0, n));
  const BW = 640,
    BH = 380;
  const W = ratio >= BW / BH ? BW : BH * ratio,
    H = ratio >= BW / BH ? BW / ratio : BH;
  const rot = f.rot || 0;
  const rs = rot % 2 ? Math.max(W / H, H / W) : 1;
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const sw = rot % 2 ? nat.current.h : nat.current.w,
      sh = rot % 2 ? nat.current.w : nat.current.h;
    const cover = Math.max(W / sw, H / sh);
    const ox = Math.max(40, sw * cover * f.zoom - W),
      oy = Math.max(40, sh * cover * f.zoom - H);
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    drag.current = { x: e.clientX, y: e.clientY };
    setF((p) => ({ ...p, x: cl(p.x - (dx / ox) * 100), y: cl(p.y - (dy / oy) * 100) }));
  };
  const play = () => {
    const el = v.current;
    if (!el) return;
    el.currentTime = f.start;
    el.play().catch(() => {});
  };
  const cur = () => v.current?.currentTime || 0;
  const endVal = f.end || dur;
  const Btn = ({ on, children }: { on: () => void; children: React.ReactNode }) => (
    <button
      type="button"
      onClick={on}
      className="rounded-full border border-ink/30 px-3 py-1 text-xs"
    >
      {children}
    </button>
  );
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Adjust video"
      className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto bg-black/75 p-4"
    >
      <div className="w-full max-w-[720px] rounded-2xl bg-bone p-5 text-ink">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl">Adjust video</h3>
          <span className="text-xs text-ink/60">Drag the video to choose the framing</span>
        </div>
        <div className="mt-4 grid place-items-center rounded-xl bg-ink p-3">
          <div
            style={{ width: W, height: H, touchAction: "none" }}
            className="relative cursor-move overflow-hidden bg-black"
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={move}
            onPointerUp={() => {
              drag.current = null;
            }}
          >
            <video
              ref={v}
              src={src}
              muted
              autoPlay
              playsInline
              className="pointer-events-none h-full w-full object-cover"
              style={fxStyle(f, rs)}
              onLoadedMetadata={(e) => {
                const el = e.currentTarget;
                setDur(el.duration);
                nat.current = { w: el.videoWidth || 16, h: el.videoHeight || 9 };
                if (f.end >= el.duration - 0.05) setF((p) => ({ ...p, end: 0 }));
                if (f.start > 0) el.currentTime = f.start;
              }}
              onTimeUpdate={(e) => {
                const el = e.currentTarget;
                if (f.end > 0 && el.currentTime >= f.end) {
                  if (f.loop !== false) {
                    el.currentTime = f.start;
                    el.play().catch(() => {});
                  } else el.pause();
                }
              }}
              onEnded={(e) => {
                if (f.loop !== false) {
                  e.currentTarget.currentTime = f.start;
                  e.currentTarget.play().catch(() => {});
                }
              }}
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Btn on={() => setF({ ...f, rot: (rot + 1) % 4, x: 50, y: 50 })}>
            Rotate 90° ({rot * 90}°)
          </Btn>
          <Btn on={play}>Play from start</Btn>
          <Btn on={() => v.current?.pause()}>Pause</Btn>
          <label className="ml-2 flex items-center gap-2 text-xs">
            <input
              type="checkbox"
              checked={f.loop !== false}
              onChange={(e) => setF({ ...f, loop: e.target.checked })}
            />
            Play in a loop
          </label>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <label className="block text-xs">
            <span className="mb-1 block uppercase tracking-wider text-ink/60">Zoom</span>
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={f.zoom}
              onChange={(e) => setF({ ...f, zoom: Number(e.target.value) })}
              className="w-full accent-[#D3A650]"
            />
          </label>
          <label className="block text-xs">
            <span className="mb-1 block uppercase tracking-wider text-ink/60">
              Starts at {t(f.start)}
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(0.1, endVal - 0.1)}
              step={0.1}
              value={Math.min(f.start, Math.max(0, endVal - 0.1))}
              onChange={(e) => {
                const s = Number(e.target.value);
                setF({ ...f, start: s });
                if (v.current) v.current.currentTime = s;
              }}
              className="w-full accent-[#D3A650]"
            />
            <button
              type="button"
              onClick={() => setF({ ...f, start: 0 })}
              className="mt-1 underline"
            >
              From the beginning
            </button>{" "}
            <button
              type="button"
              onClick={() => {
                const c = cur();
                if (c < endVal - 0.1) setF({ ...f, start: c });
              }}
              className="mt-1 underline"
            >
              Use current time
            </button>
          </label>
          <label className="block text-xs">
            <span className="mb-1 block uppercase tracking-wider text-ink/60">
              Ends at {f.end ? t(f.end) : "the end"}
            </span>
            <input
              type="range"
              min={0}
              max={dur || 1}
              step={0.1}
              value={endVal}
              onChange={(e) => {
                const n = Number(e.target.value);
                setF({ ...f, end: n >= dur - 0.05 ? 0 : Math.max(n, f.start + 0.1) });
              }}
              className="w-full accent-[#D3A650]"
            />
            <button type="button" onClick={() => setF({ ...f, end: 0 })} className="mt-1 underline">
              Play to the end
            </button>{" "}
            <button
              type="button"
              onClick={() => {
                const c = cur();
                if (c > f.start + 0.1) setF({ ...f, end: c });
              }}
              className="mt-1 underline"
            >
              Use current time
            </button>
          </label>
        </div>
        <div className="mt-6 flex justify-between gap-3">
          <button
            type="button"
            onClick={() => setF(fxDefault)}
            className="text-sm text-clay underline"
          >
            Reset
          </button>
          <div className="flex gap-3">
            <button type="button" onClick={onCancel} className="btn-line !py-3">
              Cancel
            </button>
            <button type="button" onClick={() => onDone(f)} className="btn !py-3">
              Save adjustments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
