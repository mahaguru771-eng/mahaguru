import type { MetadataRoute } from "next";
import { defaultSite } from "@/lib/content";

// Set NEXT_PUBLIC_SITE_URL in .env.local to the real domain before launch.
const base = process.env.NEXT_PUBLIC_SITE_URL || "https://themahaguru.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/vision",
    "/books",
    ...defaultSite.instruments.map((i) => `/academy/${i.id}`),
    ...defaultSite.books.map((b) => `/books/${b.id}`),
  ];
  return paths.map((p) => ({ url: base + p, lastModified: new Date() }));
}
