"use client";
import Link from "next/link";
import { useSite } from "@/lib/site";
export default function Footer() {
  const { brand, contact, footerNote, instruments, books } = useSite();
  return (
    <footer className="overflow-hidden bg-ink text-bone">
      <div className="wrap pt-24">
        <nav
          aria-label="Site map"
          className="grid gap-12 border-b border-bone/15 pb-16 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div>
            <p className="label mb-5 text-bone/50">Explore</p>
            <ul className="space-y-3">
              <li>
                <Link href="/vision" className="hover:text-marigold">
                  Vision and philosophy
                </Link>
              </li>
              <li>
                <Link href="/#academy" className="hover:text-marigold">
                  Music Academy
                </Link>
              </li>
              <li>
                <Link href="/books" className="hover:text-marigold">
                  Books
                </Link>
              </li>
              <li>
                <Link href="/#shop" className="hover:text-marigold">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="hover:text-marigold">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label mb-5 text-bone/50">Classes</p>
            <ul className="space-y-3">
              {instruments.map((i) => (
                <li key={i.id}>
                  <Link href={`/academy/${i.id}`} className="hover:text-marigold">
                    {i.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-5 text-bone/50">Books</p>
            <ul className="space-y-3">
              {books.map((b) => (
                <li key={b.id}>
                  <Link href={`/books/${b.id}`} className="hover:text-marigold">
                    {b.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-5 text-bone/50">Visit</p>
            <address className="space-y-3 not-italic text-bone/80">
              <p>{contact.address}</p>
              <p>{contact.phone}</p>
              <p>{contact.email}</p>
            </address>
          </div>
        </nav>
        <p
          aria-hidden
          className="h-display select-none whitespace-nowrap pt-10 text-center text-[21vw] leading-[.8] text-bone/[.08]"
        >
          {brand.name.toUpperCase()}
        </p>
        <div className="label flex flex-wrap justify-between gap-4 border-t border-bone/15 py-6 text-bone/50">
          <span>
            © {new Date().getFullYear()} {brand.name}
          </span>
          <span>{footerNote}</span>
        </div>
      </div>
    </footer>
  );
}
