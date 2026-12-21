"use client";
import { useState } from "react";
import { Book } from "@/lib/content";

// Pick a format, then choose where to buy it: Amazon, eBay or Barnes & Noble. Stores without a link are not shown.
export default function GetCopy({
  formats,
  light = true,
}: {
  formats: Book["formats"];
  light?: boolean;
}) {
  const [i, setI] = useState(0);
  const f = formats[i];
  const stores = f
    ? (
        [
          ["Amazon", f.amazon],
          ["eBay", f.ebay],
          ["Barnes & Noble", f.barnes],
        ] as [string, string | undefined][]
      ).filter(([, url]) => url)
    : [];

  if (!formats.length) return <p className="text-sm opacity-70">Buy links are coming soon.</p>;

  return (
    <div>
      <div role="tablist" aria-label="Format" className="flex flex-wrap gap-2">
        {formats.map((x, k) => (
          <button
            key={x.label + k}
            role="tab"
            aria-selected={i === k}
            onClick={() => setI(k)}
            className={`rounded-full border border-current px-5 py-2.5 font-mono text-[11px] uppercase tracking-[.14em] transition active:translate-y-[2px] ${i === k ? (light ? "bg-ink text-bone" : "bg-bone text-ink") : "opacity-70 hover:opacity-100"}`}
          >
            {x.label}
          </button>
        ))}
      </div>
      {f && (
        <div className="mt-6 animate-rise">
          {stores.length ? (
            <>
              <p className="mb-3 text-sm opacity-70">Get the {f.label} from:</p>
              <div className="flex flex-wrap gap-3">
                {stores.map(([name, url]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" className="btn">
                    {name}
                  </a>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm opacity-70">Buy links for the {f.label} are coming soon.</p>
          )}
        </div>
      )}
    </div>
  );
}
