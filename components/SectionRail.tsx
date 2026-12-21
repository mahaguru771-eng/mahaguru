"use client";
import { useEffect, useState } from "react";
import { useSite } from "@/lib/site";
const secs = [
  ["vision", "Vision"],
  ["academy", "Academy"],
  ["books", "Books"],
  ["shop", "Shop"],
  ["contact", "Contact"],
];
// Slim guide on the right edge that shows which section you are reading.
export default function SectionRail() {
  const { theme } = useSite();
  const [a, setA] = useState("");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setA(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    secs.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  if (!theme.effects.rail) return null;
  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-5 text-white mix-blend-difference xl:flex"
    >
      {secs.map(([id, l]) => (
        <a key={id} href={"#" + id} className="group flex items-center gap-3">
          <span
            className={`label transition duration-500 ${a === id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
          >
            {l}
          </span>
          <span
            className={`block h-px bg-current transition-all duration-500 ${a === id ? "w-10" : "w-4 opacity-50"}`}
          />
        </a>
      ))}
    </nav>
  );
}
