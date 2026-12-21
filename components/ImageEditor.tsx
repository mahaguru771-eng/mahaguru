"use client";
import { useEffect, useRef, useState } from "react";
const ratios: [string, number | null][] = [
  ["Original", null],
  ["16:9", 16 / 9],
  ["4:3", 4 / 3],
  ["1:1", 1],
  ["3:4", 3 / 4],
  ["9:16", 9 / 16],
];
// Drag-to-position photo editor: crop shape, zoom, rotate, brightness and contrast. The result is a resized data URL.
export default function ImageEditor({
  src,
  ratio,
  png,
  max,
  onDone,
  onCancel,
}: {
  src: string;
  ratio?: number;
  png: boolean;
  max: number;
  onDone: (url: string) => void;
  onCancel: () => void;
}) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [err, setErr] = useState("");
  const [r, setR] = useState<number | null>(ratio ?? null);
  const [zoom, setZoom] = useState(1);
  const [rot, setRot] = useState(0);
  const [bri, setBri] = useState(1);
  const [con, setCon] = useState(1);
  const [o, setO] = useState({ x: 0, y: 0 });
  const cv = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.onerror = () => setErr("This photo cannot be edited here. Upload the file instead.");
    i.src = src;
  }, [src]);
  const swap = rot % 2 === 1;
  const iw = img ? (swap ? img.height : img.width) : 1,
    ih = img ? (swap ? img.width : img.height) : 1;
  const asp = r ?? iw / ih,
    BW = 640,
    BH = 400;
  const W = asp >= BW / BH ? BW : BH * asp,
    H = asp >= BW / BH ? BW / asp : BH;
  const base = Math.max(W / iw, H / ih);
  const clamp = (x: number, y: number) => {
    const mx = Math.max(0, (iw * base * zoom - W) / 2),
      my = Math.max(0, (ih * base * zoom - H) / 2);
    return { x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  };
  const oc = clamp(o.x, o.y);
  const draw = (ctx: CanvasRenderingContext2D, k: number) => {
    if (!img) return;
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (!png) {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, W, H);
    }
    ctx.filter = `brightness(${bri}) contrast(${con})`;
    ctx.translate(W / 2 + oc.x, H / 2 + oc.y);
    ctx.rotate((rot * Math.PI) / 2);
    ctx.scale(base * zoom, base * zoom);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);
  };
  useEffect(() => {
    const c = cv.current;
    if (!c || !img) return;
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    if (ctx) draw(ctx, 1);
  });
  function save() {
    if (!img) return;
    const k = max / Math.max(W, H),
      c = document.createElement("canvas");
    c.width = Math.round(W * k);
    c.height = Math.round(H * k);
    const ctx = c.getContext("2d");
    if (!ctx) return;
    draw(ctx, k);
    try {
      onDone(c.toDataURL(png ? "image/png" : "image/jpeg", 0.9));
    } catch {
      setErr("This photo cannot be saved from a link. Upload the file instead.");
    }
  }
  const Range = ({
    l,
    v,
    set,
    min,
    max: mx,
    step,
  }: {
    l: string;
    v: number;
    set: (n: number) => void;
    min: number;
    max: number;
    step: number;
  }) => (
    <label className="block text-xs">
      <span className="mb-1 block uppercase tracking-wider text-ink/60">{l}</span>
      <input
        type="range"
        min={min}
        max={mx}
        step={step}
        value={v}
        onChange={(e) => set(Number(e.target.value))}
        className="w-full accent-[#D3A650]"
      />
    </label>
  );
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Adjust photo"
      className="fixed inset-0 z-[200] grid place-items-center overflow-y-auto bg-black/75 p-4"
    >
      <div className="w-full max-w-[720px] rounded-2xl bg-bone p-5 text-ink">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-3xl">Adjust photo</h3>
          <span className="text-xs text-ink/60">Drag the photo to move it</span>
        </div>
        {err ? (
          <p className="my-8 text-clay">{err}</p>
        ) : (
          <div className="mt-4 grid place-items-center rounded-xl bg-[repeating-conic-gradient(#d9d4c8_0_25%,#f3efe5_0_50%)] bg-[length:16px_16px] p-3">
            <canvas
              ref={cv}
              style={{ width: W, height: H, touchAction: "none" }}
              className="cursor-move bg-transparent shadow-lg"
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerMove={(e) => {
                const d = drag.current;
                if (!d) return;
                setO(clamp(oc.x + e.clientX - d.x, oc.y + e.clientY - d.y));
                drag.current = { x: e.clientX, y: e.clientY };
              }}
              onPointerUp={() => {
                drag.current = null;
              }}
            />
          </div>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {ratios.map(([l, v]) => (
            <button
              key={l}
              type="button"
              onClick={() => {
                setR(v);
                setO({ x: 0, y: 0 });
              }}
              className={`rounded-full border px-3 py-1 text-xs ${r === v ? "bg-ink text-bone" : "border-ink/30"}`}
            >
              {l}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setRot((rot + 1) % 4);
              setO({ x: 0, y: 0 });
            }}
            className="rounded-full border border-ink/30 px-3 py-1 text-xs"
          >
            Rotate 90°
          </button>
          <button
            type="button"
            onClick={() => {
              setZoom(1);
              setBri(1);
              setCon(1);
              setO({ x: 0, y: 0 });
              setRot(0);
            }}
            className="rounded-full border border-ink/30 px-3 py-1 text-xs"
          >
            Reset
          </button>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Range l="Zoom" v={zoom} set={setZoom} min={1} max={5} step={0.01} />
          <Range l="Brightness" v={bri} set={setBri} min={0.5} max={1.5} step={0.01} />
          <Range l="Contrast" v={con} set={setCon} min={0.5} max={1.5} step={0.01} />
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="btn-line !py-3">
            Cancel
          </button>
          <button
            type="button"
            onClick={save}
            disabled={!img || !!err}
            className="btn !py-3 disabled:opacity-40"
          >
            Use this photo
          </button>
        </div>
      </div>
    </div>
  );
}
