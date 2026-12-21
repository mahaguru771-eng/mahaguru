"use client";
import { useState } from "react";
import { useSite } from "@/lib/site";
import Lines from "./Lines";

// Frequently asked questions as an accordion. Also published as FAQ structured data so search engines can show the answers.
export default function Faq() {
  const { faqs } = useSite();
  const [open, setOpen] = useState(0);
  if (!faqs.length) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="bg-bone py-28 md:py-36">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="wrap grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-ink/60">Questions</p>
          <h2 className="h-display mt-6 text-6xl md:text-8xl">
            <Lines
              lines={[
                "Good to",
                <span key="k" className="italic text-clay">
                  know
                </span>,
              ]}
            />
          </h2>
          <p className="mt-6 max-w-sm text-ink/70">
            Cannot find your answer?{" "}
            <a href="#contact" className="underline decoration-marigold underline-offset-4">
              Get in touch
            </a>
            .
          </p>
        </div>
        <ul className="border-b border-ink/15 md:col-span-7">
          {faqs.map((f, i) => (
            <li key={i} className="border-t border-ink/15">
              <button
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="h-display text-2xl md:text-3xl">{f.q}</span>
                <span
                  aria-hidden
                  className={`text-3xl text-clay transition-transform duration-500 ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              <div
                className={`grid transition-all duration-500 ${open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}
              >
                <p className="overflow-hidden text-lg leading-relaxed text-ink/75">{f.a}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
