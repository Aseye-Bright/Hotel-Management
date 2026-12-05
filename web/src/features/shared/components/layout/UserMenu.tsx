// hm:shell-v1
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogOut, Settings } from "lucide-react";
import Avatar from "@/features/shared/components/ui/Avatar";
import { logoutAction } from "@/features/auth/api/actions";
import { ROLE_LABEL } from "@/features/shared/constants/nav";
import type { ShellUser } from "./types";

export default function UserMenu({ user, settingsHref }: { user: ShellUser; settingsHref?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  const item =
    "fy-focus-in flex h-11 w-full items-center gap-3 rounded-[14px] px-3 text-left text-[15px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={`Account menu for ${user.name}`}
        className="fy-focus flex items-center gap-3 rounded-full py-0.5 pl-0.5 pr-1.5 text-left"
      >
        <Avatar name={user.name} size={44} />
        <span className="hidden xl:grid">
          <span className="max-w-[180px] truncate text-[15px] font-medium leading-tight">{user.name}</span>
          <span className="max-w-[180px] truncate text-[13px] text-muted-foreground">{user.email}</span>
        </span>
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.14 } }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            aria-label="Account"
            className="absolute right-0 top-[calc(100%+10px)] z-50 w-[272px] origin-top-right rounded-[22px] bg-card p-2.5 shadow-[var(--fy-pop)]"
          >
            <div className="flex items-center gap-3 px-2.5 pb-3 pt-2">
              <Avatar name={user.name} size={40} />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-tight">{user.name}</p>
                <p className="truncate text-[13px] text-muted-foreground">{user.email}</p>
                <span className="mt-1.5 inline-block rounded-md bg-[var(--fy-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--fy-text)]">
                  {ROLE_LABEL[user.role]}
                </span>
              </div>
            </div>
            {settingsHref ? (
              <Link href={settingsHref} onClick={() => setOpen(false)} className={item}>
                <Settings className="h-5 w-5 flex-none" strokeWidth={1.8} />
                Settings
              </Link>
            ) : null}
            <form action={logoutAction}>
              <button type="submit" className={item}>
                <LogOut className="h-5 w-5 flex-none" strokeWidth={1.8} />
                Sign out
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
