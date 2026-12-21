import type { Block } from "../types";

// The home page as it ships: these sections in this order. The owner reorders, hides, restyles or adds to them.
export const defaultLayout: Block[] = [
  { id: "hero", type: "hero" },
  { id: "intro", type: "intro" },
  { id: "academy", type: "academy" },
  { id: "books", type: "books" },
  { id: "voices", type: "voices" },
  { id: "faq", type: "faq" },
  { id: "contact", type: "contact" },
];
