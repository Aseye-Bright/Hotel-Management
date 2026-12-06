// hm:shell-v1
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, useAnimate, useReducedMotion } from "motion/react";
import { E_IN, viewV } from "@/features/shared/lib/motion";

/**
 * Re-runs the staggered card entrance on every page change inside the shell.
 *
 * Next swaps the route's content the moment you navigate, so the old page can't play an exit by itself.
 * To get the template's "old page drops and fades, then the new one rises", clicks on sidebar / tab-bar
 * links are held for the 0.22s exit, then the navigation goes ahead. Only links inside a <nav> that lead
 * to another /dashboard page are held; everything else (filters, row links, downloads, new-tab clicks) is untouched.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const reduce = useReducedMotion();
  const [scope, run] = useAnimate<HTMLDivElement>();
  const here = useRef(pathname);
  const busy = useRef(false);
  const rescue = useRef<number | null>(null);

  // A new page arrived: the old element is gone, so reset.
  useEffect(() => {
    here.current = pathname;
    busy.current = false;
    if (rescue.current !== null) {
      window.clearTimeout(rescue.current);
      rescue.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !a.closest("nav")) return;
      if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (!url.pathname.startsWith("/dashboard") || url.pathname === here.current) return;

      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const el = scope.current;
      const go = () => {
        router.push(`${url.pathname}${url.search}${url.hash}`);
        // If the navigation never lands (error, redirect back), bring the page back instead of leaving it invisible.
        rescue.current = window.setTimeout(() => {
          busy.current = false;
          rescue.current = null;
          if (scope.current) run(scope.current, { opacity: 1, y: 0 }, { duration: 0.2 });
        }, 4000);
      };
      if (!el) {
        go();
        return;
      }
      run(el, { opacity: 0, y: 14 }, { duration: 0.22, ease: E_IN }).then(go);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      if (rescue.current !== null) window.clearTimeout(rescue.current);
    };
  }, [reduce, router, run, scope]);

  return (
    <motion.div ref={scope} key={pathname} variants={viewV} initial="hidden" animate="show" className="lg:flex lg:min-h-full lg:flex-col">
      {children}
    </motion.div>
  );
}