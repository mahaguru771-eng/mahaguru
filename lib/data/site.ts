import type { SiteData } from "../types";
import { defaultCopy, statement, principles, path, source, values, teachings } from "./philosophy";
import { welcome, contact } from "./school";
import { defaultInstruments } from "./instruments";
import { defaultBooks, bookDefaults } from "./books";
import { visionPage, classFlow } from "./visionPage";
import { faqs, voices } from "./faqs";
import { pillars } from "./pillars";
import { defaultTheme } from "./theme";
import { defaultLayout } from "./layout";

// Everything the website shows, assembled in one place. The admin panel edits a copy of this object.
export const defaultSite: SiteData = {
  brand: { name: "Maha Guru", logo: "/images/logo.jpg" },
  hero: {
    notice: "Now accepting new students. Limited seats available.",
    title1: "Maha",
    title2: "Guru",
    subtitle: "School of Music & Cultural Arts. Learn, create, connect.",
    cta: "Meet the instruments",
    video: "",
    image: "/images/hero.jpg",
  },
  statement,
  principles,
  copy: defaultCopy,
  person: {
    name: "Yussouf Man Shrestha",
    role: "A seeker, a creator, a messenger (साधक, सर्जक, सन्देशवाहक)",
    bio: "With over 19 years of teaching and performance experience, Yussouf follows eternal truth in a modern way, through music and awareness. His creation, Raag Dhwani, helps people practise, transform, find inner peace and spread wisdom to the world.",
  },
  teachings,
  path,
  source,
  values,
  stats: [
    { v: 19, s: "+", l: "years of teaching and performance" },
    { v: 4, s: "", l: "instruments, with more on special request" },
    { v: 0, s: "All ages", l: "children, teens and adults" },
    { v: 0, s: "Online + in person", l: "individual and group lessons" },
  ],
  academy: { title1: "Learn the", title2: "instruments", welcome },
  instruments: defaultInstruments.map((i) => ({
    ...i,
    demoVideo: "",
    demoNote: "A short demo class for this instrument.",
  })),
  books: defaultBooks.map((b) => ({ ...b, ...bookDefaults })),
  booksIntro:
    "Written by Yussouf Man Shrestha. Pick your format and we send you to the store of your choice.",
  shop: {
    title: "The shop is being tuned.",
    text: "Acoustic gear and literature accessories are on the way.",
  },
  contact,
  footerNote: "Building community through music",
  faqs,
  voices,
  pillars,
  theme: defaultTheme,
  layout: defaultLayout,
  visionPage,
  classFlow,
};
