"use client";
import Link from "next/link";
import { useSite } from "@/lib/site";
import FadeIn from "./FadeIn";
import BookCover from "./BookCover";
import GetCopy from "./GetCopy";
import Lines from "./Lines";
export default function Books() {
  const { books, booksIntro } = useSite();
  return (
    <section id="books" className="bg-sand">
      <div className="wrap py-28 md:py-40">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="label text-ink/60">(03) Books and e-books</p>
            <h2 className="h-display mt-6 text-7xl md:text-[10vw]">
              <Lines
                lines={[
                  "Words for",
                  <span key="x" className="italic">
                    the path
                  </span>,
                ]}
              />
            </h2>
          </div>
          <p className="max-w-sm text-ink/70">{booksIntro}</p>
        </div>
        <div className="mt-20">
          {books.map((b, i) => (
            <FadeIn key={b.id}>
              <article className="grid items-center gap-12 border-t border-ink/20 py-20 md:grid-cols-12">
                <div className={`md:col-span-5 ${i % 2 ? "md:order-2" : ""}`}>
                  <Link href={`/books/${b.id}`} aria-label={`Open ${b.title}`} data-cursor>
                    <BookCover
                      b={b}
                      className="mx-auto max-w-md transition duration-700 hover:-translate-y-3"
                    />
                  </Link>
                </div>
                <div className={`md:col-span-7 ${i % 2 ? "md:pr-10" : "md:pl-10"}`}>
                  <span className="label text-clay">
                    0{i + 1} · By {b.author}
                  </span>
                  <h3 className="h-display mt-4 text-6xl md:text-8xl">{b.title}</h3>
                  <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80">
                    {b.description}
                  </p>
                  <ul className="mt-8 grid max-w-2xl gap-px border-y border-ink/15 sm:grid-cols-2">
                    {b.details.map((d) => (
                      <li key={d} className="py-3 text-sm text-ink/70">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10">
                    <GetCopy formats={b.formats} />
                  </div>
                  <Link href={`/books/${b.id}`} className="btn-line mt-8">
                    {b.samplePdf ? "Read a sample →" : "View book →"}
                  </Link>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
        <Link href="/books" className="btn mt-6">
          See all books →
        </Link>
      </div>
    </section>
  );
}
