"use client";
import { useEffect, useRef, useState } from "react";
import { hiddenState, useAnim } from "@/lib/anim";

// Reveals its children the first time they scroll into view, in the animation style chosen in the admin.
export default function FadeIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const { style, speed } = useAnim();

  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="ease-out"
      style={{
        ...(on || style === "none"
          ? { opacity: 1, transform: "none" }
          : hiddenState(style, "60px")),
        transition: style === "none" ? "none" : `all ${1200 / speed}ms`,
      }}
    >
      {children}
    </div>
  );
}
