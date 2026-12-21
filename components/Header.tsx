"use client";
import Pic from "@/components/Pic";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSite } from "@/lib/site";
const nav = [
  ["01", "Vision & philosophy", "/vision"],
  ["02", "Music Academy", "/#academy"],
  ["03", "Books", "/books"],
  ["04", "Shop", "/#shop"],
  ["05", "Contact", "/#contact"],
];
export default function Header() {
  const { brand, contact, layout } = useSite();
  // The header is transparent over the hero only; if the owner moves the hero down, it stays solid so it is always readable.
  const heroFirst = layout.find((b) => !b.hidden)?.type === "hero";
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const f = () => setSolid(scrollY > 60);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => setOpen(false), [path]);
  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 text-bone transition duration-500 ${solid || path !== "/" || !heroFirst ? "border-b border-bone/10 bg-ink/90 backdrop-blur-xl" : ""}`}
      >
        <div className="wrap flex h-[72px] items-center justify-between">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Pic src={brand.logo} alt="" className="h-9 w-9 rounded-full object-cover" />
            <span className="font-display text-2xl tracking-wide">{brand.name}</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/#enroll" className="btn hidden !py-3 sm:inline-flex">
              Enroll
            </Link>
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="menu"
              className="label flex items-center gap-3 rounded-full border border-bone/30 px-5 py-3 hover:border-marigold"
            >
              {open ? "Close" : "Menu"}
              <span className="relative block h-2 w-4">
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition ${open ? "top-1 rotate-45" : "top-0"}`}
                />
                <span
                  className={`absolute left-0 h-px w-4 bg-current transition ${open ? "top-1 -rotate-45" : "top-2"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <div
        id="menu"
        className={`fixed inset-0 z-40 overflow-y-auto bg-ink text-bone transition-[clip-path] duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] ${open ? "[clip-path:inset(0)]" : "[clip-path:inset(0_0_100%_0)]"}`}
        aria-hidden={!open}
      >
        <nav
          aria-label="Main"
          className="wrap flex min-h-full flex-col justify-center gap-2 pb-16 pt-32"
        >
          {nav.map(([n, l, h], i) => (
            <Link
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-6 border-b border-bone/10 py-3 transition-all duration-700"
              style={{
                opacity: open ? 1 : 0,
                transform: open ? "none" : "translateY(30px)",
                transitionDelay: open ? `${300 + i * 70}ms` : "0ms",
              }}
            >
              <span className="label text-marigold">{n}</span>
              <span className="h-display text-5xl transition group-hover:translate-x-3 group-hover:italic group-hover:text-marigold md:text-8xl">
                {l}
              </span>
            </Link>
          ))}
          <div className="label mt-10 flex flex-wrap justify-between gap-4 text-bone/60">
            <span>{contact.address}</span>
            <span>{contact.phone}</span>
            <span>{contact.email}</span>
          </div>
        </nav>
      </div>
    </>
  );
}
