import Link from "next/link";
import Shell from "@/components/Shell";

export default function NotFound() {
  return (
    <Shell>
      <section className="bg-ink pb-32 pt-44 text-center text-bone">
        <p className="label text-marigold">Error 404</p>
        <h1 className="h-display mt-6 text-7xl md:text-[10vw]">
          Page not <span className="italic text-marigold">found</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-bone/70">
          The page you are looking for has moved or never existed.
        </p>
        <Link href="/" className="btn mt-10">
          Back to home →
        </Link>
      </section>
    </Shell>
  );
}
