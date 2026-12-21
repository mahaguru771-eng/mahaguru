"use client";
import { useEffect, useRef, useState } from "react";
import { useSite } from "@/lib/site";
import { useAnim } from "@/lib/anim";
export default function Stats() {
  const { stats: items } = useSite();
  const ref = useRef<HTMLElement>(null);
  const { style } = useAnim();
  const [t, setT] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (n: number) => {
          const k = Math.min(1, (n - t0) / 1800);
          setT(1 - (1 - k) ** 3);
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    ref.current && io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section id="stats" ref={ref} aria-label="Maha Guru at a glance" className="bg-pine text-bone">
      <div className="wrap grid sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i, k) => (
          <div
            key={i.l}
            className={`border-bone/15 py-14 ${k ? "lg:border-l lg:pl-8" : ""} ${k % 2 ? "sm:border-l sm:pl-8 lg:pl-8" : ""}`}
          >
            <p className="h-display text-5xl text-marigold md:text-6xl">
              {i.v ? Math.round(i.v * (style === "none" ? 1 : t)) + i.s : i.s}
            </p>
            <p className="label mt-4 max-w-[16rem] text-bone/60">{i.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
