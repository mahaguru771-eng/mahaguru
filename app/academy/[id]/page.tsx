"use client";
import Pic from "@/components/Pic";
import { useTitle } from "@/lib/useTitle";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import FadeIn from "@/components/FadeIn";
import Lines from "@/components/Lines";
import EnrollForm from "@/components/EnrollForm";
import FxVideo from "@/components/FxVideo";
import { VideoFx } from "@/lib/content";
import { useSite } from "@/lib/site";
import { useMedia } from "@/lib/media";
function Demo({ src, note, fx }: { src: string; note: string; fx?: VideoFx }) {
  const u = useMedia(src);
  return (
    <figure>
      {u ? (
        <div className="aspect-video w-full overflow-hidden bg-black">
          <FxVideo
            key={u}
            src={u}
            fx={fx}
            controls
            className={`h-full w-full ${fx && (fx.zoom !== 1 || fx.x !== 50 || fx.y !== 50 || (fx.rot || 0) !== 0) ? "object-cover" : "object-contain"}`}
          />
        </div>
      ) : (
        <div className="grid aspect-video place-items-center border border-bone/20 p-8 text-center text-bone/60">
          <p className="h-display text-5xl">Demo class coming soon</p>
        </div>
      )}
      {note && <figcaption className="label mt-4 text-bone/50">{note}</figcaption>}
    </figure>
  );
}
export default function InstrumentPage() {
  const { id } = useParams<{ id: string }>();
  const s = useSite();
  const i = s.instruments.find((x) => x.id === id);
  useTitle(i ? `${i.name} classes | ${s.brand.name}` : `Instrument not found | ${s.brand.name}`);
  const [sel, setSel] = useState(i?.name || "");
  if (!i)
    return (
      <Shell>
        <div className="wrap pb-32 pt-48 text-center">
          <h1 className="h-display text-6xl">Instrument not found</h1>
          <Link href="/#academy" className="btn mt-8">
            Back to the academy
          </Link>
        </div>
      </Shell>
    );
  const idx = s.instruments.findIndex((x) => x.id === i.id),
    next = s.instruments[(idx + 1) % s.instruments.length];
  return (
    <Shell>
      <section
        className="relative overflow-hidden bg-ink pb-20 pt-36 text-bone"
        style={{
          backgroundImage:
            "radial-gradient(45% 55% at 72% 50%,rgba(211,166,80,.15),transparent 70%)",
        }}
      >
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="label text-bone/50">
            <Link href="/" className="hover:text-marigold">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/#academy" className="hover:text-marigold">
              Music Academy
            </Link>{" "}
            / {i.name}
          </nav>
          <div className="relative mt-10 grid items-center gap-8 md:grid-cols-12">
            <div className="relative z-10 md:col-span-7">
              <span className="label text-marigold">
                0{idx + 1} · {i.origin}
              </span>
              <h1 className="h-display mt-5 text-7xl md:text-[9.5vw]">
                <Lines lines={[i.name]} />
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/75">{i.history}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#demo" className="btn">
                  Watch the demo class →
                </a>
                <a href="#enroll" className="btn-line">
                  Enroll now
                </a>
              </div>
            </div>
            <div className="relative grid place-items-center md:col-span-5">
              <Pic
                src={i.image}
                alt={i.name}
                className="max-h-[480px] w-auto max-w-full object-contain drop-shadow-[0_40px_40px_rgba(0,0,0,.6)]"
              />
            </div>
          </div>
          <dl className="spec mt-16 grid gap-x-8 border-t border-bone/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt>Level</dt>
              <dd>{i.level}</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>{i.format}</dd>
            </div>
            <div>
              <dt>Tuition</dt>
              <dd>{i.price}</dd>
            </div>
            <div>
              <dt>Next batch</dt>
              <dd>{i.batchFull ? `Full. ${i.nextBatch}` : i.nextBatch}</dd>
            </div>
          </dl>
        </div>
      </section>
      <section id="demo" className="bg-ink pb-28 text-bone">
        <div className="wrap">
          <p className="label text-marigold">See a real class</p>
          <h2 className="h-display mb-10 mt-4 text-5xl md:text-7xl">Demo class</h2>
          <Demo src={i.demoVideo || ""} note={i.demoNote || ""} fx={i.demoFx} />
        </div>
      </section>
      <section className="bg-sand py-28">
        <div className="wrap">
          <p className="label text-ink/60">How a class is taken</p>
          <h2 className="h-display mt-4 text-5xl md:text-7xl">Inside every lesson</h2>
          <p className="mt-5 max-w-xl text-ink/70">{s.classFlow.intro}</p>
          <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {s.classFlow.steps.map((st, k) => (
              <FadeIn key={k}>
                <li className="border-t border-ink/25 pt-6">
                  <span className="label text-clay">Step {String(k + 1).padStart(2, "0")}</span>
                  <h3 className="h-display mt-3 text-3xl">{st.t}</h3>
                  <p className="mt-3 leading-relaxed text-ink/70">{st.d}</p>
                </li>
              </FadeIn>
            ))}
          </ol>
        </div>
      </section>
      <section className="wrap py-28">
        <p className="label text-ink/60">Curriculum</p>
        <h2 className="h-display mt-4 text-5xl md:text-7xl">What you will learn</h2>
        <ul className="mt-12 grid gap-px bg-ink/15 md:grid-cols-2">
          {i.learn.map((l, k) => (
            <li key={l} className="flex gap-5 bg-bone py-6 pr-6 text-xl">
              <span className="label pt-2 text-clay">0{k + 1}</span>
              {l}
            </li>
          ))}
        </ul>
      </section>
      <EnrollForm items={s.instruments} sel={sel} setSel={setSel} />
      <Link href={`/academy/${next.id}`} className="group block bg-ink py-20 text-bone">
        <div className="wrap flex items-end justify-between">
          <div>
            <p className="label text-bone/50">Next instrument</p>
            <p className="h-display mt-3 text-6xl transition group-hover:italic group-hover:text-marigold md:text-9xl">
              {next.name}
            </p>
          </div>
          <span className="text-5xl text-marigold transition group-hover:rotate-45">↗</span>
        </div>
      </Link>
    </Shell>
  );
}
