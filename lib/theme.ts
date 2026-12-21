import type { ColorKey, Theme } from "./types";

export const COLOR_LABELS: Record<ColorKey, { label: string; hint: string }> = {
  ink: { label: "Dark", hint: "Dark sections, header, footer and main text" },
  pine: { label: "Deep accent", hint: "Stats band, shop band and dark cards" },
  moss: { label: "Soft neutral", hint: "Quiet details and soft grey tones" },
  mist: { label: "Soft background", hint: "The Music Academy section" },
  bone: { label: "Light background", hint: "The main page background" },
  sand: { label: "Warm background", hint: "Books section and alternate bands" },
  marigold: { label: "Highlight", hint: "Buttons, lines and highlights" },
  clay: { label: "Accent text", hint: "Italic words and small labels on light areas" },
};

export interface FontOption {
  name: string;
  kind: "serif" | "sans-serif" | "monospace";
  spec?: string; // Google Fonts family parameter; fonts without one are system fonts
  css?: string;
}

// Curated list. Each spec is a valid Google Fonts request, so any choice loads correctly.
export const FONTS: FontOption[] = [
  { name: "Instrument Serif", kind: "serif", spec: "Instrument+Serif:ital@0;1" },
  {
    name: "Playfair Display",
    kind: "serif",
    spec: "Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500",
  },
  {
    name: "Cormorant Garamond",
    kind: "serif",
    spec: "Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500",
  },
  { name: "Fraunces", kind: "serif", spec: "Fraunces:ital,wght@0,400;0,500;0,600;1,400;1,500" },
  { name: "DM Serif Display", kind: "serif", spec: "DM+Serif+Display:ital@0;1" },
  {
    name: "Bodoni Moda",
    kind: "serif",
    spec: "Bodoni+Moda:ital,wght@0,400;0,500;0,600;1,400;1,500",
  },
  { name: "Cinzel", kind: "serif", spec: "Cinzel:wght@400;500;600;700" },
  { name: "Marcellus", kind: "serif", spec: "Marcellus" },
  {
    name: "Libre Baskerville",
    kind: "serif",
    spec: "Libre+Baskerville:ital,wght@0,400;0,700;1,400",
  },
  { name: "Lora", kind: "serif", spec: "Lora:ital,wght@0,400;0,500;0,600;1,400" },
  {
    name: "Source Serif 4",
    kind: "serif",
    spec: "Source+Serif+4:ital,wght@0,400;0,500;0,600;1,400",
  },
  { name: "Inter Tight", kind: "sans-serif", spec: "Inter+Tight:wght@300;400;500;600" },
  { name: "Inter", kind: "sans-serif", spec: "Inter:wght@300;400;500;600" },
  { name: "Manrope", kind: "sans-serif", spec: "Manrope:wght@300;400;500;600" },
  { name: "DM Sans", kind: "sans-serif", spec: "DM+Sans:wght@300;400;500;600" },
  { name: "Outfit", kind: "sans-serif", spec: "Outfit:wght@300;400;500;600" },
  { name: "Plus Jakarta Sans", kind: "sans-serif", spec: "Plus+Jakarta+Sans:wght@300;400;500;600" },
  { name: "Poppins", kind: "sans-serif", spec: "Poppins:wght@300;400;500;600" },
  { name: "Montserrat", kind: "sans-serif", spec: "Montserrat:wght@300;400;500;600" },
  { name: "IBM Plex Mono", kind: "monospace", spec: "IBM+Plex+Mono:wght@400;500" },
  { name: "JetBrains Mono", kind: "monospace", spec: "JetBrains+Mono:wght@400;500" },
  { name: "Space Mono", kind: "monospace", spec: "Space+Mono:ital,wght@0,400;0,700;1,400" },
  { name: "DM Mono", kind: "monospace", spec: "DM+Mono:wght@400;500" },
  { name: "System serif", kind: "serif", css: "Georgia, 'Times New Roman', serif" },
  {
    name: "System sans",
    kind: "sans-serif",
    css: "system-ui, -apple-system, 'Segoe UI', sans-serif",
  },
];

export const fontStack = (name?: string) => {
  if (!name) return "";
  const f = FONTS.find((x) => x.name === name);
  return f?.css ?? `"${name}", ${f?.kind ?? "sans-serif"}`;
};

// Google Fonts stylesheet address for a font (none for system fonts).
export function fontHref(name?: string) {
  const f = FONTS.find((x) => x.name === name);
  return f?.spec ? `https://fonts.googleapis.com/css2?family=${f.spec}&display=swap` : null;
}

// Adds the Google Fonts stylesheet for a font the first time it is used.
export function ensureFont(name?: string) {
  const href = fontHref(name);
  if (!href || typeof document === "undefined") return;
  const id = `font-${String(name).replace(/\s+/g, "-")}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
}

// "#D3A650" -> "211 166 80", the form Tailwind's colour variables use.
export function hexToTriplet(hex: string) {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.replace(/./g, "$&$&") : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n) || full.length !== 6
    ? "0 0 0"
    : `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
}

const RADIUS = { pill: "9999px", soft: "14px", square: "2px" };

// The same variables as applyTheme, for the server to put on <html> so a saved theme is there from the first paint.
export function themeToCssVars(t: Theme): Record<string, string> {
  const vars: Record<string, string> = {
    "--font-display": fontStack(t.fonts.display),
    "--font-body": fontStack(t.fonts.body),
    "--font-mono": fontStack(t.fonts.mono),
    "--text-scale": String(t.textScale),
    "--h-scale": String(t.headingScale),
    "--btn-radius": RADIUS[t.buttons],
  };
  (Object.keys(t.colors) as ColorKey[]).forEach(
    (k) => (vars[`--c-${k}`] = hexToTriplet(t.colors[k]))
  );
  return vars;
}

// Writes the theme onto the page as CSS variables. Tailwind's colours and fonts read these, so everything updates at once.
export function applyTheme(t: Theme) {
  const root = document.documentElement.style;
  (Object.keys(t.colors) as ColorKey[]).forEach((k) =>
    root.setProperty(`--c-${k}`, hexToTriplet(t.colors[k]))
  );
  root.setProperty("--font-display", fontStack(t.fonts.display));
  root.setProperty("--font-body", fontStack(t.fonts.body));
  root.setProperty("--font-mono", fontStack(t.fonts.mono));
  root.setProperty("--text-scale", String(t.textScale));
  root.setProperty("--h-scale", String(t.headingScale));
  root.setProperty("--btn-radius", RADIUS[t.buttons]);
  [t.fonts.display, t.fonts.body, t.fonts.mono].forEach(ensureFont);
}

export const BLOCK_LABELS: Record<string, string> = {
  hero: "Hero (landing banner)",
  intro: "Vision and numbers",
  academy: "Music Academy",
  books: "Books",
  voices: "Student voices",
  faq: "Questions (FAQ)",
  contact: "Shop teaser and contact",
  text: "Text",
  imageText: "Image and text",
  quote: "Quote banner",
  gallery: "Photo gallery",
  video: "Video",
  cta: "Call to action",
  spacer: "Empty space",
};
