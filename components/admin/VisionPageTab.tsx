"use client";
import { Txt, Img, Card, Btn } from "./fields";
import type { TabProps } from "./types";

export default function VisionPageTab({ d, edit }: TabProps) {
  return (
    <>
      <Img
        ratio={3 / 4}
        label="Maha Guru portrait (shown beside the page title)"
        value={d.visionPage.portrait || ""}
        onChange={(v) =>
          edit((x) => {
            x.visionPage.portrait = v;
          })
        }
      />
      <Img
        ratio={16 / 9}
        label="Banner photo behind the page title"
        value={d.visionPage.banner || ""}
        onChange={(v) =>
          edit((x) => {
            x.visionPage.banner = v;
          })
        }
      />
      <Txt
        label="Intro under the page title"
        rows={3}
        value={d.visionPage.intro}
        onChange={(v) =>
          edit((x) => {
            x.visionPage.intro = v;
          })
        }
      />
      <Txt
        label="Caption under the portrait"
        value={d.visionPage.figureCaption}
        onChange={(v) =>
          edit((x) => {
            x.visionPage.figureCaption = v;
          })
        }
      />
      <Txt
        label="Text above the pyramid"
        rows={2}
        value={d.visionPage.pyramidIntro}
        onChange={(v) =>
          edit((x) => {
            x.visionPage.pyramidIntro = v;
          })
        }
      />
      {d.visionPage.sections.map((sc, i) => (
        <Card key={i}>
          <Txt
            label={`Section ${i + 1} title`}
            value={sc.title}
            onChange={(v) =>
              edit((x) => {
                x.visionPage.sections[i].title = v;
              })
            }
          />
          <Txt
            label="Text (blank line = new paragraph)"
            rows={9}
            value={sc.body}
            onChange={(v) =>
              edit((x) => {
                x.visionPage.sections[i].body = v;
              })
            }
          />
          <div className="flex gap-3">
            <Btn
              onClick={() =>
                i > 0 &&
                edit((x) => {
                  const a = x.visionPage.sections;
                  [a[i - 1], a[i]] = [a[i], a[i - 1]];
                })
              }
            >
              Move up
            </Btn>
            <Btn
              danger
              onClick={() =>
                confirm("Remove this section?") &&
                edit((x) => {
                  x.visionPage.sections.splice(i, 1);
                })
              }
            >
              Remove
            </Btn>
          </div>
        </Card>
      ))}
      <Btn
        onClick={() =>
          edit((x) => {
            x.visionPage.sections.push({ title: "New section", body: "" });
          })
        }
      >
        + Add section
      </Btn>
      <p className="mt-4 text-xs text-ink/60">
        The pyramid levels come from the four path steps in the Home vision tab.
      </p>
    </>
  );
}
