import type { Instrument } from "../types";

// Starting content for the four instrument classes. Edited later in the admin panel.
export const defaultInstruments: Omit<Instrument, "demoVideo" | "demoNote">[] = [
  {
    id: "harmonium",
    name: "Harmonium",
    image: "/images/harmonium.png",
    history:
      "A hand-pumped reed organ that arrived in the subcontinent in the 19th century and became the heart of bhajan, kirtan and classical vocal practice. Its steady drone lets the singer hear every note of the raag.",
    origin: "Reed organ, adopted across India and Nepal",
    level: "Beginner to advanced",
    format: "Individual and group, in person or online",
    learn: [
      "Sa Re Ga Ma scale and fingering",
      "Accompanying bhajan and devotional songs",
      "Basics of raag and taal",
      "Reading and writing swarlipi",
    ],
    price: "Tuition is paid offline at enrollment",
    nextBatch: "Next batch: 1 December",
    batchFull: false,
  },
  {
    id: "tabla",
    name: "Tabla",
    image: "/images/tabla.png",
    history:
      "Two hand drums, the small dayan and the larger bayan, that speak a language of syllables called bol. The tabla keeps the taal, the rhythmic cycle, that all classical music rests on.",
    origin: "North Indian classical tradition",
    level: "Beginner to advanced",
    format: "Individual and group, in person or online",
    learn: [
      "Basic bols: Na, Tin, Dha, Ge",
      "Teental and other common taals",
      "Kaida, tihai and simple compositions",
      "Playing with vocal and instrumental music",
    ],
    price: "Tuition is paid offline at enrollment",
    nextBatch: "Next batch: 8 December",
    batchFull: true,
  },
  {
    id: "madal",
    name: "Madal",
    image: "/images/madal.png",
    history:
      "The double-headed barrel drum of Nepal, strapped at the waist and played with both palms. It carries folk songs, festivals and village dances across the Himalayan hills.",
    origin: "Nepali folk tradition",
    level: "No experience required",
    format: "Group lessons, with individual coaching on request",
    learn: [
      "Hand positions and tone production",
      "Common Nepali folk rhythms",
      "Keeping time in a group",
      "Accompanying folk and modern songs",
    ],
    price: "Tuition is paid offline at enrollment",
    nextBatch: "Next batch: 15 December",
    batchFull: false,
  },
  {
    id: "bansuri",
    name: "Bansuri (Flute)",
    image: "/images/bansuri.png",
    history:
      "A side-blown bamboo flute with six finger holes, tied in legend to Krishna. It rewards slow breath and careful listening more than speed, which makes it a meditation in itself.",
    origin: "Bamboo flute of the Indian subcontinent",
    level: "Beginner to advanced",
    format: "Individual lessons, in person or online",
    learn: [
      "Breath control and embouchure",
      "Fingering and the basic scale",
      "Alap and simple raag phrases",
      "Playing folk and devotional melodies",
    ],
    price: "Tuition is paid offline at enrollment",
    nextBatch: "Next batch: 1 December",
    batchFull: false,
  },
];
