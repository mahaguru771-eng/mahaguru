"use client";
import { Txt, Card, Btn } from "./fields";
import type { TabProps } from "./types";

export default function ClassesTab({ d, edit }: TabProps) {
  return (
    <>
      <p className="mb-4 text-sm text-ink/70">
        These steps appear on every instrument page. Upload each instrument's demo video in the
        Academy tab.
      </p>
      <Txt
        label="Intro"
        rows={2}
        value={d.classFlow.intro}
        onChange={(v) =>
          edit((x) => {
            x.classFlow.intro = v;
          })
        }
      />
      {d.classFlow.steps.map((st, i) => (
        <Card key={i}>
          <Txt
            label={`Step ${i + 1} title`}
            value={st.t}
            onChange={(v) =>
              edit((x) => {
                x.classFlow.steps[i].t = v;
              })
            }
          />
          <Txt
            label="Description"
            rows={3}
            value={st.d}
            onChange={(v) =>
              edit((x) => {
                x.classFlow.steps[i].d = v;
              })
            }
          />
          <Btn
            danger
            onClick={() =>
              edit((x) => {
                x.classFlow.steps.splice(i, 1);
              })
            }
          >
            Remove
          </Btn>
        </Card>
      ))}
      <Btn
        onClick={() =>
          edit((x) => {
            x.classFlow.steps.push({ t: "New step", d: "" });
          })
        }
      >
        + Add step
      </Btn>
    </>
  );
}
