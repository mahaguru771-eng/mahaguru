"use client";
import { useTitle } from "@/lib/useTitle";
import Link from "next/link";
import Shell from "@/components/Shell";
import BookCover from "@/components/BookCover";
import FadeIn from "@/components/FadeIn";
import Lines from "@/components/Lines";
import { useSite } from "@/lib/site";
export default function BooksPage() {
  const { books, booksIntro, brand } = useSite();
  useTitle(`Books | ${brand.name}`);
  return (
    <Shell>
      <section className="bg-ink pb-20 pt-40 text-bone">
        <div className="wrap">
          <nav className="label text-bone/50" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-marigold">
              Home
            </Link>{" "}
            / Books
          </nav>
          <h1 className="h-display mt-8 text-7xl md:text-[10vw]">
            <Lines
              lines={[
                "Words for",
                <span key="x" className="italic text-marigold">
                  the path
                </span>,
              ]}
            />
          </h1>
          <p className="mt-8 max-w-xl text-lg text-bone/70">{booksIntro}</p>
        </div>
      </section>
      <section className="wrap grid gap-x-12 gap-y-20 py-24 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((b, i) => (
          <FadeIn key={b.id}>
            <article>
              <Link href={`/books/${b.id}`} data-cursor>
                <BookCover b={b} className="transition duration-700 hover:-translate-y-3" />
              </Link>
              <p className="label mt-8 text-clay">
                0{i + 1} · {b.author}
              </p>
              <h2 className="h-display mt-2 text-5xl">{b.title}</h2>
              <p className="mt-3 line-clamp-3 text-ink/70">{b.description}</p>
              <p className="label mt-4 text-ink/50">{b.formats.map((f) => f.label).join(" / ")}</p>
              <Link href={`/books/${b.id}`} className="btn mt-6">
                {b.samplePdf ? "Read a sample →" : "View book →"}
              </Link>
            </article>
          </FadeIn>
        ))}
      </section>
    </Shell>
  );
}
