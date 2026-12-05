// hm:shell-v1
"use client";

import { useCallback, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

const KEY = "hm-theme";
const listeners = new Set<() => void>();

function read(): Theme {
  return document.documentElement.classList.contains("fy-dark") ? "dark" : "light";
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

/** Dark mode = class "fy-dark" on <html>. The inline script in layout.tsx sets it before first paint. */
export function useTheme() {
  const theme = useSyncExternalStore(subscribe, read, () => "light" as Theme);

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.classList.toggle("fy-dark", next === "dark");
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
    listeners.forEach((l) => l());
  }, []);

  const toggle = useCallback(() => setTheme(read() === "dark" ? "light" : "dark"), [setTheme]);

  return { theme, setTheme, toggle };
}
