"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import { SITE_KEY, withDefaults } from "@/lib/site";
import { defaultSite, SiteData } from "@/lib/content";
import { useAdminAuth } from "@/lib/adminAuth";
import { useAdminSync } from "@/lib/adminSync";
import { supabaseEnabled } from "@/lib/supabase/config";
import { tabs, Tab } from "@/components/admin/tabs";
import LoginForm from "@/components/admin/LoginForm";
import PreviewPane from "@/components/admin/PreviewPane";
import DesignTab from "@/components/admin/DesignTab";
import LayoutTab from "@/components/admin/LayoutTab";
import HeroTab from "@/components/admin/HeroTab";
import HomeVisionTab from "@/components/admin/HomeVisionTab";
import VisionPageTab from "@/components/admin/VisionPageTab";
import StatsTab from "@/components/admin/StatsTab";
import AcademyTab from "@/components/admin/AcademyTab";
import ClassesTab from "@/components/admin/ClassesTab";
import BooksTab from "@/components/admin/BooksTab";
import ContactTab from "@/components/admin/ContactTab";
import InboxTab from "@/components/admin/InboxTab";
import MediaTab from "@/components/admin/MediaTab";
import FaqTab from "@/components/admin/FaqTab";
import BackupButtons from "@/components/admin/BackupButtons";

const Screen = ({ children }: { children: React.ReactNode }) => (
  <main className="grid min-h-screen place-items-center bg-ink px-6 text-center text-bone">
    <div className="max-w-md space-y-5">{children}</div>
  </main>
);

export default function Admin() {
  const auth = useAdminAuth();
  const [tab, setTab] = useState<Tab>("design");
  // The working copy lives in this browser so the live preview updates as you type.
  const [data, save] = useStore<SiteData>(SITE_KEY, defaultSite);
  const d: SiteData = withDefaults(data);
  const sync = useAdminSync(save);
  // A tab (the Layout builder) can point the preview at one section; opening any tab clears it.
  const [previewOverride, setPreviewOverride] = useState<string | null>(null);

  // With Supabase, load the published content into the editor once signed in.
  useEffect(() => {
    if (supabaseEnabled && auth.signedIn) sync.pull();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auth.signedIn]);

  // Every change updates the preview straight away, then saves to the server a moment after you stop typing.
  const commit = (next: SiteData) => {
    save(next);
    sync.queue(next);
  };
  const edit = (fn: (x: SiteData) => void) => {
    const copy: SiteData = structuredClone(d);
    fn(copy);
    commit(copy);
  };

  if (!auth.ready) return <Screen>Checking your login…</Screen>;
  if (!auth.signedIn) return <LoginForm auth={auth} />;
  if (sync.status === "denied")
    return (
      <Screen>
        <h1 className="font-display text-4xl">Not an admin account</h1>
        <p className="text-bone/70">
          {auth.email} is signed in but is not on the admin list. Add the email to the admins table
          in Supabase (step in the setup guide), then sign in again.
        </p>
        <button className="btn" onClick={auth.signOut}>
          Sign out
        </button>
      </Screen>
    );
  if (supabaseEnabled && sync.status === "loading")
    return (
      <Screen>
        <p className="font-display text-4xl">Loading your website…</p>
      </Screen>
    );

  const statusText: Record<string, string> = {
    local: "Test mode: saved in this browser only",
    saving: "Saving…",
    saved: "All changes saved to your website",
    idle: "",
    loading: "",
    error: `Could not save: ${sync.message}`,
    denied: "This account cannot save changes",
  };
  const previewPath =
    tab === "classes"
      ? `/academy/${d.instruments[0]?.id}`
      : (tabs.find((t) => t[0] === tab)?.[2] ?? "");
  const props = { d, edit, preview: setPreviewOverride };

  return (
    <main className="grid h-screen grid-rows-[auto_1fr] lg:grid-cols-[480px_1fr] lg:grid-rows-1">
      <aside className="flex min-h-0 flex-col border-r border-ink/15 bg-bone">
        <div className="border-b border-ink/15 p-4">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-2xl">Site editor</h1>
            <div className="flex gap-3 text-sm">
              <BackupButtons data={d} onRestore={commit} />
              <a href="/" target="_blank" className="underline">
                Open site
              </a>
              <button
                onClick={() =>
                  confirm("Reset everything to the original content?") && commit(defaultSite)
                }
                className="text-clay underline"
              >
                Reset
              </button>
            </div>
          </div>
          <p
            className={`mt-2 flex items-center justify-between text-xs ${sync.status === "error" ? "text-clay" : "text-ink/60"}`}
            role="status"
          >
            <span>{statusText[sync.status]}</span>
            {supabaseEnabled && (
              <button onClick={auth.signOut} className="underline">
                Sign out {auth.email}
              </button>
            )}
          </p>
        </div>
        <nav className="flex flex-wrap gap-1 border-b border-ink/15 p-3">
          {tabs.map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setTab(key);
                setPreviewOverride(null);
              }}
              className={`rounded-full px-3 py-1 text-sm ${tab === key ? "bg-ink text-bone" : "hover:bg-sand"}`}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="min-h-0 flex-1 overflow-y-auto p-4">
          {tab === "design" && <DesignTab {...props} />}
          {tab === "layout" && <LayoutTab {...props} />}
          {tab === "hero" && <HeroTab {...props} />}
          {tab === "vision" && <HomeVisionTab {...props} />}
          {tab === "vpage" && <VisionPageTab {...props} />}
          {tab === "stats" && <StatsTab {...props} />}
          {tab === "academy" && <AcademyTab {...props} />}
          {tab === "classes" && <ClassesTab {...props} />}
          {tab === "books" && <BooksTab {...props} />}
          {tab === "faq" && <FaqTab {...props} />}
          {tab === "contact" && <ContactTab {...props} />}
          {tab === "media" && <MediaTab {...props} />}
          {tab === "inbox" && <InboxTab />}
        </div>
      </aside>
      <PreviewPane path={previewOverride ?? previewPath} />
    </main>
  );
}
