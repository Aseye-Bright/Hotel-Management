"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import Logo from "@/features/shared/components/ui/Logo";
import { siteConfig } from "@/features/shared/lib/site";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="grid min-h-dvh grid-cols-1 lg:grid-cols-[1.05fr_1fr]">
        <aside className="fy-swirl hidden flex-col justify-between p-12 lg:flex">
          <div className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em]">
            <Logo className="h-8 w-8" />
            {siteConfig.name}
          </div>
          <div className="max-w-[420px]">
            <h2 className="text-[40px] font-semibold leading-[1.08] tracking-[-0.04em]">
              Your stay, handled from the first click.
            </h2>
            <p className="mt-4 text-[15px] leading-6 opacity-75">
              Book rooms, manage reservations and keep every guest detail in one calm place.
            </p>
          </div>
          <p className="text-[13px] opacity-60">&copy; {siteConfig.name}</p>
        </aside>

        <section className="grid min-w-0 grid-cols-1 place-items-center px-4 py-10 sm:px-8">
          <div className="grid w-full min-w-0 max-w-[420px] grid-cols-1 gap-6">
            <div className="flex items-center gap-2.5 text-[17px] font-semibold tracking-[-0.02em] text-[var(--fy-text)] lg:hidden">
              <Logo className="h-8 w-8" />
              {siteConfig.name}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0 rounded-[22px] bg-card p-5 shadow-[var(--fy-shadow)] sm:p-8"
            >
              {children}
            </motion.div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
