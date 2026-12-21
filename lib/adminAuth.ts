"use client";
import { useCallback, useEffect, useState } from "react";
import { supabaseEnabled } from "./supabase/config";

export interface AdminAuth {
  ready: boolean; // finished checking for an existing login
  signedIn: boolean;
  email: string | null;
  signIn: (emailOrPassword: string, password?: string) => Promise<string | null>; // returns an error message, or null on success
  signOut: () => Promise<void>;
}

// Admin sign-in.
// - Supabase configured: real email + password login. Only emails listed in the "admins" table can save anything.
// - Otherwise (local test mode): the single password from .env.local.
export function useAdminAuth(): AdminAuth {
  const [ready, setReady] = useState(!supabaseEnabled);
  const [email, setEmail] = useState<string | null>(null);
  const [localOk, setLocalOk] = useState(false);

  useEffect(() => {
    if (!supabaseEnabled) return;
    let unsubscribe = () => {};
    (async () => {
      const { getSupabase } = await import("./supabase/client");
      const sb = await getSupabase();
      const { data } = await sb.auth.getSession();
      setEmail(data.session?.user.email ?? null);
      setReady(true);
      const sub = sb.auth.onAuthStateChange((_event, session) =>
        setEmail(session?.user.email ?? null)
      );
      unsubscribe = () => sub.data.subscription.unsubscribe();
    })();
    return () => unsubscribe();
  }, []);

  const signIn = useCallback(async (a: string, b?: string) => {
    if (!supabaseEnabled) {
      if (a === process.env.NEXT_PUBLIC_ADMIN_PASSWORD) {
        setLocalOk(true);
        return null;
      }
      return "Wrong password";
    }
    const { getSupabase } = await import("./supabase/client");
    const sb = await getSupabase();
    const { error } = await sb.auth.signInWithPassword({ email: a.trim(), password: b ?? "" });
    return error
      ? /invalid login/i.test(error.message)
        ? "Wrong email or password."
        : error.message
      : null;
  }, []);

  const signOut = useCallback(async () => {
    if (!supabaseEnabled) return setLocalOk(false);
    const { getSupabase } = await import("./supabase/client");
    await (await getSupabase()).auth.signOut();
  }, []);

  return { ready, signedIn: supabaseEnabled ? !!email : localOk, email, signIn, signOut };
}
