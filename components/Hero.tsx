"use client";
import Pic from "@/components/Pic";
import { useSite } from "@/lib/site";
import { useMedia } from "@/lib/media";
import Lines from "./Lines";
import FxVideo from "./FxVideo";
export default function Hero() {
  const { hero, brand, theme } = useSite();
  const vid = useMedia(hero.video);
  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-ink text-bone">
      {/* Photo first; an uploaded or linked video (set in admin) plays over it */}
      <Pic
        src={hero.image}
        alt=""
        className={`absolute inset-0 h-full w-full object-cover object-[50%_35%] ${theme.effects.kenBurns ? "animate-breathe" : ""}`}
      />
      <FxVideo
        key={vid}
        src={vid}
        fx={hero.videoFx}
        poster={hero.image || undefined}
        autoPlay
        muted
        loop
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/60 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />
      <div className="wrap relative flex min-h-[100svh] flex-col justify-between pb-8 pt-28">
        <div className="label flex justify-between text-bone/85">
          <span>{hero.subtitle.split(".")[0]}</span>
          <span className="hidden sm:block">Irving, Texas</span>
        </div>
        <div>
          <h1 className="h-display text-[17vw] md:text-[10.5vw]">
            <Lines
              lines={[
                <>
                  {hero.title1} <span className="italic text-marigold">{hero.title2}</span>
                </>,
              ]}
              delay={1500}
            />
          </h1>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-md">
              <p className="text-lg leading-relaxed text-bone/85">{hero.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#academy" className="btn">
                  {hero.cta} →
                </a>
                <a href="/vision" className="btn-line">
                  Our philosophy
                </a>
              </div>
            </div>
            <div className="relative hidden md:block">
              <svg
                viewBox="0 0 200 200"
                className="h-36 w-36 animate-spin-slow text-bone/85"
                aria-hidden
              >
                <defs>
                  <path id="circ" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text fontSize="13" fill="currentColor" className="font-mono uppercase">
                  <textPath href="#circ" textLength="495" lengthAdjust="spacing">
                    Learn • Create • Connect • Music • Culture • Community •
                  </textPath>
                </text>
              </svg>
              <Pic
                src={brand.logo}
                alt=""
                className="absolute inset-0 m-auto h-12 w-12 rounded-full object-cover"
              />
            </div>
          </div>
          <div className="label mt-10 flex items-center justify-between border-t border-bone/20 pt-5 text-bone/75">
            <span className="max-w-xs">{hero.notice}</span>
            <span className="flex items-center gap-3">
              Scroll
              <span className="block h-10 w-px bg-marigold animate-scan" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
