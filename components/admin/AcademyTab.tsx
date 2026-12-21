"use client";
import { Txt, Lines, Img, Video, Card, Btn } from "./fields";
import type { TabProps } from "./types";
import type { Instrument } from "@/lib/content";

export default function AcademyTab({ d, edit }: TabProps) {
  const upI = (i: number, fn: (x: Instrument) => void) => edit((x) => fn(x.instruments[i]));
  return (
    <>
      <Txt
        label="Heading line 1"
        value={d.academy.title1}
        onChange={(v) =>
          edit((x) => {
            x.academy.title1 = v;
          })
        }
      />
      <Txt
        label="Heading line 2"
        value={d.academy.title2}
        onChange={(v) =>
          edit((x) => {
            x.academy.title2 = v;
          })
        }
      />
      <Lines
        label="Everyone is welcome list"
        value={d.academy.welcome}
        onChange={(v) =>
          edit((x) => {
            x.academy.welcome = v;
          })
        }
      />
      {d.instruments.map((n, i) => (
        <Card key={n.id}>
          <p className="mb-3 font-display text-2xl">{n.name || "New instrument"}</p>
          <Img
            png
            label="Photo (transparent PNG looks best)"
            value={n.image}
            onChange={(v) =>
              upI(i, (x) => {
                x.image = v;
              })
            }
          />
          <Video
            label="Demo class video (upload a file, or paste a link)"
            fx={n.demoFx}
            onFx={(f) =>
              upI(i, (x) => {
                x.demoFx = f;
              })
            }
            value={n.demoVideo || ""}
            onChange={(v) =>
              upI(i, (x) => {
                x.demoVideo = v;
              })
            }
          />
          <Txt
            label="Demo video caption"
            rows={2}
            value={n.demoNote || ""}
            onChange={(v) =>
              upI(i, (x) => {
                x.demoNote = v;
              })
            }
          />
          <Txt
            label="Name"
            value={n.name}
            onChange={(v) =>
              upI(i, (x) => {
                x.name = v;
              })
            }
          />
          <Txt
            label="History"
            rows={4}
            value={n.history}
            onChange={(v) =>
              upI(i, (x) => {
                x.history = v;
              })
            }
          />
          <Txt
            label="Origin"
            value={n.origin}
            onChange={(v) =>
              upI(i, (x) => {
                x.origin = v;
              })
            }
          />
          <Txt
            label="Level"
            value={n.level}
            onChange={(v) =>
              upI(i, (x) => {
                x.level = v;
              })
            }
          />
          <Txt
            label="Format"
            value={n.format}
            onChange={(v) =>
              upI(i, (x) => {
                x.format = v;
              })
            }
          />
          <Lines
            label="You will learn"
            value={n.learn}
            onChange={(v) =>
              upI(i, (x) => {
                x.learn = v;
              })
            }
          />
          <Txt
            label="Tuition text"
            value={n.price}
            onChange={(v) =>
              upI(i, (x) => {
                x.price = v;
              })
            }
          />
          <Txt
            label="Next batch text"
            value={n.nextBatch}
            onChange={(v) =>
              upI(i, (x) => {
                x.nextBatch = v;
              })
            }
          />
          <label className="mb-3 flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={n.batchFull}
              onChange={(e) =>
                upI(i, (x) => {
                  x.batchFull = e.target.checked;
                })
              }
            />
            Current batch is full
          </label>
          <div className="flex gap-3">
            <Btn
              onClick={() =>
                i > 0 &&
                edit((x) => {
                  [x.instruments[i - 1], x.instruments[i]] = [
                    x.instruments[i],
                    x.instruments[i - 1],
                  ];
                })
              }
            >
              Move up
            </Btn>
            <Btn
              danger
              onClick={() =>
                confirm("Remove this instrument?") &&
                edit((x) => {
                  x.instruments.splice(i, 1);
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
            x.instruments.push({
              id: "i" + Date.now(),
              name: "New instrument",
              image: "",
              history: "",
              origin: "",
              level: "",
              format: "",
              learn: [],
              price: "Tuition is paid offline at enrollment",
              nextBatch: "",
              batchFull: false,
              demoVideo: "",
              demoNote: "",
            });
          })
        }
      >
        + Add instrument
      </Btn>
    </>
  );
}
