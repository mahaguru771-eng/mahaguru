"use client";
import { useSite } from "@/lib/site";

// Floating shortcut to the school's WhatsApp chat (the link is set in the admin panel under Shop & Contact).
export default function WhatsAppButton() {
  const { contact, theme } = useSite();
  if (!contact.wa || !theme.effects.whatsapp) return null;
  return (
    <a
      href={contact.wa}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-[60] grid h-14 w-14 place-items-center rounded-full bg-marigold [background-image:linear-gradient(180deg,rgb(255_255_255/.24),rgb(0_0_0/.1))] text-ink shadow-xl transition hover:-translate-y-1"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.2A8.5 8.5 0 1 1 21 11.5z" />
        <path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.5l1.2-1.2-1.8-1-.8.6a3 3 0 0 1-1.6-1.6l.6-.8-1-1.8z" />
      </svg>
    </a>
  );
}
