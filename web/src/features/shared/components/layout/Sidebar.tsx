// hm:shell-v1
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { BedDouble } from "lucide-react";
import Logo from "@/features/shared/components/ui/Logo";
import { siteConfig } from "@/features/shared/lib/site";
import { E_INOUT, E_OUT } from "@/features/shared/lib/motion";
import { ROLE_LABEL, activeHref, navFor } from "@/features/shared/constants/nav";
import type { ShellUser } from "./types";

export default function Sidebar({ user }: { user: ShellUser }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const groups = useMemo(() => navFor(user.role), [user.role]);
  const active = activeHref(
    pathname,
    groups.flatMap((g) => g.items),
  );
  const [scope, run] = useAnimate<HTMLSpanElement>();
  const refs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const lastY = useRef<number | null>(null);
  useEffect(() => () => { lastY.current = null; }, []);

  useLayoutEffect(() => {
    const el = active ? refs.current[active] : null;
    const rail = scope.current;
    if (!el || !rail) return;
    el.scrollIntoView({ block: "nearest" });
    const y = el.offsetTop + (el.offsetHeight - 40) / 2;
    if (lastY.current === null || reduce) {
      run(rail, { y, opacity: 1 }, { duration: 0 });
      if (lastY.current === null && !reduce) run(rail, { scaleY: [0, 1] }, { duration: 0.6, delay: 0.45, ease: E_OUT });
    } else {
      run(rail, { y }, { duration: 0.5, ease: E_INOUT });
    }
    lastY.current = y;
  }, [active, reduce, run, scope]);

  return (
    <motion.aside
      aria-label="Primary"
      initial={{ opacity: 0, x: -24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: E_OUT }}
      className="fy-scroll hidden h-full w-[224px] flex-none flex-col overflow-hidden rounded-[26px] bg-muted pb-[18px] pt-[22px] lg:flex xl:w-[252px]"
    >
      <div className="flex items-center gap-3 px-[26px]">
        <Logo className="h-10 w-10 flex-none text-[var(--fy-mark)]" />
        <span className="truncate text-[22px] font-semibold tracking-[-0.03em]">{siteConfig.name}</span>
      </div>
      <div className="fy-scroll relative mt-8 min-h-0 flex-1 overflow-y-auto overscroll-contain pb-7 [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_28px),transparent)]">
        <span
          ref={scope}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-[1] h-10 w-[5px] origin-center rounded-r-md bg-[var(--fy-700)] opacity-0"
        />
        {groups.map((g, gi) => (
          <nav key={g.id} aria-labelledby={`hm-nav-${g.id}`} className={gi ? "mt-5" : ""}>
            <p id={`hm-nav-${g.id}`} className="px-7 pb-3 text-xs font-medium uppercase tracking-[0.06em] text-[var(--fy-faint)]">
              {g.label}
            </p>
            <ul>
              {g.items.map((n) => {
                const on = n.href === active;
                const Icon = n.icon;
                return (
                  <li key={n.href}>
                    {n.ready ? (
                      <Link
                        ref={(el) => {
                          refs.current[n.href] = el;
                        }}
                        href={n.href}
                        aria-current={on ? "page" : undefined}
                        className={`fy-focus-in relative flex w-full items-center gap-3.5 px-7 py-2.5 text-left text-base transition-colors duration-200 ${on ? "font-semibold text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        <Icon className={`h-[22px] w-[22px] flex-none transition-colors ${on ? "text-[var(--fy-mark)]" : ""}`} strokeWidth={1.7} />
                        {n.label}
                      </Link>
                    ) : (
                      <span aria-disabled="true" className="relative flex w-full cursor-default items-center gap-3.5 px-7 py-2.5 text-base text-muted-foreground opacity-55">
                        <Icon className="h-[22px] w-[22px] flex-none" strokeWidth={1.7} />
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
      </div>
      <div className="fy-swirl mx-[18px] mt-1 flex-none rounded-[20px] [@media(max-height:760px)]:hidden px-4 pb-4 pt-[18px]">
        <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-[#eef6f1] text-[#071a10]">
          <BedDouble className="h-[14px] w-[14px]" strokeWidth={2} />
        </span>
        <p className="mt-3 max-w-[9em] text-[19px] leading-[1.15] tracking-[-0.02em]">Hello, {user.firstName}</p>
        <p className="mt-1.5 text-xs text-[#b9d4c3]">{ROLE_LABEL[user.role]}</p>
        <Link
          href="/dashboard"
          className="mt-5 block w-full rounded-full bg-[var(--fy-800)] p-2.5 text-center text-[13.5px] font-semibold text-inherit transition-colors hover:bg-[var(--fy-700)]"
        >
          Today&apos;s board
        </Link>
      </div>
    </motion.aside>
  );
}
