"use client";
import { useEffect } from "react";
import { useSite } from "@/lib/site";
import { applyTheme } from "@/lib/theme";

// Applies the saved Design settings (colours, fonts, sizes) to the page. Rendered on public pages only,
// so the admin panel itself always keeps a readable, fixed look.
export default function ThemeApplier() {
  const { theme } = useSite();
  const key = JSON.stringify(theme);
  useEffect(() => {
    applyTheme(theme);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return null;
}
