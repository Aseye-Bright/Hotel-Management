"use client";

import { useEffect } from "react";

/**
 * The landing page is light mode only. This removes the dark class from <html> while the landing page is open
 * and puts the saved/system theme back when you leave, so the dashboard and portal keep their dark mode.
 * (Same rule as THEME_SCRIPT in app/layout.tsx.)
 */
export default function ForceLight() {
  useEffect(() => {
    const html = document.documentElement;
    html.classList.remove("fy-dark");
    return () => {
      try {
        const saved = localStorage.getItem("hm-theme");
        if (saved === "dark" || (!saved && matchMedia("(prefers-color-scheme: dark)").matches)) html.classList.add("fy-dark");
      } catch {
        /* storage blocked: stay light */
      }
    };
  }, []);
  return null;
}
