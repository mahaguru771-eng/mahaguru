"use client";
import { Txt, Img, Video } from "./fields";
import type { TabProps } from "./types";

export default function HeroTab({ d, edit }: TabProps) {
  return (
    <>
      <Txt
        label="School name"
        value={d.brand.name}
        onChange={(v) =>
          edit((x) => {
            x.brand.name = v;
          })
        }
      />
      <Img
        ratio={1}
        label="Logo"
        value={d.brand.logo}
        onChange={(v) =>
          edit((x) => {
            x.brand.logo = v;
          })
        }
      />
      <Txt
        label="Notice above the title"
        value={d.hero.notice}
        onChange={(v) =>
          edit((x) => {
            x.hero.notice = v;
          })
        }
      />
      <Txt
        label="Title, first word"
        value={d.hero.title1}
        onChange={(v) =>
          edit((x) => {
            x.hero.title1 = v;
          })
        }
      />
      <Txt
        label="Title, second word"
        value={d.hero.title2}
        onChange={(v) =>
          edit((x) => {
            x.hero.title2 = v;
          })
        }
      />
      <Txt
        label="Subtitle"
        value={d.hero.subtitle}
        rows={2}
        onChange={(v) =>
          edit((x) => {
            x.hero.subtitle = v;
          })
        }
      />
      <Txt
        label="Button text"
        value={d.hero.cta}
        onChange={(v) =>
          edit((x) => {
            x.hero.cta = v;
          })
        }
      />
      <Img
        ratio={16 / 9}
        label="Hero photo (shown behind the title; the video plays over it)"
        value={d.hero.image || ""}
        onChange={(v) =>
          edit((x) => {
            x.hero.image = v;
          })
        }
      />
      <Video
        label="Background video (upload a file, or paste a link / path)"
        fx={d.hero.videoFx}
        onFx={(f) =>
          edit((x) => {
            x.hero.videoFx = f;
          })
        }
        value={d.hero.video}
        onChange={(v) =>
          edit((x) => {
            x.hero.video = v;
          })
        }
      />
    </>
  );
}
