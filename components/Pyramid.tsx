"use client";
import { useState } from "react";
type Tier = { t: string; n: string; d: string; s: string };
// Pyramid of the universal path. Tiers arrive bottom-up (seeker first) and are drawn with the goal at the apex.
export default function Pyramid({ tiers, values }: { tiers: Tier[]; values: string[] }) {
  const [sel, setSel] = useState(tiers.length - 1);
  const top = 20,
    H = 420,
    cx = 300,
    half = 260,
    th = H / tiers.length,
    w = (y: number) => ((y - top) / H) * half;
  const c = (k: string) => `rgb(var(--c-${k}))`;
  const fills = [c("marigold"), c("dawn"), c("pine"), c("ink")];
  const ordered = tiers.map((t, i) => ({ ...t, i })).reverse();
  const cur = tiers[sel] || tiers[0];
  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
      <svg
        viewBox="0 0 600 530"
        role="img"
        aria-label="Pyramid showing the four stages of the universal path above a base of universal values"
        className="w-full"
      >
        {ordered.map((t, k) => {
          const y1 = top + k * th,
            y2 = y1 + th;
          const pts =
            k === 0
              ? `${cx},${y1} ${cx + w(y2)},${y2} ${cx - w(y2)},${y2}`
              : `${cx - w(y1)},${y1} ${cx + w(y1)},${y1} ${cx + w(y2)},${y2} ${cx - w(y2)},${y2}`;
          const on = sel === t.i;
          const dark = k < 2;
          return (
            <g
              key={t.i}
              tabIndex={0}
              role="button"
              aria-label={t.t}
              onClick={() => setSel(t.i)}
              onMouseEnter={() => setSel(t.i)}
              onFocus={() => setSel(t.i)}
              className="animate-rise outline-none"
              style={{ cursor: "pointer", animationDelay: `${(ordered.length - k) * 0.18}s` }}
            >
              <polygon
                points={pts}
                fill={fills[k]}
                stroke={c("bone")}
                strokeWidth="3"
                opacity={on ? 1 : 0.78}
                style={{ transition: "opacity .3s" }}
              />
              <text
                x={cx}
                y={y1 + th / 2 + (k === 0 ? 22 : -2)}
                textAnchor="middle"
                fontSize="23"
                fontFamily="Instrument Serif,serif"
                fill={dark ? c("ink") : c("bone")}
              >
                {t.i + 2}. {t.t}
              </text>
              <text
                x={cx}
                y={y1 + th / 2 + (k === 0 ? 40 : 20)}
                textAnchor="middle"
                fontSize="13"
                fill={dark ? c("ink") : c("bone")}
                opacity=".85"
              >
                {t.s}
              </text>
            </g>
          );
        })}
        <circle cx={cx} cy={top - 6} r="9" fill={c("marigold")} className="animate-breathe" />
        <rect
          x={cx - half}
          y={top + H + 12}
          width={half * 2}
          height="64"
          rx="10"
          fill={c("ink")}
          stroke={c("marigold")}
        />
        <text
          x={cx}
          y={top + H + 38}
          textAnchor="middle"
          fontSize="15"
          fill={c("marigold")}
          fontFamily="Instrument Serif,serif"
        >
          SUPPORTED BY UNIVERSAL VALUES
        </text>
        <text x={cx} y={top + H + 60} textAnchor="middle" fontSize="12" fill={c("bone")}>
          {values.map((v) => v.split(" · ")[0]).join("  ·  ")}
        </text>
      </svg>
      <div aria-live="polite" className="rounded-3xl bg-pine p-8 text-bone">
        <p className="dot text-sm text-marigold">
          Level {sel + 2} · {cur.s}
        </p>
        <h3 className="h-display mt-3 text-5xl">{cur.t}</h3>
        <p className="mt-2 font-medium text-marigold">{cur.n}</p>
        <p className="mt-5 leading-relaxed text-bone/85">{cur.d}</p>
      </div>
    </div>
  );
}
