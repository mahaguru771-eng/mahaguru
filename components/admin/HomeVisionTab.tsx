"use client";
import { Txt, Lines, Card, Img } from "./fields";
import type { TabProps } from "./types";

export default function HomeVisionTab({ d, edit }: TabProps) {
  return (
    <>
      <Card>
        <p className="mb-3 font-display text-2xl">Learn · Create · Connect section</p>
        <Img
          ratio={3 / 4}
          label="One photo (for example a picture of a deity)"
          value={d.pillars.image}
          onChange={(v) =>
            edit((x) => {
              x.pillars.image = v;
            })
          }
        />
        <Txt
          label="Caption under the photo (optional)"
          value={d.pillars.caption}
          onChange={(v) =>
            edit((x) => {
              x.pillars.caption = v;
            })
          }
        />
        {d.pillars.items.map((it, i) => (
          <div key={i} className="mb-2 rounded-lg bg-white/60 p-2">
            <Txt
              label={`Word ${i + 1}`}
              value={it.t}
              onChange={(v) =>
                edit((x) => {
                  x.pillars.items[i].t = v;
                })
              }
            />
            <Txt
              label="Short line"
              rows={2}
              value={it.d}
              onChange={(v) =>
                edit((x) => {
                  x.pillars.items[i].d = v;
                })
              }
            />
          </div>
        ))}
        <p className="text-xs text-ink/60">
          Without a photo, the three words are shown as a clean row.
        </p>
      </Card>
      <Txt
        label="Big statement"
        rows={5}
        value={d.statement}
        onChange={(v) =>
          edit((x) => {
            x.statement = v;
          })
        }
      />
      {d.principles.map((p, i) => (
        <Card key={i}>
          <Txt
            label={`Principle ${i + 1} title`}
            value={p.t}
            onChange={(v) =>
              edit((x) => {
                x.principles[i].t = v;
              })
            }
          />
          <Txt
            label="Text"
            rows={3}
            value={p.d}
            onChange={(v) =>
              edit((x) => {
                x.principles[i].d = v;
              })
            }
          />
        </Card>
      ))}
      <Txt
        label="Vision"
        rows={4}
        value={d.copy.vision}
        onChange={(v) =>
          edit((x) => {
            x.copy.vision = v;
          })
        }
      />
      <Txt
        label="Mission"
        rows={4}
        value={d.copy.mission}
        onChange={(v) =>
          edit((x) => {
            x.copy.mission = v;
          })
        }
      />
      <Card>
        <Txt
          label="Teacher name"
          value={d.person.name}
          onChange={(v) =>
            edit((x) => {
              x.person.name = v;
            })
          }
        />
        <Txt
          label="Teacher tagline"
          value={d.person.role}
          onChange={(v) =>
            edit((x) => {
              x.person.role = v;
            })
          }
        />
        <Txt
          label="Teacher bio"
          rows={5}
          value={d.person.bio}
          onChange={(v) =>
            edit((x) => {
              x.person.bio = v;
            })
          }
        />
        <Lines
          label="Teachings"
          value={d.teachings}
          onChange={(v) =>
            edit((x) => {
              x.teachings = v;
            })
          }
        />
      </Card>
      {d.path.map((p, i) => (
        <Card key={i}>
          <Txt
            label={`Path step ${i + 1} title`}
            value={p.t}
            onChange={(v) =>
              edit((x) => {
                x.path[i].t = v;
              })
            }
          />
          <Txt
            label="Small label"
            value={p.s}
            onChange={(v) =>
              edit((x) => {
                x.path[i].s = v;
              })
            }
          />
          <Txt
            label="Name (with Hindi)"
            value={p.n}
            onChange={(v) =>
              edit((x) => {
                x.path[i].n = v;
              })
            }
          />
          <Txt
            label="Description"
            rows={3}
            value={p.d}
            onChange={(v) =>
              edit((x) => {
                x.path[i].d = v;
              })
            }
          />
        </Card>
      ))}
      <Txt
        label="Source energy paragraph"
        rows={3}
        value={d.source}
        onChange={(v) =>
          edit((x) => {
            x.source = v;
          })
        }
      />
      <Lines
        label="Universal values"
        value={d.values}
        onChange={(v) =>
          edit((x) => {
            x.values = v;
          })
        }
      />
    </>
  );
}
