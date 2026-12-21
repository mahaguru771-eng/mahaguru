import type { SiteData } from "@/lib/content";

// What every admin tab receives: the current site data and a function that edits a copy and saves it.
export interface TabProps {
  d: SiteData;
  edit: (fn: (x: SiteData) => void) => void;
  // Lets a tab point the live preview at a specific page or section.
  preview?: (path: string) => void;
}
