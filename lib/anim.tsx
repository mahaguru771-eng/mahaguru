"use client";
import { createContext, useContext } from "react";
import { useSite } from "./site";
import type { AnimStyle } from "./types";

// A section can override the site-wide reveal animation; components inside it read the effective style here.
const SectionAnim = createContext<AnimStyle | null>(null);
export const SectionAnimProvider = SectionAnim.Provider;

export function useAnim() {
  const { theme } = useSite();
  const override = useContext(SectionAnim);
  return { style: override ?? theme.anim.style, speed: theme.anim.speed || 1 };
}

// Starting (hidden) state of a revealed element for each animation style.
export function hiddenState(style: AnimStyle, distance: string): React.CSSProperties {
  if (style === "up") return { opacity: 0, transform: `translateY(${distance})` };
  if (style === "zoom") return { opacity: 0, transform: "scale(.92)" };
  if (style === "fade") return { opacity: 0 };
  return {};
}
