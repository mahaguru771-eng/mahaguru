"use client";
import { Btn, Card, Txt } from "./fields";
import type { TabProps } from "./types";

export default function FaqTab({ d, edit }: TabProps) {
  return (
    <>
      <h2 className="mb-3 font-display text-3xl">Questions and answers</h2>
      {d.faqs.map((f, i) => (
        <Card key={i}>
          <Txt
            label={`Question ${i + 1}`}
            value={f.q}
            onChange={(v) =>
              edit((x) => {
                x.faqs[i].q = v;
              })
            }
          />
          <Txt
            label="Answer"
            rows={3}
            value={f.a}
            onChange={(v) =>
              edit((x) => {
                x.faqs[i].a = v;
              })
            }
          />
          <div className="flex gap-3">
            <Btn
              onClick={() =>
                i > 0 &&
                edit((x) => {
                  [x.faqs[i - 1], x.faqs[i]] = [x.faqs[i], x.faqs[i - 1]];
                })
              }
            >
              Move up
            </Btn>
            <Btn
              danger
              onClick={() =>
                edit((x) => {
                  x.faqs.splice(i, 1);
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
            x.faqs.push({ q: "New question", a: "" });
          })
        }
      >
        + Add question
      </Btn>

      <h2 className="mb-1 mt-12 font-display text-3xl">Student voices</h2>
      <p className="mb-4 text-sm text-ink/60">
        Add real quotes from students or parents. The section stays hidden on the website until
        there is at least one.
      </p>
      {d.voices.map((v, i) => (
        <Card key={i}>
          <Txt
            label="Quote"
            rows={4}
            value={v.quote}
            onChange={(val) =>
              edit((x) => {
                x.voices[i].quote = val;
              })
            }
          />
          <Txt
            label="Name"
            value={v.name}
            onChange={(val) =>
              edit((x) => {
                x.voices[i].name = val;
              })
            }
          />
          <Txt
            label="Role (for example: Tabla student, parent)"
            value={v.role}
            onChange={(val) =>
              edit((x) => {
                x.voices[i].role = val;
              })
            }
          />
          <Btn
            danger
            onClick={() =>
              edit((x) => {
                x.voices.splice(i, 1);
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
            x.voices.push({ name: "", role: "", quote: "" });
          })
        }
      >
        + Add a quote
      </Btn>
    </>
  );
}
