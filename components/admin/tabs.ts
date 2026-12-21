// The editor tabs: key, label, and the page the live preview jumps to when the tab is opened.
export const tabs = [
  ["design", "Design", "/"],
  ["layout", "Layout", "/"],
  ["hero", "Brand & Hero", "/#top"],
  ["vision", "Home vision", "/#vision"],
  ["vpage", "Vision page", "/vision"],
  ["stats", "Numbers", "/#stats"],
  ["academy", "Academy", "/#academy"],
  ["classes", "Class pages", "/academy"],
  ["books", "Books", "/books"],
  ["faq", "FAQ & Voices", "/#faq"],
  ["contact", "Shop & Contact", "/#contact"],
  ["media", "Photos & videos", "/"],
  ["inbox", "Messages", ""],
] as const;

export type Tab = (typeof tabs)[number][0];
