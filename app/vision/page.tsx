"use client";
import Pic from "@/components/Pic";
import { useTitle } from "@/lib/useTitle";
import Link from "next/link";
import Shell from "@/components/Shell";
import FadeIn from "@/components/FadeIn";
import Lines from "@/components/Lines";
import Pyramid from "@/components/Pyramid";
import { useSite } from "@/lib/site";
export default function VisionPage() {
  const s = useSite();
  useTitle(`Vision and philosophy | ${s.brand.name}`);
  const v = s.visionPage;
  return (
    <Shell>
      <section className="relative overflow-hidden bg-ink pb-28 pt-40 text-bone">
        {/* Real mountain photo, converted to a navy monotone with a luminosity blend so it stays inside the palette */}
        <Pic
          src={v.banner}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-45 mix-blend-luminosity"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/30 to-ink" />
        <div className="wrap relative grid items-center gap-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <nav aria-label="Breadcrumb" className="label text-bone/60">
              <Link href="/" className="hover:text-marigold">
                Home
              </Link>{" "}
              / Vision and philosophy
            </nav>
            <h1 className="h-display mt-8 text-6xl md:text-[7.5vw]">
              <Lines
                lines={[
                  "A universal path",
                  <span key="x" className="italic text-marigold">
                    for all humanity
                  </span>,
                ]}
              />
            </h1>
            <p className="mt-10 max-w-xl text-justify text-xl leading-relaxed text-bone/85 hyphens-none">
              {v.intro}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#path" className="btn">
                See the path →
              </a>
              <Link href="/#enroll" className="btn-line">
                Enroll in class
              </Link>
            </div>
          </div>
          <figure className="md:col-span-5">
            <div className="mx-auto max-w-sm rounded-t-[999px] border border-marigold/50 p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-pine">
                {v.portrait ? (
                  <img
                    src={v.portrait}
                    alt={s.person.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="grid h-full place-items-center text-center text-bone/60">
                    <div>
                      <Pic
                        src={s.brand.logo}
                        alt=""
                        className="mx-auto h-16 w-16 rounded-full object-cover"
                      />
                      <p className="label mt-4">Portrait of Maha Guru</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <figcaption className="label mt-5 text-center text-bone/70">
              {v.figureCaption}
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="border-y border-marigold/30 bg-pine py-16 text-center text-bone">
        <p className="label text-marigold">The guiding line</p>
        <p className="h-display mx-auto mt-5 max-w-4xl px-6 text-3xl italic md:text-5xl">
          Music is the door. Maha Guru is the guide. Enlightenment is the destination.
        </p>
      </section>
      {v.sections.map((x, i) => (
        <section key={i} className={`${i % 2 ? "bg-sand" : "bg-bone"} py-24 md:py-32`}>
          <FadeIn>
            <div className="mx-auto max-w-3xl px-6 text-center">
              <span className="label text-clay">
                {String(i + 1).padStart(2, "0")} / {String(v.sections.length).padStart(2, "0")}
              </span>
              <h2 className="h-display mt-5 text-4xl md:text-6xl">{x.title}</h2>
              <div className="mx-auto my-9 h-px w-16 bg-marigold" />
              <div className="space-y-6 text-justify text-lg leading-[1.85] text-ink/80 hyphens-none [text-align-last:left]">
                {x.body.split(/\n\s*\n/).map((para, k) => (
                  <p
                    key={k}
                    className={
                      k === 0
                        ? "first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[.8] first-letter:text-clay"
                        : ""
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>
        </section>
      ))}
      <section id="path" className="bg-ink py-28 text-bone">
        <div className="wrap">
          <div className="mx-auto max-w-3xl text-center">
            <p className="label text-marigold">The universal path</p>
            <h2 className="h-display mt-5 text-5xl md:text-7xl">
              Four steps, one living transformation
            </h2>
            <p className="mt-6 text-lg text-bone/70">{v.pyramidIntro}</p>
          </div>
          <div className="mt-16">
            <Pyramid tiers={s.path} values={s.values} />
          </div>
          <p className="mx-auto mt-14 max-w-3xl border-t border-bone/15 pt-8 text-justify text-lg leading-relaxed text-bone/75 hyphens-none [text-align-last:center]">
            {s.source}
          </p>
        </div>
      </section>
      <section className="bg-bone py-28">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="label text-ink/60">The teacher</p>
          <h2 className="h-display mt-4 text-6xl md:text-7xl">{s.person.name}</h2>
          <p className="mt-3 text-clay">{s.person.role}</p>
          <div className="mx-auto my-9 h-px w-16 bg-marigold" />
          <p className="mx-auto max-w-2xl text-justify text-lg leading-[1.85] text-ink/80 hyphens-none [text-align-last:center]">
            {s.person.bio}
          </p>
          <p className="label mt-14 text-ink/60">The teachings</p>
          <ul className="mx-auto mt-5 flex max-w-2xl flex-wrap justify-center gap-3">
            {s.teachings.map((t) => (
              <li key={t} className="border border-ink/20 px-5 py-3 text-lg">
                {t}
              </li>
            ))}
          </ul>
          <p className="label mt-12 text-ink/60">Universal values</p>
          <ul className="mx-auto mt-5 flex max-w-3xl flex-wrap justify-center gap-2">
            {s.values.map((t) => (
              <li key={t} className="rounded-full border border-marigold/60 px-4 py-2 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="relative overflow-hidden bg-ink py-32 text-center text-bone">
        <img
          src="/images/mountain-dawn.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/50 to-ink" />
        <div className="relative">
          <h2 className="h-display px-6 text-6xl md:text-9xl">
            Begin where <span className="italic text-marigold">you are.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-bone/75">
            No experience required. Everyone is welcome.
          </p>
          <Link href="/#academy" className="btn mt-10">
            Choose an instrument →
          </Link>
        </div>
      </section>
    </Shell>
  );
}
