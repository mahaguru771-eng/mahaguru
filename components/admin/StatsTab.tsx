"use client";
import { Txt, Card } from "./fields";
import type { TabProps } from "./types";

export default function StatsTab({ d, edit }: TabProps) {
  return (
    <>
      {d.stats.map((s, i) => (
        <Card key={i}>
          <Txt
            label="Number (0 to show text only)"
            value={s.v}
            onChange={(v) =>
              edit((x) => {
                x.stats[i].v = Number(v) || 0;
              })
            }
          />
          <Txt
            label="Text after the number, or the text itself"
            value={s.s}
            onChange={(v) =>
              edit((x) => {
                x.stats[i].s = v;
              })
            }
          />
          <Txt
            label="Caption"
            value={s.l}
            onChange={(v) =>
              edit((x) => {
                x.stats[i].l = v;
              })
            }
          />
        </Card>
      ))}
    </>
  );
}
