"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { lockScroll } from "@/features/shared/lib/scroll-lock";

/**
 * A shared modal. A native <dialog> opened as a modal: focus is trapped and Esc closes it for free. Mount it to open it.
 * Phones (below sm): a bottom sheet, full width, sliding up from the bottom of the screen.
 * sm and up: the centred card, as before.
 */
export default function Modal({ title, onClose, children, size = "md" }: { title: string; onClose: () => void; children: ReactNode; size?: "md" | "lg" }) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) {
      el.showModal();
      const phone = window.matchMedia("(max-width: 639px)").matches;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (phone && !calm && typeof el.animate === "function") {
        el.animate([{ transform: "translateY(100%)" }, { transform: "translateY(0)" }], { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
      }
    }
    return el ? lockScroll(el) : undefined;
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
      className={`m-0 mt-auto max-h-[92dvh] overscroll-contain w-full max-w-none rounded-b-none rounded-t-[24px] bg-card p-0 text-foreground shadow-[0_30px_80px_-20px_rgb(19_26_21/0.45)] backdrop:bg-[rgb(13_24_17/0.4)] backdrop:backdrop-blur-[3px] sm:m-auto sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)] ${size === "lg" ? "sm:max-w-[620px]" : "sm:max-w-[460px]"} sm:rounded-[22px]`}
    >
      <div className="grid gap-4 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6">
        <span aria-hidden="true" className="-mb-2 mx-auto h-1.5 w-10 rounded-full bg-border sm:hidden" />
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-semibold tracking-[-0.03em]">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="fy-focus grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}