"use client";
import { Txt, Lines, Img, PdfField, Card, Btn, box, lab } from "./fields";
import type { TabProps } from "./types";
import type { Book } from "@/lib/content";

export default function BooksTab({ d, edit }: TabProps) {
  const upB = (i: number, fn: (x: Book) => void) => edit((x) => fn(x.books[i]));
  return (
    <>
      <Txt
        label="Intro under the heading"
        rows={2}
        value={d.booksIntro}
        onChange={(v) =>
          edit((x) => {
            x.booksIntro = v;
          })
        }
      />
      {d.books.map((b, i) => (
        <Card key={b.id}>
          <p className="mb-3 font-display text-2xl">{b.title || "New book"}</p>
          <Img
            ratio={3 / 4}
            label="Cover photo"
            value={b.cover}
            onChange={(v) =>
              upB(i, (x) => {
                x.cover = v;
              })
            }
          />
          <Txt
            label="Title"
            value={b.title}
            onChange={(v) =>
              upB(i, (x) => {
                x.title = v;
              })
            }
          />
          <Txt
            label="Author"
            value={b.author}
            onChange={(v) =>
              upB(i, (x) => {
                x.author = v;
              })
            }
          />
          <Txt
            label="Description"
            rows={5}
            value={b.description}
            onChange={(v) =>
              upB(i, (x) => {
                x.description = v;
              })
            }
          />
          <Lines
            label="Details"
            value={b.details}
            onChange={(v) =>
              upB(i, (x) => {
                x.details = v;
              })
            }
          />
          <Txt
            label="Heading above the sample"
            value={b.excerptTitle}
            onChange={(v) =>
              upB(i, (x) => {
                x.excerptTitle = v;
              })
            }
          />
          <PdfField
            label="Sample to read on the book page (upload a PDF)"
            value={b.samplePdf ?? ""}
            onChange={(v) =>
              upB(i, (x) => {
                x.samplePdf = v;
              })
            }
          />
          <span className={lab}>Formats and where to buy</span>
          {b.formats.map((f, j) => (
            <div key={j} className="mb-3 rounded-lg bg-white/60 p-2">
              <input
                className={box}
                placeholder="Format (Hardcover, E-Book)"
                value={f.label}
                onChange={(e) =>
                  upB(i, (x) => {
                    x.formats[j].label = e.target.value;
                  })
                }
              />
              <input
                className={box + " mt-2"}
                placeholder="Amazon link"
                value={f.amazon}
                onChange={(e) =>
                  upB(i, (x) => {
                    x.formats[j].amazon = e.target.value;
                  })
                }
              />
              <input
                className={box + " mt-2"}
                placeholder="eBay link"
                value={f.ebay}
                onChange={(e) =>
                  upB(i, (x) => {
                    x.formats[j].ebay = e.target.value;
                  })
                }
              />
              <input
                className={box + " mt-2"}
                placeholder="Barnes & Noble link"
                value={f.barnes ?? ""}
                onChange={(e) =>
                  upB(i, (x) => {
                    x.formats[j].barnes = e.target.value;
                  })
                }
              />
              <Btn
                danger
                onClick={() =>
                  upB(i, (x) => {
                    x.formats.splice(j, 1);
                  })
                }
              >
                Remove format
              </Btn>
            </div>
          ))}
          <div className="mt-3 flex gap-3">
            <Btn
              onClick={() =>
                upB(i, (x) => {
                  x.formats.push({ label: "E-Book", amazon: "", ebay: "", barnes: "" });
                })
              }
            >
              + Add format
            </Btn>
            <Btn
              danger
              onClick={() =>
                confirm("Remove this book?") &&
                edit((x) => {
                  x.books.splice(i, 1);
                })
              }
            >
              Remove book
            </Btn>
          </div>
        </Card>
      ))}
      <Btn
        onClick={() =>
          edit((x) => {
            x.books.push({
              id: "b" + Date.now(),
              title: "New book",
              author: "",
              cover: "",
              description: "",
              details: [],
              excerptTitle: "Read a sample",
              samplePdf: "",
              formats: [
                { label: "Hardcover", amazon: "", ebay: "", barnes: "" },
                { label: "E-Book", amazon: "", ebay: "", barnes: "" },
              ],
            });
          })
        }
      >
        + Add book
      </Btn>
    </>
  );
}
