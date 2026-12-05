"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

/** A shared modal. A native <dialog> opened as a modal: focus is trapped and Esc closes it for free. Mount it to open it. */
export default function Modal({ title, onClose, children, size = "md" }: { title: string; onClose: () => void; children: ReactNode; size?: "md" | "lg" }) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && !el.open) el.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-label={title}
      className={`m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] ${size === "lg" ? "max-w-[620px]" : "max-w-[460px]"} rounded-[22px] bg-card p-0 text-foreground shadow-[0_30px_80px_-20px_rgb(19_26_21/0.45)] backdrop:bg-[rgb(13_24_17/0.4)] backdrop:backdrop-blur-[3px]`}
    >
      <div className="grid gap-4 p-6">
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