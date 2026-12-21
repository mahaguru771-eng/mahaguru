"use client";
import Pic from "@/components/Pic";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useSite } from "@/lib/site";

// Page-level polish: intro curtain, smooth scrolling, scroll progress line, trailing cursor ring and paper grain.
// Each effect can be switched off in the admin Design tab.
export default function Chrome() {
  const { brand, theme } = useSite();
  const { smoothScroll, cursor, curtain, grain } = theme.effects;
  const bar = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [pre, setPre] = useState(true);
  const [n, setN] = useState(0);

  // Smooth scrolling and the progress bar
  useEffect(() => {
    let raf = 0;
    let lenis: Lenis | null = null;
    if (smoothScroll && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      lenis = new Lenis({ lerp: 0.09 });
      const loop = (t: number) => {
        lenis!.raf(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }
    const onScroll = () => {
      const h = document.documentElement;
      if (bar.current)
        bar.current.style.transform = `scaleX(${scrollY / Math.max(1, h.scrollHeight - innerHeight)})`;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      removeEventListener("scroll", onScroll);
    };
  }, [smoothScroll]);

  // Trailing cursor ring (desktop with a mouse only)
  useEffect(() => {
    if (!cursor || !matchMedia("(pointer:fine)").matches) return;
    let x = 0,
      y = 0,
      rx = 0,
      ry = 0,
      s = 1,
      cs = 1,
      raf = 0;
    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      s = (e.target as HTMLElement).closest("a,button,input,select,textarea,[data-cursor]")
        ? 2.4
        : 1;
      if (dot.current) dot.current.style.transform = `translate(${x}px,${y}px)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      cs += (s - cs) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px,${ry}px) scale(${cs})`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move);
    loop();
    return () => {
      removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, [cursor]);

  // Intro curtain: plays once per browser session
  useEffect(() => {
    if (!curtain || sessionStorage.getItem("mg:pre")) {
      setPre(false);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1500);
      setN(Math.round(k * 100));
      if (k < 1) raf = requestAnimationFrame(tick);
      else {
        sessionStorage.setItem("mg:pre", "1");
        setTimeout(() => setPre(false), 300);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [curtain]);

  return (
    <>
      {grain && <div aria-hidden className="grain" />}
      <div
        ref={bar}
        aria-hidden
        className="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left scale-x-0 bg-marigold"
      />
      {cursor && (
        <>
          <div
            ref={ring}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] -ml-4 -mt-4 hidden h-8 w-8 rounded-full border border-white mix-blend-difference md:block"
          />
          <div
            ref={dot}
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-[100] -ml-[3px] -mt-[3px] hidden h-1.5 w-1.5 rounded-full bg-white mix-blend-difference md:block"
          />
        </>
      )}
      {curtain && (
        <div
          aria-hidden={!pre}
          className={`fixed inset-0 z-[90] grid place-items-center bg-ink text-bone transition-[transform,visibility] duration-[1100ms] ease-[cubic-bezier(.76,0,.24,1)] ${pre ? "" : "invisible -translate-y-full"}`}
        >
          <div className="text-center">
            <Pic
              src={brand.logo}
              alt=""
              className="mx-auto mb-6 h-14 w-14 rounded-full object-cover"
            />
            <p className="h-display text-5xl">{brand.name}</p>
            <p className="label mt-6 text-marigold">{String(n).padStart(3, "0")}</p>
          </div>
        </div>
      )}
    </>
  );
}
