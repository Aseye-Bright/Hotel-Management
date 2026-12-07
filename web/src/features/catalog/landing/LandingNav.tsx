"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fixed bar that holds PublicNav on the landing page.
 * At the very top it is see-through (white text, melts into the dark first screen); after ~24px of scrolling
 * it turns into the normal rounded nav card. The look lives in landing.css under "LANDING-V2" (.ln selectors).
 * It sets a data attribute directly, so scrolling never re-renders anything.
 */
export default function LandingNav({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y < 24) {
        el.dataset.top = "true";
        el.dataset.hidden = "false";
        last = y;
        return;
      }
      if (Math.abs(y - last) < 6) return;
      const down = y > last;
      el.dataset.hidden = down ? "true" : "false";
      if (!down) el.dataset.top = "false";
      last = y;
    };
    el.dataset.top = window.scrollY < 24 ? "true" : "false";
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div ref={ref} data-top="true" data-hidden="false" className="ln pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-5">
      <div className="pointer-events-auto mx-auto w-full max-w-6xl">{children}</div>
    </div>
  );
}
