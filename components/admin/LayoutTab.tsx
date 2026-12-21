"use client";
import { useState } from "react";
import type { Block, BlockData, BlockType, SectionStyle } from "@/lib/types";
import { BLOCK_LABELS } from "@/lib/theme";
import { Btn, Card } from "./fields";
import BlockContent from "./BlockContent";
import StyleEditor from "./StyleEditor";
import type { TabProps } from "./types";

const BUILT_IN: BlockType[] = ["hero", "intro", "academy", "books", "voices", "faq", "contact"];
const CUSTOM: BlockType[] = ["text", "imageText", "quote", "gallery", "video", "cta", "spacer"];

// Starting content for each new component so it looks finished the moment it is added.
const starter: Partial<Record<BlockType, BlockData>> = {
  text: {
    eyebrow: "New section",
    heading: "Your heading",
    body: "Write your text here.\n\nSeparate paragraphs with a blank line.",
  },
  imageText: {
    eyebrow: "About",
    heading: "Your heading",
    body: "Tell your story next to a photo.",
    image: "",
    imageSide: "left",
  },
  quote: { quote: "Write a quote here.", author: "Name" },
  gallery: { heading: "Gallery", images: [], columns: 3 },
  video: { heading: "Watch", video: "", body: "" },
  cta: { heading: "Ready to begin?", body: "", buttonLabel: "Enroll now", buttonUrl: "/#enroll" },
  spacer: { height: 80 },
};

const MIME_BLOCK = "application/x-mg-block";
const MIME_NEW = "application/x-mg-new";

// Drag and drop page builder for the home page: reorder, hide, add, remove and restyle sections.
export default function LayoutTab({ d, edit, preview }: TabProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const layout = d.layout;
  const current = layout.find((b) => b.id === selected) ?? null;

  const select = (id: string) => {
    setSelected(id);
    preview?.(`/#blk-${id}`);
  };
  const label = (b: Block) =>
    BLOCK_LABELS[b.type] + (b.data?.heading ? ` · ${b.data.heading}` : "");

  const move = (id: string, to: number) =>
    edit((x) => {
      const from = x.layout.findIndex((b) => b.id === id);
      if (from < 0) return;
      const [b] = x.layout.splice(from, 1);
      x.layout.splice(to > from ? to - 1 : to, 0, b);
    });

  const addAt = (type: BlockType, at: number) => {
    if (BUILT_IN.includes(type) && layout.some((b) => b.type === type)) return;
    const id = BUILT_IN.includes(type) ? type : `${type}-${Date.now().toString(36)}`;
    edit((x) => void x.layout.splice(at, 0, { id, type, data: structuredClone(starter[type]) }));
    setSelected(id);
    preview?.(`/#blk-${id}`);
  };

  const patch = (id: string, fn: (b: Block) => void) =>
    edit((x) => {
      const b = x.layout.find((y) => y.id === id);
      if (b) fn(b);
    });

  const onDrop = (i: number, e: React.DragEvent) => {
    e.preventDefault();
    setOver(null);
    const fresh = e.dataTransfer.getData(MIME_NEW) as BlockType;
    const moving = e.dataTransfer.getData(MIME_BLOCK);
    if (fresh) addAt(fresh, i);
    else if (moving) move(moving, i);
  };

  const setStyle = (key: keyof SectionStyle, value: unknown) =>
    current &&
    patch(current.id, (b) => {
      const s: Record<string, unknown> = { ...(b.style ?? {}) };
      if (value === undefined || value === "") delete s[key];
      else s[key] = value;
      b.style = s as SectionStyle;
    });

  const palette = (type: BlockType) => {
    const present = BUILT_IN.includes(type) && layout.some((b) => b.type === type);
    return (
      <li key={type}>
        <button
          type="button"
          draggable={!present}
          disabled={present}
          onDragStart={(e) => {
            e.dataTransfer.setData(MIME_NEW, type);
            e.dataTransfer.effectAllowed = "copy";
          }}
          onClick={() => addAt(type, layout.length)}
          className="w-full cursor-grab rounded-lg border border-ink/20 bg-white px-3 py-2 text-left text-sm hover:border-marigold disabled:cursor-default disabled:opacity-40"
        >
          + {BLOCK_LABELS[type]}
          {present && <span className="block text-[11px] text-ink/50">Already on the page</span>}
        </button>
      </li>
    );
  };

  return (
    <>
      <h2 className="mb-1 font-display text-3xl">Page sections</h2>
      <p className="mb-4 text-sm text-ink/60">
        Drag sections to reorder them, or use the arrows. Select one to restyle it. Drag a component
        from the list below into the page to add it.
      </p>

      <ul className="mb-2 space-y-1" onDragOver={(e) => e.preventDefault()}>
        {layout.map((b, i) => (
          <li
            key={b.id}
            draggable
            onDragStart={(e) => {
              e.dataTransfer.setData(MIME_BLOCK, b.id);
              e.dataTransfer.effectAllowed = "move";
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setOver(i);
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => onDrop(i, e)}
            onDragEnd={() => setOver(null)}
            className={`flex items-center gap-2 rounded-lg border bg-white px-2 py-2 text-sm ${
              selected === b.id ? "border-marigold" : "border-ink/15"
            } ${over === i ? "border-t-4 border-t-marigold" : ""} ${b.hidden ? "opacity-50" : ""}`}
          >
            <span
              aria-hidden
              className="cursor-grab select-none px-1 text-ink/40"
              title="Drag to move"
            >
              ⋮⋮
            </span>
            {/* A div rather than a button: some browsers will not start a drag from a button inside a draggable row */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => select(b.id)}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && select(b.id)}
              className="flex-1 cursor-grab truncate text-left"
            >
              {label(b)}
              {b.hidden && <span className="ml-2 text-xs text-clay">hidden</span>}
            </div>
            <button
              type="button"
              onClick={() => patch(b.id, (x) => void (x.hidden = !x.hidden))}
              className="text-xs underline"
              aria-pressed={!!b.hidden}
            >
              {b.hidden ? "Show" : "Hide"}
            </button>
            <button
              type="button"
              aria-label="Move up"
              disabled={i === 0}
              onClick={() => move(b.id, i - 1)}
              className="px-1 disabled:opacity-30"
            >
              ↑
            </button>
            <button
              type="button"
              aria-label="Move down"
              disabled={i === layout.length - 1}
              onClick={() => move(b.id, i + 2)}
              className="px-1 disabled:opacity-30"
            >
              ↓
            </button>
          </li>
        ))}
        <li
          onDragOver={(e) => {
            e.preventDefault();
            setOver(layout.length);
          }}
          onDragLeave={() => setOver(null)}
          onDrop={(e) => onDrop(layout.length, e)}
          className={`rounded-lg border border-dashed px-3 py-3 text-center text-xs text-ink/50 ${over === layout.length ? "border-marigold bg-marigold/10" : "border-ink/20"}`}
        >
          Drop here to add at the end
        </li>
      </ul>

      {current && (
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <p className="font-display text-2xl">{BLOCK_LABELS[current.type]}</p>
            <div className="flex gap-3">
              {CUSTOM.includes(current.type) && (
                <Btn
                  onClick={() =>
                    edit((x) => {
                      const at = x.layout.findIndex((b) => b.id === current.id);
                      x.layout.splice(at + 1, 0, {
                        ...structuredClone(current),
                        id: `${current.type}-${Date.now().toString(36)}`,
                      });
                    })
                  }
                >
                  Duplicate
                </Btn>
              )}
              <Btn
                danger
                onClick={() => {
                  if (!confirm("Remove this section from the page?")) return;
                  edit((x) => void (x.layout = x.layout.filter((b) => b.id !== current.id)));
                  setSelected(null);
                }}
              >
                Remove
              </Btn>
            </div>
          </div>

          {CUSTOM.includes(current.type) && (
            <>
              <h3 className="mb-2 mt-4 text-xs uppercase tracking-wider text-ink/60">Content</h3>
              <BlockContent
                block={current}
                set={(fn) => patch(current.id, (b) => fn((b.data ??= {})))}
              />
            </>
          )}
          {!CUSTOM.includes(current.type) && <BlockContent block={current} set={() => {}} />}

          <h3 className="mb-2 mt-4 text-xs uppercase tracking-wider text-ink/60">Style</h3>
          <StyleEditor style={current.style ?? {}} onChange={setStyle} />
          <Btn danger onClick={() => patch(current.id, (b) => void delete b.style)}>
            Reset this section's style
          </Btn>
        </Card>
      )}

      <h2 className="mb-2 mt-8 font-display text-3xl">Add a component</h2>
      <p className="mb-3 text-sm text-ink/60">
        Click to add at the end, or drag into the list above.
      </p>
      <ul className="grid grid-cols-2 gap-2">{[...CUSTOM, ...BUILT_IN].map(palette)}</ul>
      <Btn
        danger
        onClick={() =>
          confirm("Put the home page back to the original sections and order?") &&
          edit((x) => void (x.layout = []))
        }
      >
        Reset page layout
      </Btn>
    </>
  );
}
