"use client";
import Link from "next/link";
import { useSite } from "@/lib/site";
import Reveal from "./Reveal";
import FadeIn from "./FadeIn";
import Lines from "./Lines";
import Stats from "./Stats";
import Pillars from "./Pillars";
export default function Intro() {
  const { statement, principles, copy, person, path } = useSite();
  return (
    <>
      <section id="vision" className="bg-bone py-28 md:py-40">
        <div className="wrap">
          <p className="label mb-10 text-center text-ink/60">(01) Vision and philosophy</p>
          <Reveal
            text={statement}
            className="h-display mx-auto max-w-5xl text-center text-4xl !leading-[1.1] md:text-6xl"
          />
          <Pillars />
          <div className="mt-24 grid gap-px bg-ink/15 md:grid-cols-3">
            {principles.map((p, i) => (
              <FadeIn key={p.t}>
                <article className="group h-full border-t-2 border-transparent bg-bone py-10 transition duration-500 hover:border-marigold md:px-6">
                  <span className="label text-marigold">0{i + 1}</span>
                  <h3 className="h-display mt-6 text-4xl">{p.t}</h3>
                  <p className="mt-4 leading-relaxed text-ink/70">{p.d}</p>
                </article>
              </FadeIn>
            ))}
          </div>
          <div className="mt-24 grid gap-14 md:grid-cols-12">
            <div className="md:col-span-7">
              <h2 className="h-display text-5xl md:text-7xl">
                <Lines lines={["Our vision", "and mission"]} />
              </h2>
              <p className="mt-8 max-w-2xl text-justify text-lg leading-relaxed hyphens-none">
                {copy.vision}
              </p>
              <p className="mt-5 max-w-2xl text-justify leading-relaxed text-ink/65 hyphens-none">
                {copy.mission}
              </p>
              <Link href="/vision" className="btn mt-10">
                Read the full philosophy →
              </Link>
            </div>
            <aside className="md:col-span-5">
              <div className="bg-pine p-8 text-bone md:p-10">
                <p className="label text-marigold">The teacher</p>
                <h3 className="h-display mt-4 text-5xl">{person.name}</h3>
                <p className="mt-2 text-sm text-bone/60">{person.role}</p>
                <p className="mt-6 text-justify leading-relaxed text-bone/80 hyphens-none">
                  {person.bio}
                </p>
              </div>
            </aside>
          </div>
          <ol className="mt-24 grid border-y border-ink/15 md:grid-cols-4">
            {path.map((p, i) => (
              <li
                key={p.t}
                className={`py-8 md:px-6 ${i ? "md:border-l md:border-ink/15" : "md:pl-0"}`}
              >
                <span className="label text-ink/50">
                  Step {i + 1} · {p.s}
                </span>
                <p className="h-display mt-3 text-3xl">{p.t}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Stats />
    </>
  );
}
