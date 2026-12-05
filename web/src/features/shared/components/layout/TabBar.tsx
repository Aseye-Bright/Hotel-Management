// hm:shell-v1
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Ellipsis, X } from "lucide-react";
import { activeHref, navFor, type Role } from "@/features/shared/constants/nav";

export default function TabBar({ role }: { role: Role }) {
  const pathname = usePathname();
  const groups = useMemo(() => navFor(role), [role]);
  const all = useMemo(() => groups.flatMap((g) => g.items), [groups]);
  const main = useMemo(() => all.filter((i) => i.ready).slice(0, 3), [all]);
  const moreGroups = useMemo(
    () => groups.map((g) => ({ ...g, items: g.items.filter((i) => !main.includes(i)) })).filter((g) => g.items.length > 0),
    [groups, main],
  );
  const active = activeHref(pathname, all);
  const moreOn = Boolean(active) && !main.some((i) => i.href === active);
  const hasMore = moreGroups.length > 0;
  const cols = main.length + (hasMore ? 1 : 0);

  const [open, setOpen] = useState(false);
  const moreRef = useRef<HTMLButtonElement | null>(null);
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const sheetId = useId();

  useEffect(() => {
    if (!open) return;
    sheetRef.current?.querySelector<HTMLElement>("[data-sheet-item]")?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        moreRef.current?.focus();
      }
      if (e.key === "Tab" && sheetRef.current) {
        const els = [...sheetRef.current.querySelectorAll<HTMLElement>("a[href],button")];
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const wide = () => {
      if (mq.matches) setOpen(false);
    };
    document.addEventListener("keydown", key);
    mq.addEventListener("change", wide);
    return () => {
      document.removeEventListener("keydown", key);
      mq.removeEventListener("change", wide);
    };
  }, [open]);

  const close = () => setOpen(false);

  const cell = (on: boolean) =>
    `fy-focus-in relative flex h-14 w-full flex-col items-center justify-center gap-1 rounded-full text-[11.5px] font-semibold leading-none transition-colors sm:text-[12.5px] ${on ? "text-[#f2f8f4]" : "text-muted-foreground hover:text-foreground"}`;
  const pill = <motion.span layoutId="hm-tab-pill" className="fy-primary absolute inset-0 rounded-full" transition={{ type: "spring", bounce: 0, duration: 0.45 }} />;

  return (
    <div className="lg:hidden">
      <AnimatePresence>
        {open ? (
          <motion.button
            key="scrim"
            type="button"
            tabIndex={-1}
            aria-label="Close more pages"
            onClick={() => {
              close();
              moreRef.current?.focus();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[39] cursor-default bg-[rgb(13_24_17/0.32)] backdrop-blur-[2px]"
          />
        ) : null}
      </AnimatePresence>
      <AnimatePresence>
        {open ? (
          <motion.div
            key="sheet"
            ref={sheetRef}
            id={sheetId}
            role="dialog"
            aria-modal="true"
            aria-label="More pages"
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98, transition: { duration: 0.16 } }}
            transition={{ type: "spring", bounce: 0, duration: 0.45 }}
            className="fixed inset-x-4 bottom-[calc(92px+env(safe-area-inset-bottom))] z-[41] mx-auto max-h-[70dvh] max-w-[360px] origin-bottom-right overflow-y-auto rounded-[22px] bg-card p-2.5 shadow-[var(--fy-pop)]"
          >
            <div className="flex items-center justify-between px-2.5 pb-1 pt-1">
              <p className="text-[15px] font-semibold">More</p>
              <button
                type="button"
                onClick={() => {
                  close();
                  moreRef.current?.focus();
                }}
                aria-label="Close"
                className="fy-focus grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-[18px] w-[18px]" />
              </button>
            </div>
            {moreGroups.map((g) => (
              <nav key={g.id} aria-labelledby={`hm-more-${g.id}`} className="mt-1">
                <p id={`hm-more-${g.id}`} className="px-3 pb-1.5 pt-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--fy-faint)]">
                  {g.label}
                </p>
                <ul className="grid gap-0.5">
                  {g.items.map((n) => {
                    const on = n.href === active;
                    const Icon = n.icon;
                    return (
                      <li key={n.href}>
                        {n.ready ? (
                          <Link
                            href={n.href}
                            data-sheet-item
                            aria-current={on ? "page" : undefined}
                            onClick={close}
                            className={`fy-focus-in flex h-12 w-full items-center gap-3 rounded-[14px] px-3 text-left text-[15px] transition-colors ${on ? "bg-[var(--fy-soft)] font-semibold text-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                          >
                            <Icon className={`h-5 w-5 flex-none ${on ? "text-[var(--fy-mark)]" : ""}`} strokeWidth={1.8} />
                            {n.label}
                          </Link>
                        ) : (
                          <span aria-disabled="true" className="flex h-12 w-full cursor-default items-center gap-3 rounded-[14px] px-3 text-[15px] text-muted-foreground opacity-55">
                            <Icon className="h-5 w-5 flex-none" strokeWidth={1.8} />
                            {n.label}
                            <span className="ml-auto rounded-md bg-[var(--fy-soft)] px-1.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-[var(--fy-text)]">Soon</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
      <nav aria-label="Primary" className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 pb-[env(safe-area-inset-bottom)]">
        <ul
          className="grid w-full max-w-[360px] gap-1 rounded-full bg-card p-1.5 shadow-[0_0_0_1px_var(--border),0_18px_40px_-14px_rgb(19_26_21/0.35)]"
          style={{ gridTemplateColumns: `repeat(${Math.max(cols, 1)}, minmax(0, 1fr))` }}
        >
          {main.map((n) => {
            const on = n.href === active;
            const Icon = n.icon;
            return (
              <li key={n.href}>
                <Link href={n.href} aria-current={on ? "page" : undefined} className={cell(on)}>
                  {on ? pill : null}
                  <Icon className="relative h-5 w-5" strokeWidth={1.8} />
                  <span className="relative">{n.label}</span>
                </Link>
              </li>
            );
          })}
          {hasMore ? (
            <li>
              <button
                ref={moreRef}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                aria-controls={open ? sheetId : undefined}
                onClick={() => setOpen((o) => !o)}
                className={cell(moreOn)}
              >
                {moreOn ? pill : null}
                <Ellipsis className="relative h-5 w-5" strokeWidth={1.8} />
                <span className="relative">More</span>
              </button>
            </li>
          ) : null}
        </ul>
      </nav>
    </div>
  );
}
