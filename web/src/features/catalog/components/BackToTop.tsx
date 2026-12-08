"use client";
// hm:back-to-top-v1

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/** Floating "back to top" arrow. Appears after you scroll down a good way; the filter bar no longer sticks. */
const SHOW_AFTER = 600;

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > SHOW_AFTER);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const up = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={up}
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`fy-focus fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-card text-foreground shadow-[var(--fy-pop)] transition-[opacity,transform] duration-200 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}