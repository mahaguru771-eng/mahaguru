"use client";
import { useSite } from "@/lib/site";
import type { BuiltInBlock } from "@/lib/types";
import SectionWrap from "./SectionWrap";
import CustomBlock from "./blocks/CustomBlock";
import Hero from "./Hero";
import Intro from "./Intro";
import Academy from "./Academy";
import Books from "./Books";
import Voices from "./Voices";
import Faq from "./Faq";
import Contact from "./Contact";

const BUILT_IN: Record<BuiltInBlock, React.ComponentType> = {
  hero: Hero,
  intro: Intro,
  academy: Academy,
  books: Books,
  voices: Voices,
  faq: Faq,
  contact: Contact,
};

// The home page: the saved layout rendered top to bottom. Hidden sections are skipped.
export default function HomeSections() {
  const { layout } = useSite();
  return (
    <>
      {layout
        .filter((b) => !b.hidden)
        .map((b) => {
          const Built = BUILT_IN[b.type as BuiltInBlock];
          return (
            <SectionWrap key={b.id} block={b}>
              {Built ? <Built /> : <CustomBlock block={b} />}
            </SectionWrap>
          );
        })}
    </>
  );
}
