"use client";
import { useState } from "react";
import { Instrument } from "@/lib/content";
import { sendForm } from "@/lib/store";
export default function EnrollForm({
  items,
  sel,
  setSel,
}: {
  items: Instrument[];
  sel: string;
  setSel: (v: string) => void;
}) {
  const [sent, setSent] = useState<"" | "ok" | "err">("");
  const chosen = items.find((i) => i.name === sel);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      setSent((await sendForm("enrollment", d)) ? "ok" : "err");
    } catch {
      setSent("err");
    }
  }
  return (
    <section id="enroll" className="bg-bone py-28 text-ink">
      <div className="wrap grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label text-ink/60">Enrollment</p>
          <h2 className="h-display mt-5 text-6xl md:text-8xl">
            Reserve
            <br />
            <span className="italic">your seat</span>
          </h2>
          <ul className="mt-10 space-y-3 border-t border-ink/15 pt-6 text-ink/75">
            {[
              "Individual and group lessons",
              "In person or online",
              "No experience required",
              "Tuition is paid offline at enrollment",
            ].map((t) => (
              <li key={t} className="dot normal-case tracking-normal !font-body !text-[15px]">
                {t}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="md:col-span-7">
          {sent === "ok" ? (
            <p className="h-display animate-rise text-5xl">
              Thank you. We will call you soon to confirm your seat.
            </p>
          ) : (
            <div className="grid gap-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <input name="name" required placeholder="Full name *" className="field" />
                <input
                  name="phone"
                  required
                  type="tel"
                  placeholder="Phone number *"
                  className="field"
                />
              </div>
              <input name="email" type="email" placeholder="Email (optional)" className="field" />
              <select
                name="instrument"
                value={sel}
                onChange={(e) => setSel(e.target.value)}
                className="field"
                required
              >
                <option value="">Choose an instrument *</option>
                {items.map((i) => (
                  <option key={i.id}>{i.name}</option>
                ))}
              </select>
              {chosen && (
                <p className="border-l-2 border-marigold bg-sand p-4 text-sm">
                  {chosen.batchFull
                    ? `This batch is full. ${chosen.nextBatch}.`
                    : `Seats are open. ${chosen.nextBatch}.`}
                </p>
              )}
              <button className="btn w-fit">Send enrollment →</button>
              {sent === "err" && (
                <p role="alert" className="text-clay">
                  Could not send. Check your connection and try again.
                </p>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
