"use client";
import { useEffect } from "react";
import type { Block } from "@/lib/types";
import { SectionAnimProvider } from "@/lib/anim";
import { ensureFont, fontStack } from "@/lib/theme";

// Wraps one home-page section and applies whatever overrides the owner set for it in the layout builder:
// background, text and heading colours, alignment, fonts, sizes, spacing and reveal animation.
// The matching CSS rules live in globals.css (".s-bg", ".s-fg" and so on).
// True when a hex colour is dark enough that light text is needed on top of it.
const isDark = (hex: string) => {
  const h = hex.replace("#", "");
  if (h.length !== 6) return false;
  const n = parseInt(h, 16);
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255 < 0.55;
};

export default function SectionWrap({
  block,
  children,
}: {
  block: Block;
  children: React.ReactNode;
}) {
  const s = block.style ?? {};

  useEffect(() => {
    ensureFont(s.headingFont);
    ensureFont(s.bodyFont);
  }, [s.headingFont, s.bodyFont]);

  const vars: Record<string, string | number> = {};
  const classes: string[] = [];
  if (s.bg) (vars["--s-bg"] = s.bg), classes.push("s-bg", isDark(s.bg) ? "s-dark" : "s-light");
  // With a custom background but no chosen text colour, pick light or dark text so it is always readable.
  const fg =
    s.fg ?? (s.bg ? (isDark(s.bg) ? "rgb(var(--c-bone))" : "rgb(var(--c-ink))") : undefined);
  if (fg) (vars["--s-fg"] = fg), classes.push("s-fg");
  if (s.headingColor) (vars["--s-hc"] = s.headingColor), classes.push("s-hc");
  if (s.align) (vars["--s-al"] = s.align), classes.push("s-al", `s-al-${s.align}`);
  if (s.headingScale && s.headingScale !== 1)
    (vars["--s-hs"] = s.headingScale), classes.push("s-hs");
  if (s.textScale && s.textScale !== 1) (vars["--s-ts"] = s.textScale), classes.push("s-ts");
  if (s.headingFont) vars["--font-display"] = fontStack(s.headingFont);
  if (s.bodyFont) vars["--font-body"] = fontStack(s.bodyFont);

  return (
    <SectionAnimProvider value={s.anim ?? null}>
      <div
        id={`blk-${block.id}`}
        className={classes.join(" ")}
        style={
          {
            ...vars,
            // body text inherits its font from <body>, so the override is set directly on the wrapper
            fontFamily: s.bodyFont ? fontStack(s.bodyFont) : undefined,
            paddingTop: s.spaceTop || undefined,
            paddingBottom: s.spaceBottom || undefined,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </SectionAnimProvider>
  );
}
