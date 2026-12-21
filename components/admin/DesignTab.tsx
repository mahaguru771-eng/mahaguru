"use client";
import { useEffect } from "react";
import { defaultTheme, themePresets } from "@/lib/content";
import type { ColorKey } from "@/lib/types";
import { COLOR_LABELS, FONTS, ensureFont, fontStack } from "@/lib/theme";
import { Btn, Card, ColorField, Select, Slider, Switch } from "./fields";
import type { TabProps } from "./types";

const serifAndSans = FONTS.filter((f) => f.kind !== "monospace");
const mono = FONTS.filter((f) => f.kind === "monospace");
const opt = (list: typeof FONTS): [string, string][] => list.map((f) => [f.name, f.name]);

// Site-wide look: palette, fonts, sizes, button shape, animation and effects. Changes show in the preview immediately.
export default function DesignTab({ d, edit }: TabProps) {
  const t = d.theme;
  useEffect(() => {
    [t.fonts.display, t.fonts.body, t.fonts.mono].forEach(ensureFont);
  }, [t.fonts.display, t.fonts.body, t.fonts.mono]);

  const effect = (key: keyof typeof t.effects, label: string, hint?: string) => (
    <Switch
      label={label}
      hint={hint}
      checked={t.effects[key]}
      onChange={(v) => edit((x) => void (x.theme.effects[key] = v))}
    />
  );

  return (
    <>
      <h2 className="mb-3 font-display text-3xl">Start from a style</h2>
      <p className="mb-3 text-sm text-ink/60">
        One click sets the colours and fonts. You can still change anything afterwards.
      </p>
      <div className="mb-8 flex flex-wrap gap-2">
        {themePresets.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() =>
              edit((x) => {
                x.theme.colors = { ...p.colors };
                x.theme.fonts = { ...p.fonts };
              })
            }
            className="flex items-center gap-2 rounded-full border border-ink/25 px-3 py-1.5 text-sm hover:border-marigold"
          >
            <span className="flex">
              {(["ink", "bone", "marigold", "clay"] as ColorKey[]).map((k) => (
                <span
                  key={k}
                  className="-ml-1 h-4 w-4 rounded-full border border-white first:ml-0"
                  style={{ background: p.colors[k] }}
                />
              ))}
            </span>
            {p.name}
          </button>
        ))}
      </div>

      <h2 className="mb-3 font-display text-3xl">Colours</h2>
      <Card>
        {(Object.keys(COLOR_LABELS) as ColorKey[]).map((k) => (
          <ColorField
            key={k}
            label={COLOR_LABELS[k].label}
            hint={COLOR_LABELS[k].hint}
            value={t.colors[k]}
            onChange={(v) => edit((x) => void (x.theme.colors[k] = v))}
          />
        ))}
      </Card>

      <h2 className="mb-3 mt-8 font-display text-3xl">Fonts</h2>
      <Card>
        <Select
          label="Headings"
          value={t.fonts.display}
          options={opt(serifAndSans)}
          onChange={(v) => edit((x) => void (x.theme.fonts.display = v))}
        />
        <p className="-mt-2 mb-4 text-3xl" style={{ fontFamily: fontStack(t.fonts.display) }}>
          Music is the door
        </p>
        <Select
          label="Body text"
          value={t.fonts.body}
          options={opt(serifAndSans)}
          onChange={(v) => edit((x) => void (x.theme.fonts.body = v))}
        />
        <p className="-mt-2 mb-4" style={{ fontFamily: fontStack(t.fonts.body) }}>
          Learn, create, connect. Music, culture, community.
        </p>
        <Select
          label="Small labels and buttons"
          value={t.fonts.mono}
          options={opt(mono)}
          onChange={(v) => edit((x) => void (x.theme.fonts.mono = v))}
        />
        <p
          className="-mt-2 text-xs uppercase tracking-widest"
          style={{ fontFamily: fontStack(t.fonts.mono) }}
        >
          Enroll in class
        </p>
      </Card>

      <h2 className="mb-3 mt-8 font-display text-3xl">Sizes and shapes</h2>
      <Card>
        <Slider
          label="Text size (whole site)"
          value={t.textScale}
          min={0.85}
          max={1.25}
          step={0.01}
          format={(v) => `${Math.round(v * 100)}%`}
          onChange={(v) => edit((x) => void (x.theme.textScale = v))}
        />
        <Slider
          label="Heading size"
          value={t.headingScale}
          min={0.7}
          max={1.4}
          step={0.01}
          format={(v) => `${Math.round(v * 100)}%`}
          onChange={(v) => edit((x) => void (x.theme.headingScale = v))}
        />
        <Select
          label="Button shape"
          value={t.buttons}
          options={[
            ["pill", "Pill (fully round)"],
            ["soft", "Soft corners"],
            ["square", "Square"],
          ]}
          onChange={(v) => edit((x) => void (x.theme.buttons = v as typeof t.buttons))}
        />
      </Card>

      <h2 className="mb-3 mt-8 font-display text-3xl">Animation</h2>
      <Card>
        <Select
          label="Reveal style (headings and blocks as you scroll)"
          value={t.anim.style}
          options={[
            ["up", "Slide up"],
            ["fade", "Fade in"],
            ["zoom", "Zoom in"],
            ["none", "No animation"],
          ]}
          onChange={(v) => edit((x) => void (x.theme.anim.style = v as typeof t.anim.style))}
        />
        <Slider
          label="Animation speed"
          value={t.anim.speed}
          min={0.5}
          max={2}
          step={0.1}
          format={(v) => `${v.toFixed(1)}×`}
          onChange={(v) => edit((x) => void (x.theme.anim.speed = v))}
        />
        {effect("kenBurns", "Slow zoom on the hero photo")}
        {effect("smoothScroll", "Smooth scrolling")}
        {effect("curtain", "Intro curtain on first visit")}
        {effect("cursor", "Trailing cursor ring", "Desktop with a mouse only")}
        {effect("grain", "Fine paper grain over the pages")}
        {effect("rail", "Section guide on the right edge")}
        {effect("whatsapp", "Floating WhatsApp button")}
        <p className="text-xs text-ink/50">
          Each section can also override the reveal style in the Layout tab.
        </p>
      </Card>

      <Btn
        danger
        onClick={() =>
          confirm("Reset colours, fonts, sizes and animation to the original?") &&
          edit((x) => void (x.theme = structuredClone(defaultTheme)))
        }
      >
        Reset the whole design
      </Btn>
    </>
  );
}
