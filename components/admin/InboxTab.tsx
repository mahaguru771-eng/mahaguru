"use client";
import { useCallback, useEffect, useState } from "react";
import { clearMessages, deleteMessage, listMessages, type Message } from "@/lib/inbox";
import { supabaseEnabled } from "@/lib/supabase/config";
import { Btn, Card } from "./fields";

// Messages sent through the website's forms: enrollment, contact, new-course requests and launch notices.
export default function InboxTab() {
  const [inbox, setInbox] = useState<Message[]>([]);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      setInbox(await listMessages());
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load messages.");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <p className="mb-4 text-sm text-ink/70">
        {supabaseEnabled
          ? "Messages from the website forms, saved in your Supabase database."
          : "Test messages saved in this browser. Connect Supabase to receive real ones."}
      </p>
      {error && <p className="mb-3 text-sm text-clay">{error}</p>}
      {!error && inbox.length === 0 && <p>No messages yet.</p>}
      {inbox.map((m) => (
        <Card key={m.id}>
          <p className="text-xs text-ink/60">
            {m.kind} · {new Date(m.at).toLocaleString()}
          </p>
          {Object.entries(m.fields).map(([k, v]) => (
            <p key={k} className="text-sm">
              <b>{k}:</b> {String(v)}
            </p>
          ))}
          <div className="mt-2">
            <Btn
              danger
              onClick={async () => {
                await deleteMessage(m.id);
                load();
              }}
            >
              Delete
            </Btn>
          </div>
        </Card>
      ))}
      {inbox.length > 0 && (
        <Btn
          danger
          onClick={async () => {
            if (!confirm("Delete all messages?")) return;
            await clearMessages();
            load();
          }}
        >
          Clear all
        </Btn>
      )}
    </>
  );
}
