"use client";
import { useSite } from "@/lib/site";
import FadeIn from "./FadeIn";

// Student and parent quotes. Nothing is shown until real quotes are added in the admin panel.
export default function Voices() {
  const { voices } = useSite();
  if (!voices.length) return null;
  return (
    <section id="voices" className="bg-pine py-28 text-bone md:py-36">
      <div className="wrap">
        <p className="label text-marigold">Student voices</p>
        <h2 className="h-display mt-6 text-5xl md:text-7xl">In their words</h2>
        <div className="mt-16 grid gap-px bg-bone/15 md:grid-cols-3">
          {voices.map((v, i) => (
            <FadeIn key={i}>
              <figure className="flex h-full flex-col bg-pine p-8 md:p-10">
                <span aria-hidden className="h-display text-7xl leading-none text-marigold">
                  “
                </span>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed text-bone/90">
                  {v.quote}
                </blockquote>
                <figcaption className="mt-8 border-t border-bone/15 pt-5">
                  <p className="font-display text-2xl">{v.name}</p>
                  <p className="label mt-1 text-bone/60">{v.role}</p>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
