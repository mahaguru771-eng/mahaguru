"use client";
import { useEffect, useRef, useState } from "react";
import { useAnim } from "@/lib/anim";

// Words light up one by one as the paragraph scrolls through the viewport. With animation set to "none" all words show at once.
export default function Reveal({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [lit, setLit] = useState(0);
  const { style } = useAnim();
  const words = text.split(" ");

  useEffect(() => {
    const f = () => {
      // During page navigation the browser can fire a scroll event just after this element is removed.
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = Math.min(
        1,
        Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35))
      );
      setLit(Math.round(p * words.length));
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [words.length]);

  const all = style === "none";
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="transition-opacity duration-500"
          style={{ opacity: all || i < lit ? 1 : 0.16 }}
        >
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
