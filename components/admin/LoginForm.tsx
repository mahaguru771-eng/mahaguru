"use client";
import { useState } from "react";
import type { AdminAuth } from "@/lib/adminAuth";
import { supabaseEnabled } from "@/lib/supabase/config";

// Email + password when Supabase is connected; the single test password otherwise.
export default function LoginForm({ auth, notice }: { auth: AdminAuth; notice?: string }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError((await (supabaseEnabled ? auth.signIn(email, pw) : auth.signIn(pw))) ?? "");
    setBusy(false);
  }

  return (
    <main className="grid min-h-screen place-items-center bg-ink px-6">
      <form onSubmit={submit} className="grid w-full max-w-sm gap-4 text-bone">
        <h1 className="font-display text-4xl">Maha Guru admin</h1>
        {supabaseEnabled && (
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            className="field"
          />
        )}
        <input
          type="password"
          required
          value={pw}
          onChange={(e) => setPw(e.target.value)}
          placeholder="Password"
          autoComplete="current-password"
          className="field"
        />
        <button className="btn justify-center" disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {(error || notice) && (
          <p role="alert" className="text-sm text-marigold">
            {error || notice}
          </p>
        )}
        {!supabaseEnabled && (
          <p className="text-xs text-bone/50">Test mode: connect Supabase for a real login.</p>
        )}
      </form>
    </main>
  );
}
