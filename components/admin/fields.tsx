"use client";
import { useState } from "react";
import { putMedia, uploadImageDataUrl, useMedia } from "@/lib/media";
import ImageEditor from "@/components/ImageEditor";
import VideoEditor from "@/components/VideoEditor";
import type { VideoFx } from "@/lib/content";

// Small form controls shared by every admin tab: text, line lists, photo and video pickers, cards and buttons.
export const box =
  "w-full rounded-lg border border-ink/20 bg-white p-2 text-sm outline-none focus:border-marigold";
export const lab = "mb-1 block text-xs uppercase tracking-wider text-ink/60";
export function Txt({
  label,
  value,
  onChange,
  rows,
}: {
  label: string;
  value: string | number;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <label className="mb-4 block">
      <span className={lab}>{label}</span>
      {rows ? (
        <textarea
          rows={rows}
          className={box}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input className={box} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </label>
  );
}
// One item per line; blank lines are dropped when you leave the box.
export function Lines({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string[];
  onChange: (v: string[]) => void;
}) {
  return (
    <label className="mb-4 block">
      <span className={lab}>{label} (one per line)</span>
      <textarea
        rows={Math.max(3, value.length + 1)}
        className={box}
        value={value.join("\n")}
        onChange={(e) => onChange(e.target.value.split("\n"))}
        onBlur={(e) =>
          onChange(
            e.target.value
              .split("\n")
              .map((x) => x.trim())
              .filter(Boolean)
          )
        }
      />
    </label>
  );
}
export function Img({
  label,
  value,
  onChange,
  png = false,
  ratio,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  png?: boolean;
  ratio?: number;
}) {
  const [ed, setEd] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // A chosen file opens the drag-to-adjust editor first; PNG keeps transparency for instruments.
  const pick = (f: File) => {
    const r = new FileReader();
    r.onload = () => setEd(String(r.result));
    r.readAsDataURL(f);
  };
  return (
    <div className="mb-4">
      <span className={lab}>{label}</span>
      <div className="flex gap-3">
        <div className="grid h-20 w-20 shrink-0 place-items-center rounded-lg bg-pine">
          {value && <img src={value} alt="" className="max-h-full max-w-full object-contain" />}
        </div>
        <div className="flex-1 space-y-2">
          <input
            type="file"
            accept="image/*"
            className="text-xs"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) pick(f);
              e.target.value = "";
            }}
          />
          <input
            className={box}
            placeholder="or paste an image URL / path"
            value={value.startsWith("data:") ? "(uploaded photo)" : value}
            onChange={(e) => onChange(e.target.value)}
          />
          {busy && <p className="text-xs">Uploading photo…</p>}
          {value && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setEd(value)}
                className="rounded-full border border-ink/25 px-3 py-1 text-xs hover:border-marigold"
              >
                Adjust / crop
              </button>
              <button
                type="button"
                onClick={() => confirm("Remove this photo from the page?") && onChange("")}
                className="rounded-full border border-clay/40 px-3 py-1 text-xs text-clay hover:bg-clay/10"
              >
                Remove photo
              </button>
            </div>
          )}
          <p className="text-xs text-ink/50">
            {value ? "Choose a file above to replace it." : "Choose a file above to add a photo."}
          </p>
        </div>
      </div>
      {ed && (
        <ImageEditor
          src={ed}
          ratio={ratio}
          png={png}
          max={png ? 1000 : 1600}
          onDone={async (u) => {
            setEd(null);
            setBusy(true);
            try {
              onChange(await uploadImageDataUrl(u));
            } catch (e) {
              alert(e instanceof Error ? e.message : "Could not upload this photo.");
            }
            setBusy(false);
          }}
          onCancel={() => setEd(null)}
        />
      )}
    </div>
  );
}
export function Video({
  label,
  value,
  fx,
  onChange,
  onFx,
}: {
  label: string;
  value: string;
  fx?: VideoFx;
  onChange: (v: string) => void;
  onFx: (f: VideoFx) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [ed, setEd] = useState(false);
  const url = useMedia(value);
  return (
    <div className="mb-4">
      <span className={lab}>{label}</span>
      <input
        type="file"
        accept="video/*"
        className="text-xs"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          setBusy(true);
          try {
            onChange(await putMedia(f));
          } catch (e) {
            alert(e instanceof Error ? e.message : "Could not store this video.");
          }
          setBusy(false);
        }}
      />
      {busy && <p className="text-xs">Saving video…</p>}
      <input
        className={box + " mt-2"}
        placeholder="or paste a video link / path"
        value={value.startsWith("idb:") ? "(uploaded video)" : value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <div className="mt-1 flex gap-4 text-xs">
          <button type="button" onClick={() => setEd(true)} className="underline">
            Adjust framing / trim
          </button>
          <button
            type="button"
            onClick={() => confirm("Remove this video from the page?") && onChange("")}
            className="text-clay underline"
          >
            Remove video
          </button>
        </div>
      )}
      {ed && url && (
        <VideoEditor
          src={url}
          fx={fx}
          onDone={(f) => {
            onFx(f);
            setEd(false);
          }}
          onCancel={() => setEd(false)}
        />
      )}
    </div>
  );
}
export const Card = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-5 rounded-2xl border border-ink/15 bg-sand/50 p-4">{children}</div>
);
export const Btn = ({
  onClick,
  children,
  danger,
}: {
  onClick: () => void;
  children: React.ReactNode;
  danger?: boolean;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`rounded-full px-4 py-1.5 text-sm font-medium ${danger ? "text-clay hover:underline" : "bg-ink text-bone"}`}
  >
    {children}
  </button>
);

// ---- Design controls ----

export function ColorField({
  label,
  hint,
  value,
  onChange,
  onClear,
}: {
  label: string;
  hint?: string;
  value?: string;
  onChange: (v: string) => void;
  onClear?: () => void;
}) {
  return (
    <div className="mb-4">
      <span className={lab}>{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value && /^#[0-9a-f]{6}$/i.test(value) ? value : "#888888"}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="h-10 w-12 cursor-pointer rounded border border-ink/20 bg-white p-0.5"
        />
        <input
          className={box + " !w-28 font-mono"}
          value={value ?? ""}
          placeholder="Site default"
          onChange={(e) => onChange(e.target.value)}
        />
        {onClear && value && (
          <button type="button" onClick={onClear} className="text-xs text-clay underline">
            Use site color
          </button>
        )}
      </div>
      {hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}
    </div>
  );
}

export function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
}) {
  return (
    <label className="mb-4 block">
      <span className={lab}>{label}</span>
      <select className={box} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step,
  format,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
}) {
  return (
    <label className="mb-4 block">
      <span className={lab + " flex justify-between"}>
        <span>{label}</span>
        <span className="font-mono normal-case tracking-normal">
          {format ? format(value) : value}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[#D3A650]"
      />
    </label>
  );
}

export function Switch({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="mb-3 flex cursor-pointer items-start gap-3">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 accent-[#D3A650]"
      />
      <span className="text-sm">
        {label}
        {hint && <span className="block text-xs text-ink/50">{hint}</span>}
      </span>
    </label>
  );
}

// Upload a PDF (or paste a link). With Supabase it is stored online; in test mode it stays in this browser.
export function PdfField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [busy, setBusy] = useState(false);
  return (
    <div className="mb-4">
      <span className={lab}>{label}</span>
      <input
        type="file"
        accept="application/pdf,.pdf"
        className="text-xs"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (!f) return;
          if (!/\.pdf$/i.test(f.name) && f.type !== "application/pdf") {
            alert("Please choose a PDF file.");
            return;
          }
          setBusy(true);
          try {
            onChange(await putMedia(f));
          } catch (err) {
            alert(err instanceof Error ? err.message : "Could not store this PDF.");
          }
          setBusy(false);
        }}
      />
      {busy && <p className="text-xs">Uploading PDF…</p>}
      <input
        className={box + " mt-2"}
        placeholder="or paste a link to a PDF"
        value={value.startsWith("idb:") ? "(uploaded PDF)" : value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          onClick={() => confirm("Remove this PDF from the page?") && onChange("")}
          className="mt-1 text-xs text-clay underline"
        >
          Remove PDF
        </button>
      )}
    </div>
  );
}
