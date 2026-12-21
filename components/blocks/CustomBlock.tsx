"use client";
import type { Block } from "@/lib/types";
import FadeIn from "../FadeIn";
import Lines from "../Lines";
import FxVideo from "../FxVideo";
import { useMedia } from "@/lib/media";

const paragraphs = (text?: string) => (text ?? "").split(/\n\s*\n/).filter(Boolean);

function Button({
  label,
  url,
  className = "btn",
}: {
  label?: string;
  url?: string;
  className?: string;
}) {
  if (!label || !url) return null;
  return (
    <div className="btn-row mt-8 flex flex-wrap">
      <a href={url} className={className}>
        {label}
      </a>
    </div>
  );
}

function VideoBlock({ block }: { block: Block }) {
  const d = block.data ?? {};
  const src = useMedia(d.video ?? "");
  if (!src) return null;
  return (
    <section className="bg-bone py-24">
      <div className="wrap max-w-5xl">
        {d.heading && <h2 className="h-display mb-10 text-4xl md:text-6xl">{d.heading}</h2>}
        <div className="aspect-video overflow-hidden bg-black">
          <FxVideo
            key={src}
            src={src}
            fx={d.videoFx}
            controls
            className="h-full w-full object-cover"
          />
        </div>
        {d.body && <p className="mt-5 text-ink/70">{d.body}</p>}
      </div>
    </section>
  );
}

// Sections the owner can add from the layout builder. Their wording and photos are edited in the same place.
export default function CustomBlock({ block }: { block: Block }) {
  const d = block.data ?? {};

  switch (block.type) {
    case "text":
      return (
        <section className="bg-bone py-24 text-ink md:py-32">
          <div className="wrap max-w-3xl text-center">
            {d.eyebrow && <p className="label text-clay">{d.eyebrow}</p>}
            {d.heading && (
              <h2 className="h-display mt-5 text-5xl md:text-7xl">
                <Lines lines={[d.heading]} />
              </h2>
            )}
            <FadeIn>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80">
                {paragraphs(d.body).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <Button label={d.buttonLabel} url={d.buttonUrl} />
            </FadeIn>
          </div>
        </section>
      );

    case "imageText":
      return (
        <section className="bg-sand py-24 text-ink md:py-32">
          <div className="wrap grid items-center gap-14 md:grid-cols-2">
            <FadeIn>
              <div className={d.imageSide === "right" ? "md:order-2" : ""}>
                {d.image ? (
                  <img
                    src={d.image}
                    alt={d.heading ?? ""}
                    className="aspect-[4/5] w-full rounded-[3px] object-cover shadow-[0_40px_70px_-40px_rgba(0,0,0,.6)]"
                  />
                ) : (
                  <div className="grid aspect-[4/5] place-items-center bg-pine text-bone/60">
                    Add a photo in the admin
                  </div>
                )}
              </div>
            </FadeIn>
            <div>
              {d.eyebrow && <p className="label text-clay">{d.eyebrow}</p>}
              {d.heading && (
                <h2 className="h-display mt-5 text-5xl md:text-6xl">
                  <Lines lines={[d.heading]} />
                </h2>
              )}
              <FadeIn>
                <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/80">
                  {paragraphs(d.body).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <Button label={d.buttonLabel} url={d.buttonUrl} />
              </FadeIn>
            </div>
          </div>
        </section>
      );

    case "quote":
      return (
        <section className="bg-pine py-28 text-center text-bone md:py-36">
          <div className="wrap max-w-4xl">
            <span aria-hidden className="h-display text-8xl leading-none text-marigold">
              “
            </span>
            <FadeIn>
              <blockquote className="h-display text-4xl italic md:text-6xl">{d.quote}</blockquote>
              {d.author && <p className="label mt-8 text-bone/70">{d.author}</p>}
            </FadeIn>
          </div>
        </section>
      );

    case "gallery": {
      const images = (d.images ?? []).filter(Boolean);
      if (!images.length) return null;
      const cols = {
        2: "sm:grid-cols-2",
        3: "sm:grid-cols-2 lg:grid-cols-3",
        4: "sm:grid-cols-2 lg:grid-cols-4",
      }[d.columns ?? 3];
      return (
        <section className="bg-bone py-24 text-ink md:py-32">
          <div className="wrap">
            {d.heading && (
              <h2 className="h-display mb-12 text-5xl md:text-7xl">
                <Lines lines={[d.heading]} />
              </h2>
            )}
            <div className={`grid gap-4 ${cols}`}>
              {images.map((src, i) => (
                <FadeIn key={i}>
                  <img
                    src={src}
                    alt=""
                    className="aspect-[4/3] w-full rounded-[3px] object-cover"
                  />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      );
    }

    case "video":
      return <VideoBlock block={block} />;

    case "cta":
      return (
        <section className="bg-ink py-28 text-center text-bone md:py-36">
          <div className="wrap max-w-3xl">
            <h2 className="h-display text-5xl md:text-8xl">
              <Lines lines={[d.heading ?? ""]} />
            </h2>
            {d.body && <p className="mt-6 text-lg text-bone/75">{d.body}</p>}
            <Button label={d.buttonLabel} url={d.buttonUrl} />
          </div>
        </section>
      );

    case "spacer":
      return <div aria-hidden style={{ height: d.height ?? 80 }} />;

    default:
      return null;
  }
}
