"use client";
import { useState } from "react";
import { useSite } from "@/lib/site";
import { sendForm } from "@/lib/store";
import Lines from "./Lines";
export default function Contact() {
  const { contact, shop } = useSite();
  const [ok, setOk] = useState(false);
  const [n, setN] = useState(false);
  async function go(e: React.FormEvent<HTMLFormElement>, kind: string, done: () => void) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    if (await sendForm(kind, d).catch(() => false)) {
      done();
      f.reset();
    }
  }
  return (
    <>
      <section id="shop" className="bg-pine text-bone">
        <div className="wrap grid items-end gap-12 py-28 md:grid-cols-2">
          <div>
            <p className="label text-marigold">(04) Shop · Coming soon</p>
            <h2 className="h-display mt-6 text-6xl md:text-8xl">
              <Lines lines={[shop.title]} />
            </h2>
            <p className="mt-5 max-w-md text-bone/70">{shop.text}</p>
          </div>
          <form onSubmit={(e) => go(e, "notify", () => setN(true))} className="flex gap-4">
            <input
              name="email"
              required
              type="email"
              placeholder="Your email"
              aria-label="Email for launch notice"
              className="field"
            />
            <button className="btn shrink-0">Notify me</button>
            {n && <p className="label self-center text-marigold">Noted.</p>}
          </form>
        </div>
      </section>
      <section id="contact" className="bg-bone">
        <div className="wrap grid gap-16 py-28 md:grid-cols-12 md:py-36">
          <div className="md:col-span-6">
            <p className="label text-ink/60">(05) Contact</p>
            <h2 className="h-display mt-6 text-7xl md:text-9xl">
              <Lines
                lines={[
                  "Get in",
                  <span key="x" className="italic">
                    touch
                  </span>,
                ]}
              />
            </h2>
            <address className="mt-12 space-y-5 not-italic">
              <p className="text-xl">{contact.address}</p>
              <p>
                {contact.phone}
                <br />
                {contact.email}
                <br />
                {contact.site}
              </p>
              <p className="label flex gap-6">
                <a href={contact.fb} className="hover:text-clay">
                  Facebook
                </a>
                <a href={contact.ig} className="hover:text-clay">
                  Instagram
                </a>
                <a href={contact.wa} className="hover:text-clay">
                  WhatsApp
                </a>
              </p>
            </address>
          </div>
          <form
            onSubmit={(e) => go(e, "contact", () => setOk(true))}
            className="grid content-end gap-7 md:col-span-6"
          >
            <input name="name" required placeholder="Name" className="field" />
            <input name="email" required type="email" placeholder="Email" className="field" />
            <textarea name="message" required rows={4} placeholder="Message" className="field" />
            <button className="btn w-fit">Send message →</button>
            {ok && <p className="label text-clay">Message sent. Thank you.</p>}
          </form>
        </div>
        <iframe
          title="Maha Guru location on Google Maps"
          src={
            "https://www.google.com/maps?q=" + encodeURIComponent(contact.address) + "&output=embed"
          }
          className="block h-[420px] w-full grayscale contrast-[.95]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="bg-ink py-5 text-center">
          <a
            href={
              "https://www.google.com/maps/dir/?api=1&destination=" +
              encodeURIComponent(contact.address)
            }
            target="_blank"
            rel="noreferrer"
            className="label text-bone hover:text-marigold"
          >
            Get directions ↗
          </a>
        </div>
      </section>
    </>
  );
}
