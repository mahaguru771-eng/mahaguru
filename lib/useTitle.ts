"use client";
import { useEffect } from "react";

// Sets the browser tab title for pages whose content comes from the admin panel.
export function useTitle(title: string) {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
