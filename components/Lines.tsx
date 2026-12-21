"use client";
import { useEffect, useRef, useState } from "react";
import { hiddenState, useAnim } from "@/lib/anim";

// Headline lines reveal the first time they enter the viewport, in the animation style chosen in the admin.
export default function Lines({
  lines,
  className = "",
  delay = 0,
}: {
  lines: React.ReactNode[];
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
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
      { threshold: 0.15 }
    );
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const shown = on || style === "none";
  // "up" slides each line out from behind a mask; the other styles fade or zoom it in.
  const hidden = style === "up" ? { transform: "translateY(112%)" } : hiddenState(style, "0");

  return (
    <span ref={ref} className={`block ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[.1em]">
          <span
            className="block ease-[cubic-bezier(.16,1,.3,1)]"
            style={{
              ...(shown ? { opacity: 1, transform: "none" } : hidden),
              transition:
                style === "none" ? "none" : `transform ${1300 / speed}ms, opacity ${900 / speed}ms`,
              transitionDelay: `${(delay + i * 130) / speed}ms`,
            }}
          >
            {l}
          </span>
        </span>
      ))}
    </span>
  );
}
