// Single import point for site data and types: `import { defaultSite, SiteData } from "@/lib/content"`.
export * from "./types";
export { defaultSite } from "./data/site";
export { pillars } from "./data/pillars";
export { defaultTheme, themePresets } from "./data/theme";
export { defaultLayout } from "./data/layout";
export { defaultInstruments } from "./data/instruments";
export { defaultBooks, bookDefaults } from "./data/books";
export {
  defaultCopy,
  statement,
  principles,
  path,
  source,
  values,
  teachings,
} from "./data/philosophy";
export { welcome, contact } from "./data/school";
export { visionPage, classFlow } from "./data/visionPage";
