import type { Theme } from "../types";

const effects = {
  smoothScroll: true,
  cursor: true,
  curtain: true,
  grain: true,
  kenBurns: true,
  whatsapp: true,
  rail: true,
};

// The current look of the site (heritage palette sampled from the temple photo).
export const defaultTheme: Theme = {
  colors: {
    ink: "#121B33",
    pine: "#1B2A4E",
    moss: "#7A86A8",
    mist: "#F1E5D0",
    bone: "#FBF6EC",
    sand: "#F0E2CB",
    marigold: "#D3A650",
    clay: "#A8472B",
  },
  fonts: { display: "Instrument Serif", body: "Inter Tight", mono: "IBM Plex Mono" },
  textScale: 1,
  headingScale: 1,
  buttons: "pill",
  anim: { style: "up", speed: 1 },
  effects,
};

// One-click starting points in the Design tab. Each sets colours and fonts only.
export const themePresets: { name: string; colors: Theme["colors"]; fonts: Theme["fonts"] }[] = [
  { name: "Heritage (current)", colors: defaultTheme.colors, fonts: defaultTheme.fonts },
  {
    name: "Midnight & gold",
    colors: {
      ink: "#0B0F1A",
      pine: "#151B2E",
      moss: "#8B93A5",
      mist: "#E9E6DF",
      bone: "#F6F3EC",
      sand: "#E3DED2",
      marigold: "#C9A24E",
      clay: "#8C6A3F",
    },
    fonts: { display: "Playfair Display", body: "Inter", mono: "IBM Plex Mono" },
  },
  {
    name: "Sage calm",
    colors: {
      ink: "#22302B",
      pine: "#3F5A4C",
      moss: "#9DB39A",
      mist: "#E4EBDF",
      bone: "#F7F5EC",
      sand: "#ECE6D6",
      marigold: "#C7A55A",
      clay: "#9A6240",
    },
    fonts: { display: "Fraunces", body: "Manrope", mono: "DM Mono" },
  },
  {
    name: "Ivory & terracotta",
    colors: {
      ink: "#2B1E1A",
      pine: "#4A2F27",
      moss: "#A58B7E",
      mist: "#F3E6D8",
      bone: "#FBF5EC",
      sand: "#EFDFCB",
      marigold: "#C58B3C",
      clay: "#A4452A",
    },
    fonts: { display: "Cormorant Garamond", body: "DM Sans", mono: "IBM Plex Mono" },
  },
  {
    name: "Clean modern",
    colors: {
      ink: "#111418",
      pine: "#1F2937",
      moss: "#94A3B8",
      mist: "#F1F5F9",
      bone: "#FFFFFF",
      sand: "#E8EDF2",
      marigold: "#D4A24C",
      clay: "#B45309",
    },
    fonts: { display: "Outfit", body: "Inter", mono: "JetBrains Mono" },
  },
];
