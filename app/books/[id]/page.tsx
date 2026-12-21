"use client";
import { useTitle } from "@/lib/useTitle";
import Link from "next/link";
import { useParams } from "next/navigation";
import Shell from "@/components/Shell";
import BookCover from "@/components/BookCover";
import GetCopy from "@/components/GetCopy";
import dynamic from "next/dynamic";
import Lines from "@/components/Lines";
import { useSite } from "@/lib/site";
// Loaded only when a visitor opens a book that has a sample, and never on the server.
const PdfReader = dynamic(() => import("@/components/PdfReader"), {
  ssr: false,
  loading: () => <p className="label py-24 text-center text-ink/60">Loading the sample…</p>,
});

export default function BookPage() {
  const { id } = useParams<{ id: string }>();
  const { books, brand } = useSite();
  const b = books.find((x) => x.id === id);
  useTitle(b ? `${b.title} | ${brand.name}` : `Book not found | ${brand.name}`);
  if (!b)
    return (
      <Shell>
        <div className="wrap pb-32 pt-48 text-center">
          <h1 className="h-display text-6xl">Book not found</h1>
          <Link href="/books" className="btn mt-8">
            All books
          </Link>
        </div>
      </Shell>
    );
  return (
    <Shell>
      <section className="bg-ink pb-24 pt-36 text-bone">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="label text-bone/50">
            <Link href="/books" className="hover:text-marigold">
              Books
            </Link>{" "}
            / {b.title}
          </nav>
          <div className="mt-10 grid items-center gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <BookCover b={b} className="mx-auto max-w-sm" />
            </div>
            <div className="md:col-span-8">
              <span className="label text-marigold">By {b.author}</span>
              <h1 className="h-display mt-4 text-7xl md:text-[8vw]">
                <Lines lines={[b.title]} />
              </h1>
              <p className="mt-6 max-w-2xl text-xl leading-relaxed text-bone/80">{b.description}</p>
              <ul className="mt-8 grid max-w-2xl gap-px border-y border-bone/15 sm:grid-cols-2">
                {b.details.map((d) => (
                  <li key={d} className="py-3 text-sm text-bone/70">
                    {d}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                {b.samplePdf && (
                  <a href="#sample" className="btn">
                    Read a sample →
                  </a>
                )}
                <a href="#buy" className="btn-line">
                  Get a copy
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {b.samplePdf && (
        <section id="sample" className="wrap max-w-5xl py-28">
          <p className="label text-ink/60">Read it here</p>
          <h2 className="h-display mt-4 text-5xl md:text-6xl">
            {b.excerptTitle || "Read a sample"}
          </h2>
          <div className="mt-10">
            <PdfReader src={b.samplePdf} />
          </div>
          <p className="label mt-8 text-center text-ink/60">
            Enjoying it? Continue reading in the full book.
          </p>
        </section>
      )}
      <section id="buy" className="bg-pine py-28 text-bone">
        <div className="wrap max-w-4xl">
          <p className="label text-marigold">Get your copy</p>
          <h2 className="h-display mt-4 text-6xl md:text-8xl">Choose a format</h2>
          <p className="mt-4 text-bone/70">Pick a format, then choose where to buy it.</p>
          <div className="mt-10">
            <GetCopy formats={b.formats} light={false} />
          </div>
        </div>
      </section>
      <section className="wrap py-20">
        <p className="label text-ink/60">More</p>
        <div className="mt-5 flex flex-wrap gap-3">
          {books
            .filter((x) => x.id !== b.id)
            .map((x) => (
              <Link key={x.id} href={`/books/${x.id}`} className="btn-line">
                {x.title}
              </Link>
            ))}
          <Link href="/books" className="btn-line">
            All books
          </Link>
        </div>
      </section>
    </Shell>
  );
}
