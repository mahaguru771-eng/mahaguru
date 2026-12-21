"use client";
import { useSite } from "@/lib/site";
import FadeIn from "./FadeIn";

// "Learn · Create · Connect" from the flyer.
// - With a photo (for example a picture of a deity, uploaded in the admin): the photo sits in an arch beside the three lines.
// - Without one: the three words stand in a clean row, so nothing looks like an empty slot.
export default function Pillars() {
  const { pillars } = useSite();
  const { image, caption, items } = pillars;

  if (!image) {
    return (
      <div className="mx-auto mt-24 grid max-w-5xl md:grid-cols-3">
        {items.map((it, i) => (
          <FadeIn key={i}>
            <div className={`px-6 py-8 text-center ${i ? "md:border-l md:border-ink/15" : ""}`}>
              <p className="h-display text-5xl italic text-clay md:text-6xl">{it.t}</p>
              <p className="mx-auto mt-4 max-w-[16rem] leading-relaxed text-ink/70">{it.d}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto mt-24 grid max-w-6xl items-center gap-14 md:grid-cols-12">
      <div className="md:col-span-5">
        <FadeIn>
          <figure>
            <div className="mx-auto max-w-sm rounded-t-[999px] border border-marigold/70 p-2">
              <div className="aspect-[3/4] overflow-hidden rounded-t-[999px] bg-pine">
                <img src={image} alt={caption || ""} className="h-full w-full object-cover" />
              </div>
            </div>
            {caption && (
              <figcaption className="label mt-4 text-center text-ink/60">{caption}</figcaption>
            )}
          </figure>
        </FadeIn>
      </div>
      <ol className="border-y border-ink/15 md:col-span-7">
        {items.map((it, i) => (
          <li key={i} className={`py-9 ${i ? "border-t border-ink/15" : ""}`}>
            <FadeIn>
              <div className="grid grid-cols-[3.5rem_1fr] items-baseline gap-x-4">
                <span className="label text-clay">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <p className="h-display text-5xl md:text-6xl">{it.t}</p>
                  <p className="mt-3 max-w-md leading-relaxed text-ink/70">{it.d}</p>
                </div>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </div>
  );
}
