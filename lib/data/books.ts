import type { Book } from "../types";

// Starting content for the books. Covers, sample PDFs and buy links are added from the admin panel.
export const defaultBooks: Omit<Book, "excerptTitle" | "samplePdf" | "formats">[] = [
  {
    id: "b1",
    title: "Raag Dhwani",
    author: "Yussouf Man Shrestha",
    cover: "",
    description:
      "The practice at the centre of Maha Guru. Raag Dhwani explains how sacred music, raag, bhajan and sound vibration calm the mind and create positive energy. It walks the reader from the first note to a steady daily practice, showing how a calm mind lets the inner guru speak.",
    details: [
      "Subject: Music and meditation",
      "Language: English",
      "Also in Nepali and Hindi terms",
      "Best for: students and seekers",
    ],
  },
  {
    id: "b2",
    title: "The Guru Within",
    author: "Yussouf Man Shrestha",
    cover: "",
    description:
      "A guide to the path set out in the Universal Path poster: the seeker, the practice, the realization and complete peace. It treats the Maha Guru as the wisdom each person already carries, and offers right understanding, right practice, right living and right liberation as a way to live it.",
    details: [
      "Subject: Philosophy and practice",
      "Language: English",
      "Format options: print and digital",
      "Best for: all paths, all beliefs",
    ],
  },
];

export const bookDefaults = {
  excerptTitle: "Read a sample",
  samplePdf: "",
  formats: [
    { label: "Hardcover", amazon: "", ebay: "", barnes: "" },
    { label: "E-Book", amazon: "", ebay: "", barnes: "" },
  ],
};
