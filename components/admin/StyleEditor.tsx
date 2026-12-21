"use client";
import type { SectionStyle } from "@/lib/types";
import { FONTS } from "@/lib/theme";
import { ColorField, Select, Slider } from "./fields";

const headingFonts: [string, string][] = [
  ["", "Site default"],
  ...FONTS.filter((f) => f.kind !== "monospace").map((f): [string, string] => [f.name, f.name]),
];

// Per-section overrides: anything left on "Site default" follows the Design tab.
export default function StyleEditor({
  style,
  onChange,
}: {
  style: SectionStyle;
  onChange: (key: keyof SectionStyle, value: SectionStyle[keyof SectionStyle] | undefined) => void;
}) {
  const clear = (k: keyof SectionStyle) => () => onChange(k, undefined);
  return (
    <>
      <ColorField
        label="Background"
        value={style.bg}
        onChange={(v) => onChange("bg", v)}
        onClear={clear("bg")}
      />
      <ColorField
        label="Text color"
        value={style.fg}
        onChange={(v) => onChange("fg", v)}
        onClear={clear("fg")}
      />
      <ColorField
        label="Heading color"
        value={style.headingColor}
        onChange={(v) => onChange("headingColor", v)}
        onClear={clear("headingColor")}
      />
      <Select
        label="Text alignment"
        value={style.align ?? ""}
        options={[
          ["", "As designed"],
          ["left", "Left"],
          ["center", "Centered"],
          ["right", "Right"],
        ]}
        onChange={(v) => onChange("align", (v || undefined) as SectionStyle["align"])}
      />
      <Select
        label="Heading font"
        value={style.headingFont ?? ""}
        options={headingFonts}
        onChange={(v) => onChange("headingFont", v || undefined)}
      />
      <Select
        label="Body font"
        value={style.bodyFont ?? ""}
        options={headingFonts}
        onChange={(v) => onChange("bodyFont", v || undefined)}
      />
      <Slider
        label="Heading size"
        value={style.headingScale ?? 1}
        min={0.6}
        max={1.6}
        step={0.01}
        format={(v) => `${Math.round(v * 100)}%`}
        onChange={(v) => onChange("headingScale", v === 1 ? undefined : v)}
      />
      <Slider
        label="Text size"
        value={style.textScale ?? 1}
        min={0.8}
        max={1.4}
        step={0.01}
        format={(v) => `${Math.round(v * 100)}%`}
        onChange={(v) => onChange("textScale", v === 1 ? undefined : v)}
      />
      <Slider
        label="Extra space above"
        value={style.spaceTop ?? 0}
        min={0}
        max={240}
        step={10}
        format={(v) => `${v}px`}
        onChange={(v) => onChange("spaceTop", v || undefined)}
      />
      <Slider
        label="Extra space below"
        value={style.spaceBottom ?? 0}
        min={0}
        max={240}
        step={10}
        format={(v) => `${v}px`}
        onChange={(v) => onChange("spaceBottom", v || undefined)}
      />
      <Select
        label="Reveal animation"
        value={style.anim ?? ""}
        options={[
          ["", "Site default"],
          ["up", "Slide up"],
          ["fade", "Fade in"],
          ["zoom", "Zoom in"],
          ["none", "No animation"],
        ]}
        onChange={(v) => onChange("anim", (v || undefined) as SectionStyle["anim"])}
      />
    </>
  );
}
