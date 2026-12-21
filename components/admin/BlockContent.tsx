"use client";
import type { Block } from "@/lib/types";
import { Btn, Img, Select, Slider, Txt, Video } from "./fields";

type Setter = (fn: (data: NonNullable<Block["data"]>) => void) => void;

// Editing form for the content of the blocks the owner adds (built-in sections are edited in their own tabs).
export default function BlockContent({ block, set }: { block: Block; set: Setter }) {
  const d = block.data ?? {};
  const field = (
    key: "eyebrow" | "heading" | "buttonLabel" | "buttonUrl" | "author",
    label: string
  ) => <Txt label={label} value={d[key] ?? ""} onChange={(v) => set((x) => void (x[key] = v))} />;
  const body = (label = "Text (blank line = new paragraph)", rows = 6) => (
    <Txt
      label={label}
      rows={rows}
      value={d.body ?? ""}
      onChange={(v) => set((x) => void (x.body = v))}
    />
  );
  const button = (
    <>
      {field("buttonLabel", "Button text (leave empty for no button)")}
      {field("buttonUrl", "Button link (for example /vision or https://...)")}
    </>
  );

  switch (block.type) {
    case "text":
      return (
        <>
          {field("eyebrow", "Small label above the heading")}
          {field("heading", "Heading")}
          {body()}
          {button}
        </>
      );
    case "imageText":
      return (
        <>
          <Img
            ratio={4 / 5}
            label="Photo"
            value={d.image ?? ""}
            onChange={(v) => set((x) => void (x.image = v))}
          />
          <Select
            label="Photo position"
            value={d.imageSide ?? "left"}
            options={[
              ["left", "Left"],
              ["right", "Right"],
            ]}
            onChange={(v) => set((x) => void (x.imageSide = v as "left" | "right"))}
          />
          {field("eyebrow", "Small label above the heading")}
          {field("heading", "Heading")}
          {body()}
          {button}
        </>
      );
    case "quote":
      return (
        <>
          <Txt
            label="Quote"
            rows={4}
            value={d.quote ?? ""}
            onChange={(v) => set((x) => void (x.quote = v))}
          />
          {field("author", "Who said it")}
        </>
      );
    case "gallery":
      return (
        <>
          {field("heading", "Heading (optional)")}
          <Select
            label="Photos per row"
            value={String(d.columns ?? 3)}
            options={[
              ["2", "2"],
              ["3", "3"],
              ["4", "4"],
            ]}
            onChange={(v) => set((x) => void (x.columns = Number(v)))}
          />
          {(d.images ?? []).map((src, i) => (
            <div key={i} className="mb-2 rounded-lg bg-white/60 p-2">
              <Img
                ratio={4 / 3}
                label={`Photo ${i + 1}`}
                value={src}
                onChange={(v) => set((x) => void (x.images![i] = v))}
              />
              <Btn danger onClick={() => set((x) => void x.images!.splice(i, 1))}>
                Remove photo
              </Btn>
            </div>
          ))}
          <Btn onClick={() => set((x) => void (x.images = [...(x.images ?? []), ""]))}>
            + Add photo
          </Btn>
        </>
      );
    case "video":
      return (
        <>
          {field("heading", "Heading (optional)")}
          <Video
            label="Video (upload a file, or paste a link)"
            value={d.video ?? ""}
            fx={d.videoFx}
            onChange={(v) => set((x) => void (x.video = v))}
            onFx={(f) => set((x) => void (x.videoFx = f))}
          />
          <Txt
            label="Caption (optional)"
            rows={2}
            value={d.body ?? ""}
            onChange={(v) => set((x) => void (x.body = v))}
          />
        </>
      );
    case "cta":
      return (
        <>
          {field("heading", "Heading")}
          {body("Short text (optional)", 3)}
          {button}
        </>
      );
    case "spacer":
      return (
        <Slider
          label="Height"
          value={d.height ?? 80}
          min={20}
          max={400}
          step={10}
          format={(v) => `${v}px`}
          onChange={(v) => set((x) => void (x.height = v))}
        />
      );
    default:
      return (
        <p className="text-sm text-ink/60">
          This section is edited in its own tab (see the tab list above).
        </p>
      );
  }
}
