"use client";
import Pic from "@/components/Pic";
import { useRef, useState } from "react";
import Link from "next/link";
import EnrollForm from "./EnrollForm";
import Lines from "./Lines";
import { useSite } from "@/lib/site";
import { sendForm } from "@/lib/store";
export default function Academy() {
  const { instruments: items, academy } = useSite();
  const [sel, setSel] = useState("");
  const [idx, setIdx] = useState(0);
  const [ask, setAsk] = useState(false);
  const [asked, setAsked] = useState(false);
  const n = items.length,
    go = (k: number) => setIdx(((k % n) + n) % n);
  const touch = useRef(0);
  async function request(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (await sendForm("new-course-request", d).catch(() => false)) setAsked(true);
  }
  return (
    <>
      <section id="academy" className="bg-mist text-ink">
        <div className="wrap py-28 md:py-36">
          <div className="flex flex-wrap items-end justify-between gap-10">
            <div>
              <p className="label text-ink/60">(02) Music Academy</p>
              <h2 className="h-display mt-6 text-7xl md:text-[8vw]">
                <Lines
                  lines={[
                    academy.title1,
                    <span key="x" className="italic text-clay">
                      {academy.title2}
                    </span>,
                  ]}
                />
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-ink/70">
                Over 19 years of teaching and performance experience. Choose an instrument to see
                how its classes run, watch a demo and enroll.
              </p>
              <button onClick={() => setAsk(true)} className="btn-line mt-6">
                Ask for a new course
              </button>
            </div>
          </div>
          {n > 0 && (
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Instruments"
              tabIndex={0}
              className="mt-16 outline-none"
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") go(idx + 1);
                if (e.key === "ArrowLeft") go(idx - 1);
              }}
              onTouchStart={(e) => {
                touch.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                const d = e.changedTouches[0].clientX - touch.current;
                if (Math.abs(d) > 50) go(idx + (d < 0 ? 1 : -1));
              }}
            >
              <div className="grid items-center gap-10 md:grid-cols-12">
                <div className="relative order-1 h-[320px] md:order-2 md:col-span-7 md:h-[520px]">
                  <span
                    aria-hidden
                    className="h-display pointer-events-none absolute -top-8 right-0 select-none text-[16vw] leading-none text-ink/[.07]"
                  >
                    0{idx + 1}
                  </span>
                  <div
                    aria-hidden
                    className="absolute left-1/2 top-1/2 aspect-square h-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bone/70"
                  />
                  {items.map((i, k) => (
                    <Pic
                      key={i.id}
                      src={i.image}
                      alt={k === idx ? i.name : ""}
                      className="absolute inset-0 h-full w-full object-contain p-6 drop-shadow-[0_30px_30px_rgba(18,27,51,.22)] transition-opacity duration-[900ms] ease-in-out"
                      style={{ opacity: k === idx ? 1 : 0 }}
                    />
                  ))}
                </div>
                <div className="order-2 grid md:order-1 md:col-span-5">
                  {items.map((i, k) => (
                    <div
                      key={i.id}
                      aria-hidden={k !== idx}
                      className={`[grid-area:1/1] transition-opacity duration-[900ms] ease-in-out ${k === idx ? "opacity-100" : "pointer-events-none opacity-0"}`}
                    >
                      <span className="label text-clay">
                        0{k + 1} / 0{n} · {i.origin}
                      </span>
                      <h3 className="h-display mt-4 text-6xl md:text-8xl">{i.name}</h3>
                      <p className="mt-6 max-w-md leading-relaxed text-ink/75">{i.history}</p>
                      <dl className="spec mt-8 grid max-w-md grid-cols-2 gap-x-6 border-t border-ink/15 pt-5">
                        <div>
                          <dt>Level</dt>
                          <dd>{i.level}</dd>
                        </div>
                        <div>
                          <dt>Next batch</dt>
                          <dd>{i.batchFull ? `Full. ${i.nextBatch}` : i.nextBatch}</dd>
                        </div>
                      </dl>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href={`/academy/${i.id}`}
                          tabIndex={k === idx ? 0 : -1}
                          className="btn"
                        >
                          Class details and demo →
                        </Link>
                        <a
                          href="#enroll"
                          tabIndex={k === idx ? 0 : -1}
                          onClick={() => setSel(i.name)}
                          className="btn-line"
                        >
                          Enroll
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-ink/15 pt-6">
                <div
                  role="tablist"
                  aria-label="Choose instrument"
                  className="flex flex-wrap gap-x-8 gap-y-3"
                >
                  {items.map((i, k) => (
                    <button
                      key={i.id}
                      role="tab"
                      aria-selected={k === idx}
                      onClick={() => go(k)}
                      className={`label border-b pb-2 transition duration-500 ${k === idx ? "border-marigold text-ink" : "border-transparent text-ink/45 hover:text-ink"}`}
                    >
                      0{k + 1} {i.name}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => go(idx - 1)}
                    aria-label="Previous instrument"
                    className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition hover:border-marigold hover:text-clay"
                  >
                    ←
                  </button>
                  <button
                    onClick={() => go(idx + 1)}
                    aria-label="Next instrument"
                    className="grid h-12 w-12 place-items-center rounded-full border border-ink/30 transition hover:border-marigold hover:text-clay"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="bg-pine text-bone">
          <div className="wrap grid gap-px py-16 sm:grid-cols-2 lg:grid-cols-3">
            {academy.welcome.map((w, i) => (
              <p key={w} className="border-bone/20 py-5 text-lg lg:border-t">
                <span className="label mr-3 text-marigold">0{i + 1}</span>
                {w}
              </p>
            ))}
          </div>
        </div>
      </section>
      <EnrollForm items={items} sel={sel} setSel={setSel} />
      {ask && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ask for a new course"
          className="fixed inset-0 z-[95] grid place-items-center bg-ink/70 p-6 backdrop-blur-sm"
          onClick={() => {
            setAsk(false);
            setAsked(false);
          }}
        >
          <form
            onSubmit={request}
            onClick={(e) => e.stopPropagation()}
            className="animate-rise w-full max-w-lg bg-bone p-8 text-ink md:p-10"
          >
            {asked ? (
              <>
                <p className="h-display text-4xl">Request received.</p>
                <p className="mt-3">We will get back to you about a new course.</p>
                <button
                  type="button"
                  onClick={() => {
                    setAsk(false);
                    setAsked(false);
                  }}
                  className="btn mt-6"
                >
                  Close
                </button>
              </>
            ) : (
              <>
                <h3 className="h-display text-5xl">Ask for a new course</h3>
                <p className="mt-3 text-sm text-ink/70">
                  Tell us which instrument or class you want. Additional instruments are available
                  on special request.
                </p>
                <div className="mt-6 grid gap-5">
                  <input
                    name="course"
                    required
                    placeholder="Course or instrument you want"
                    className="field"
                  />
                  <input name="name" required placeholder="Your name" className="field" />
                  <input
                    name="phone"
                    required
                    type="tel"
                    placeholder="Phone number"
                    className="field"
                  />
                  <textarea
                    name="note"
                    rows={2}
                    placeholder="Anything else (optional)"
                    className="field"
                  />
                  <div className="flex gap-3">
                    <button className="btn">Send request</button>
                    <button type="button" onClick={() => setAsk(false)} className="btn-line">
                      Cancel
                    </button>
                  </div>
                </div>
              </>
            )}
          </form>
        </div>
      )}
    </>
  );
}
