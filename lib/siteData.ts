import { defaultSite } from "./data/site";
import type { SiteData } from "./types";

// Combine saved data with the defaults, so settings added in later versions always have a value.
export function withDefaults(s: Partial<SiteData> | null | undefined): SiteData {
  const t = s?.theme;
  const d = defaultSite.theme;
  return {
    ...defaultSite,
    ...s,
    theme: {
      ...d,
      ...t,
      colors: { ...d.colors, ...t?.colors },
      fonts: { ...d.fonts, ...t?.fonts },
      anim: { ...d.anim, ...t?.anim },
      effects: { ...d.effects, ...t?.effects },
    },
    layout: s?.layout?.length ? s.layout : defaultSite.layout,
    pillars: {
      ...defaultSite.pillars,
      ...s?.pillars,
      items: s?.pillars?.items?.length ? s.pillars.items : defaultSite.pillars.items,
    },
    books: (s?.books ?? defaultSite.books).map((b) => ({
      ...b,
      samplePdf: b.samplePdf ?? "",
      excerptTitle: b.excerptTitle ?? "Read a sample",
      // Audiobooks are not sold, so the empty placeholder format from the first version is dropped.
      formats: (b.formats ?? []).filter(
        (f) => !(/^audio\s*-?\s*book/i.test(f.label) && !f.amazon && !f.ebay && !f.barnes)
      ),
    })),
  };
}
