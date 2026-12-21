// Shared shapes for everything the site and the admin panel read and write.

// Copy transcribed from the Maha Guru flyer, the "Universal Path" poster and the Yussouf Man Shrestha infographic, then expanded.
export interface Instrument {
  id: string;
  name: string;
  image: string;
  history: string;
  origin: string;
  level: string;
  format: string;
  learn: string[];
  price: string;
  nextBatch: string;
  batchFull: boolean;
  demoVideo: string;
  demoNote: string;
  demoFx?: VideoFx;
}

// One purchase option for a book (for example Hardcover or E-Book) and where to buy it.
export interface BookFormat {
  label: string;
  amazon: string;
  ebay: string;
  barnes?: string; // Barnes & Noble
}

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  details: string[];
  excerptTitle: string; // heading above the sample
  samplePdf: string; // uploaded PDF (or link) that visitors read inside the page; empty hides the sample
  formats: BookFormat[];
}

// Framing and trim settings applied to a video at playback; x/y are the focal point in percent, end 0 means play to the end.
export interface VideoFx {
  x: number;
  y: number;
  zoom: number;
  start: number;
  end: number;
  rot?: number;
  loop?: boolean;
}

export interface SiteCopy {
  vision: string;
  mission: string;
}

export interface Contact {
  address: string;
  phone: string;
  email: string;
  site: string;
  fb: string;
  ig: string;
  wa: string;
}

// The "Learn · Create · Connect" section on the home page: one optional photo plus three short lines.
export interface Pillars {
  image: string;
  caption: string;
  items: { t: string; d: string }[];
}

export type ColorKey = "ink" | "pine" | "moss" | "mist" | "bone" | "sand" | "marigold" | "clay";
export type AnimStyle = "up" | "fade" | "zoom" | "none";

// Site-wide look: palette, fonts, sizes, button shape and motion. Applied as CSS variables.
export interface Theme {
  colors: Record<ColorKey, string>;
  fonts: { display: string; body: string; mono: string };
  textScale: number;
  headingScale: number;
  buttons: "pill" | "soft" | "square";
  anim: { style: AnimStyle; speed: number };
  effects: {
    smoothScroll: boolean;
    cursor: boolean;
    curtain: boolean;
    grain: boolean;
    kenBurns: boolean;
    whatsapp: boolean;
    rail: boolean;
  };
}

// Per-section overrides chosen in the layout builder. Anything left empty inherits the site-wide theme.
export interface SectionStyle {
  bg?: string;
  fg?: string;
  headingColor?: string;
  align?: "left" | "center" | "right";
  headingFont?: string;
  bodyFont?: string;
  headingScale?: number;
  textScale?: number;
  spaceTop?: number;
  spaceBottom?: number;
  anim?: AnimStyle;
}

export type BuiltInBlock = "hero" | "intro" | "academy" | "books" | "voices" | "faq" | "contact";
export type CustomBlockType =
  | "text"
  | "imageText"
  | "quote"
  | "gallery"
  | "video"
  | "cta"
  | "spacer";
export type BlockType = BuiltInBlock | CustomBlockType;

// Content for the custom blocks (built-in sections get their content from the other admin tabs).
export interface BlockData {
  eyebrow?: string;
  heading?: string;
  body?: string;
  image?: string;
  imageSide?: "left" | "right";
  buttonLabel?: string;
  buttonUrl?: string;
  quote?: string;
  author?: string;
  images?: string[];
  columns?: number;
  video?: string;
  videoFx?: VideoFx;
  height?: number;
}

// One section of the home page. The order of these in SiteData.layout is the order on the page.
export interface Block {
  id: string;
  type: BlockType;
  hidden?: boolean;
  style?: SectionStyle;
  data?: BlockData;
}

export interface SiteData {
  brand: { name: string; logo: string };
  hero: {
    notice: string;
    title1: string;
    title2: string;
    subtitle: string;
    cta: string;
    video: string;
    image: string;
    videoFx?: VideoFx;
  };
  statement: string;
  principles: { t: string; d: string }[];
  copy: SiteCopy;
  person: { name: string; role: string; bio: string };
  teachings: string[];
  path: { n: string; t: string; d: string; s: string }[];
  source: string;
  values: string[];
  stats: { v: number; s: string; l: string }[];
  academy: { title1: string; title2: string; welcome: string[] };
  instruments: Instrument[];
  books: Book[];
  booksIntro: string;
  shop: { title: string; text: string };
  contact: Contact;
  footerNote: string;
  faqs: { q: string; a: string }[];
  voices: { name: string; role: string; quote: string }[];
  pillars: Pillars;
  theme: Theme;
  layout: Block[];
  visionPage: {
    portrait: string;
    banner: string;
    intro: string;
    figureCaption: string;
    pyramidIntro: string;
    sections: { title: string; body: string }[];
  };
  classFlow: { intro: string; steps: { t: string; d: string }[] };
}
